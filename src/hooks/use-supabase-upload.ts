import { useCallback, useEffect, useMemo, useState } from "react";
import {
  type FileError,
  type FileRejection,
  useDropzone,
} from "react-dropzone";
import type { SupabaseClient } from "@supabase/supabase-js";

interface FileWithPreview extends File {
  preview?: string;
  errors: readonly FileError[];
}

type UseSupabaseUploadOptions = {
  /**
   * Name of bucket to upload files to in your Supabase project.
   */
  bucketName: string;

  /**
   * Folder to upload files to in the specified bucket.
   *
   * Defaults to the root of the bucket.
   *
   * Example:
   * path="test" -> test/file_name
   */
  path?: string;

  /**
   * Allowed MIME types for each upload.
   *
   * Examples:
   * ["image/png", "image/jpeg"]
   * ["image/*"]
   *
   * Defaults to allowing all MIME types.
   */
  allowedMimeTypes?: string[];

  /**
   * Maximum upload size of each file in bytes.
   */
  maxFileSize?: number;

  /**
   * Maximum number of files allowed per upload.
   */
  maxFiles?: number;

  /**
   * Cache-Control max-age in seconds.
   */
  cacheControl?: number;

  /**
   * Overwrite an existing object when true.
   */
  upsert?: boolean;

  /**
   * Initialized Supabase client instance.
   */
  supabase: SupabaseClient;
};

type UseSupabaseUploadReturn = ReturnType<typeof useSupabaseUpload>;

