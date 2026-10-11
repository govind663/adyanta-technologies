import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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

interface UploadError {
  name: string;
  message: string;
}

type UseSupabaseUploadOptions = {
  /**
   * Name of the Supabase Storage bucket.
   */
  bucketName: string;

  /**
   * Folder path inside the bucket.
   * Example: "images" -> images/file.png
   */
  path?: string;

  /**
   * Allowed MIME types.
   * Examples: ["image/png", "image/jpeg"], ["image/*"]
   * Empty array allows all MIME types.
   */
  allowedMimeTypes?: string[];

  /**
   * Maximum file size in bytes.
   */
  maxFileSize?: number;

  /**
   * Maximum number of files.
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
   * Initialized Supabase client.
   */
  supabase: SupabaseClient;
};

const DEFAULT_MAX_FILE_SIZE = Number.POSITIVE_INFINITY;
const DEFAULT_MAX_FILES = 1;
const DEFAULT_CACHE_CONTROL = 3600;
const DEFAULT_UPLOAD_ERROR =
  "An unexpected upload error occurred.";

const TOO_MANY_FILES_ERROR: FileError["code"] = "too-many-files";

/**
 * Sanitize a filename before using it in a storage path.
 */
const sanitizeFileName = (fileName: string): string => {
  const normalized = fileName
    .normalize("NFKC")
    .trim()
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!normalized || normalized === "." || normalized === "..") {
    return "uploaded-file";
  }

  return normalized;
};

/**
 * Sanitize each folder segment to prevent accidental path traversal.
 */
const sanitizeFolderPath = (path?: string): string => {
  if (!path?.trim()) {
    return "";
  }

  return path
    .split("/")
    .map((segment) => segment.trim())
    .filter(
      (segment) =>
        segment !== "" && segment !== "." && segment !== "..",
    )
    .map(sanitizeFileName)
    .filter(Boolean)
    .join("/");
};

/**
 * Build a safe relative path inside the selected bucket.
 */
const buildStoragePath = (
  path: string | undefined,
  fileName: string,
): string => {
  const safeFileName = sanitizeFileName(fileName);
  const cleanPath = sanitizeFolderPath(path);

  return cleanPath
    ? `${cleanPath}/${safeFileName}`
    : safeFileName;
};

/**
 * Attach preview and validation errors without replacing the File object.
 */
const createFileWithPreview = (
  file: File,
  errors: readonly FileError[] = [],
): FileWithPreview => {
  const fileWithPreview = file as FileWithPreview;

  fileWithPreview.errors = errors;

  if (file.type.startsWith("image/") && !fileWithPreview.preview) {
    fileWithPreview.preview = URL.createObjectURL(file);
  }

  return fileWithPreview;
};

const useSupabaseUpload = ({
  bucketName,
  path,
  allowedMimeTypes = [],
  maxFileSize = DEFAULT_MAX_FILE_SIZE,
  maxFiles = DEFAULT_MAX_FILES,
  cacheControl = DEFAULT_CACHE_CONTROL,
  upsert = false,
  supabase,
}: UseSupabaseUploadOptions) => {
  const normalizedMaxFiles =
    Number.isFinite(maxFiles) && maxFiles >= 1
      ? Math.floor(maxFiles)
      : DEFAULT_MAX_FILES;

  const normalizedMaxFileSize =
    maxFileSize >= 0 ? maxFileSize : DEFAULT_MAX_FILE_SIZE;

  const normalizedCacheControl =
    Number.isFinite(cacheControl) && cacheControl >= 0
      ? Math.floor(cacheControl)
      : DEFAULT_CACHE_CONTROL;

  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<UploadError[]>([]);
  const [successes, setSuccesses] = useState<string[]>([]);

  const filesRef = useRef<FileWithPreview[]>(files);
  const loadingRef = useRef(false);

  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  /**
   * Revoke an image preview when its file is removed.
   */
  const revokePreview = useCallback((file: FileWithPreview) => {
    if (file.preview) {
      URL.revokeObjectURL(file.preview);
      delete file.preview;
    }
  }, []);

  /**
   * Release all remaining previews on unmount.
   */
  useEffect(() => {
    return () => {
      filesRef.current.forEach((file) => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
          delete file.preview;
        }
      });
    };
  }, []);

  const isSuccess = useMemo(
    () =>
      files.length > 0 &&
      errors.length === 0 &&
      files.every(
        (file) =>
          file.errors.length === 0 &&
          successes.includes(file.name),
      ),
    [errors, files, successes],
  );

  /**
   * Handle accepted and rejected files.
   */
  const onDrop = useCallback(
    (
      acceptedFiles: File[],
      fileRejections: FileRejection[],
    ) => {
      const currentFiles = filesRef.current;
      const existingNames = new Set(
        currentFiles.map((file) => file.name),
      );

      let availableSlots = Math.max(
        0,
        normalizedMaxFiles - currentFiles.length,
      );

      const newFiles: FileWithPreview[] = [];

      for (const file of acceptedFiles) {
        if (existingNames.has(file.name)) {
          continue;
        }

        existingNames.add(file.name);

        if (availableSlots > 0) {
          newFiles.push(createFileWithPreview(file));
          availableSlots -= 1;
        } else {
          newFiles.push(
            createFileWithPreview(file, [
              {
                code: TOO_MANY_FILES_ERROR,
                message: `Maximum ${normalizedMaxFiles} file${
                  normalizedMaxFiles === 1 ? "" : "s"
                } allowed.`,
              },
            ]),
          );
        }
      }

      for (const rejection of fileRejections) {
        const { file, errors: fileErrors } = rejection;

        if (existingNames.has(file.name)) {
          continue;
        }

        existingNames.add(file.name);

        newFiles.push(
          createFileWithPreview(file, fileErrors),
        );
      }

      if (newFiles.length === 0) {
        return;
      }

      setFiles((currentFiles) => [
        ...currentFiles,
        ...newFiles,
      ]);

      // New file selections invalidate the previous result status.
      setErrors([]);
      setSuccesses([]);
    },
    [normalizedMaxFiles],
  );

  const accept = useMemo(() => {
    if (allowedMimeTypes.length === 0) {
      return undefined;
    }

    return allowedMimeTypes.reduce<Record<string, string[]>>(
      (result, mimeType) => {
        result[mimeType] = [];
        return result;
      },
      {},
    );
  }, [allowedMimeTypes]);

  const dropzoneProps = useDropzone({
    onDrop,
    noClick: true,
    accept,
    maxSize: normalizedMaxFileSize,
    maxFiles: normalizedMaxFiles,
    multiple: normalizedMaxFiles > 1,
  });

  /**
   * Upload selected, valid files to Supabase Storage.
   */
  const onUpload = useCallback(async (): Promise<void> => {
    if (loadingRef.current || files.length === 0) {
      return;
    }

    const filesToUpload = files.filter(
      (file) =>
        file.errors.length === 0 &&
        !successes.includes(file.name),
    );

    if (filesToUpload.length === 0) {
      return;
    }

    loadingRef.current = true;
    setLoading(true);
    setErrors([]);

    try {
      const responses = await Promise.all(
        filesToUpload.map(async (file) => {
          try {
            const storagePath = buildStoragePath(
              path,
              file.name,
            );

            const { error } = await supabase.storage
              .from(bucketName)
              .upload(storagePath, file, {
                cacheControl: String(normalizedCacheControl),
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
              message: null,
            };
          } catch (error: unknown) {
            return {
              name: file.name,
              message:
                error instanceof Error
                  ? error.message
                  : DEFAULT_UPLOAD_ERROR,
            };
          }
        }),
      );

      const responseErrors: UploadError[] = responses
        .filter(
          (
            response,
          ): response is {
            name: string;
            message: string;
          } => response.message !== null,
        )
        .map(({ name, message }) => ({
          name,
          message,
        }));

      const responseSuccesses = responses
        .filter((response) => response.message === null)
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
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [
    bucketName,
    files,
    normalizedCacheControl,
    path,
    successes,
    supabase,
    upsert,
  ]);

  /**
   * Remove a file and clear its upload status.
   */
  const removeFile = useCallback(
    (fileName: string) => {
      const fileToRemove = filesRef.current.find(
        (file) => file.name === fileName,
      );

      if (fileToRemove) {
        revokePreview(fileToRemove);
      }

      setFiles((currentFiles) =>
        currentFiles.filter((file) => file.name !== fileName),
      );

      setErrors((currentErrors) =>
        currentErrors.filter(
          (error) => error.name !== fileName,
        ),
      );

      setSuccesses((currentSuccesses) =>
        currentSuccesses.filter(
          (success) => success !== fileName,
        ),
      );
    },
    [revokePreview],
  );

  /**
   * Remove all selected files and reset upload status.
   */
  const clearFiles = useCallback(() => {
    filesRef.current.forEach(revokePreview);

    filesRef.current = [];
    setFiles([]);
    setErrors([]);
    setSuccesses([]);
  }, [revokePreview]);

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
    maxFileSize: normalizedMaxFileSize,
    maxFiles: normalizedMaxFiles,
    allowedMimeTypes,
    ...dropzoneProps,
  };
};

type UseSupabaseUploadReturn = ReturnType<
  typeof useSupabaseUpload
>;

export {
  useSupabaseUpload,
  type UseSupabaseUploadOptions,
  type UseSupabaseUploadReturn,
};