const sanitizeFileName = (fileName: string): string => {
  const normalized = fileName
    .normalize("NFKC")
    .trim()
    .replace(/[^\w.\-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized || "uploaded-file";
};

const buildStoragePath = (
  path: string | undefined,
  fileName: string,
): string => {
  const safeFileName = sanitizeFileName(fileName);
  const cleanPath = path?.trim().replace(/^\/+|\/+$/g, "");

  return cleanPath
    ? `${cleanPath}/${safeFileName}`
    : safeFileName;
};

const useSupabaseUpload = (options: UseSupabaseUploadOptions) => {
  const {
    bucketName,
    path,
    allowedMimeTypes = [],
    maxFileSize = Number.POSITIVE_INFINITY,
    maxFiles = 1,
    cacheControl = 3600,
    upsert = false,
    supabase,
  } = options;

  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<
    { name: string; message: string }[]
  >([]);
  const [successes, setSuccesses] = useState<string[]>([]);

  const isSuccess = useMemo(() => {
    if (files.length === 0) {
      return false;
    }

    if (errors.length > 0) {
      return false;
    }

    return successes.length === files.length;
  }, [errors.length, files.length, successes.length]);

  const revokePreview = useCallback((file: FileWithPreview) => {
    if (file.preview) {
      URL.revokeObjectURL(file.preview);
    }
  }, []);

  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      setFiles((currentFiles) => {
        const existingNames = new Set(
          currentFiles.map((file) => file.name),
        );

        const validFiles: FileWithPreview[] = acceptedFiles
          .filter((file) => !existingNames.has(file.name))
          .map((file) => {
            const fileWithPreview = file as FileWithPreview;

            fileWithPreview.preview = URL.createObjectURL(file);
            fileWithPreview.errors = [];

            return fileWithPreview;
          });

        const invalidFiles: FileWithPreview[] = fileRejections.map(
          ({ file, errors: fileErrors }) => {
            const fileWithPreview = file as FileWithPreview;

            fileWithPreview.preview = URL.createObjectURL(file);
            fileWithPreview.errors = fileErrors;

            return fileWithPreview;
          },
        );

        const nextFiles = [
          ...currentFiles,
          ...validFiles,
          ...invalidFiles,
        ];

        if (nextFiles.length <= maxFiles) {
          return nextFiles;
        }

        return nextFiles.map((file, index) => {
          if (index < maxFiles) {
            return file;
          }

          const tooManyError: FileError = {
            code: "too-many-files",
            message: `Maximum ${maxFiles} file${
              maxFiles === 1 ? "" : "s"
            } allowed.`,
          };

          return {
            ...file,
            errors: [...file.errors, tooManyError],
          };
        });
      });
    },
    [maxFiles],
  );

  const dropzoneProps = useDropzone({
    onDrop,
    noClick: true,
    accept:
      allowedMimeTypes.length > 0
        ? allowedMimeTypes.reduce<Record<string, string[]>>(
            (accumulator, type) => {
              accumulator[type] = [];
              return accumulator;
            },
            {},
          )
        : undefined,
    maxSize: maxFileSize,
    maxFiles,
    multiple: maxFiles !== 1,
  });

  const onUpload = useCallback(async () => {
    if (loading || files.length === 0) {
      return;
    }

    setLoading(true);

    try {
      const failedFileNames = new Set(
        errors.map((error) => error.name),
      );

      const filesToUpload =
        failedFileNames.size > 0
          ? files.filter(
              (file) =>
                failedFileNames.has(file.name) ||
                !successes.includes(file.name),
            )
          : files.filter(
              (file) => !successes.includes(file.name),
            );

      if (filesToUpload.length === 0) {
        setErrors([]);
        return;
      }

      const responses = await Promise.all(
        filesToUpload.map(async (file) => {
          const storagePath = buildStoragePath(path, file.name);

          const { error } = await supabase.storage
            .from(bucketName)
            .upload(storagePath, file, {
              cacheControl: String(cacheControl),
              upsert,
              contentType: file.type || undefined,
            });

          if (error) {
            return {
              name: file.name,
              message: error.message,
            };
          }

          return {
            name: file.name,
            message: undefined,
          };
        }),
      );

      const responseErrors = responses
        .filter(
          (
            response,
          ): response is { name: string; message: string } =>
            Boolean(response.message),
        );

      const responseSuccesses = responses
        .filter((response) => response.message === undefined)
        .map((response) => response.name);

      setErrors(responseErrors);

      setSuccesses((currentSuccesses) =>
        Array.from(
          new Set([
            ...currentSuccesses,
            ...responseSuccesses,
          ]),
        ),
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected upload error occurred.";

      setErrors(
        files.map((file) => ({
          name: file.name,
          message,
        })),
      );
    } finally {
      setLoading(false);
    }
  }, [
    bucketName,
    cacheControl,
    errors,
    files,
    loading,
    path,
    supabase,
    successes,
    upsert,
  ]);

  const removeFile = useCallback(
    (fileName: string) => {
      setFiles((currentFiles) => {
        const fileToRemove = currentFiles.find(
          (file) => file.name === fileName,
        );

        if (fileToRemove) {
          revokePreview(fileToRemove);
        }

        return currentFiles.filter(
          (file) => file.name !== fileName,
        );
      });

      setErrors((currentErrors) =>
        currentErrors.filter((error) => error.name !== fileName),
      );

      setSuccesses((currentSuccesses) =>
        currentSuccesses.filter(
          (success) => success !== fileName,
        ),
      );
    },
    [revokePreview],
  );

  const clearFiles = useCallback(() => {
    setFiles((currentFiles) => {
      currentFiles.forEach(revokePreview);
      return [];
    });

    setErrors([]);
    setSuccesses([]);
  }, [revokePreview]);

  useEffect(() => {
    if (files.length === 0) {
      setErrors([]);
      setSuccesses([]);
      return;
    }

    setFiles((currentFiles) => {
      let changed = false;

      const updatedFiles = currentFiles.map((file) => {
        const hasTooManyFilesError = file.errors.some(
          (error) => error.code === "too-many-files",
        );

        if (!hasTooManyFilesError || currentFiles.length > maxFiles) {
          return file;
        }

        changed = true;

        return {
          ...file,
          errors: file.errors.filter(
            (error) => error.code !== "too-many-files",
          ),
        };
      });

      return changed ? updatedFiles : currentFiles;
    });
  }, [files.length, maxFiles]);

  useEffect(() => {
    return () => {
      files.forEach(revokePreview);
    };
  }, [files, revokePreview]);

  return {
    files,
    setFiles,
    successes,
    isSuccess,
    loading,
    errors,
    setErrors,
    onUpload,
    removeFile,
    clearFiles,
    maxFileSize,
    maxFiles,
    allowedMimeTypes,
    ...dropzoneProps,
  };
};

export {
  useSupabaseUpload,
  type UseSupabaseUploadOptions,
  type UseSupabaseUploadReturn,
};