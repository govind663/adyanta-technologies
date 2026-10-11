/**
 * QR Code Generator Component
 *
 * Generates a QR code data URL from text, URLs, or other content.
 *
 * Usage:
 * <QRCodeDataUrl text="https://example.com" />
 */

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QRCodeDataUrlProps {
  /** Text, URL, or other content to encode. */
  text: string;

  /** QR code width in pixels. Defaults to 128. */
  width?: number;

  /** QR code foreground color. Defaults to black. */
  color?: string;

  /** QR code background color. Defaults to white. */
  backgroundColor?: string;

  /** Optional CSS class name for the container. */
  className?: string;
}

const DEFAULT_WIDTH = 128;
const DEFAULT_COLOR = "#000000";
const DEFAULT_BACKGROUND_COLOR = "#ffffff";

const QRCodeDataUrl = ({
  text,
  width = DEFAULT_WIDTH,
  color = DEFAULT_COLOR,
  backgroundColor = DEFAULT_BACKGROUND_COLOR,
  className = "",
}: QRCodeDataUrlProps) => {
  const [dataUrl, setDataUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Ensure width is a valid positive integer.
  const safeWidth =
    Number.isFinite(width) && width > 0
      ? Math.floor(width)
      : DEFAULT_WIDTH;

  useEffect(() => {
    let cancelled = false;

    const generateQRCode = async () => {
      setDataUrl("");
      setErrorMessage("");

      const normalizedText = text.trim();

      if (!normalizedText) {
        setIsGenerating(false);
        setErrorMessage("Please provide text to generate a QR code.");
        return;
      }

      setIsGenerating(true);

      try {
        const generatedDataUrl = await QRCode.toDataURL(
          normalizedText,
          {
            width: safeWidth,
            margin: 2,
            errorCorrectionLevel: "M",
            color: {
              dark: color,
              light: backgroundColor,
            },
          },
        );

        if (!cancelled) {
          setDataUrl(generatedDataUrl);
        }
      } catch (error: unknown) {
        if (!cancelled) {
          console.error("Failed to generate QR code:", error);

          setErrorMessage(
            "Unable to generate the QR code. Please check the input and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsGenerating(false);
        }
      }
    };

    void generateQRCode();

    return () => {
      cancelled = true;
    };
  }, [text, safeWidth, color, backgroundColor]);

  return (
    <div
      className={`qr-code-container flex flex-col items-center justify-center ${className}`}
    >
      {isGenerating && (
        <p
          role="status"
          className="text-sm text-muted-foreground"
        >
          Generating QR code...
        </p>
      )}

      {!isGenerating && errorMessage && (
        <p
          role="alert"
          className="text-sm text-destructive"
        >
          {errorMessage}
        </p>
      )}

      {!isGenerating && !errorMessage && dataUrl && (
        <img
          src={dataUrl}
          alt="Generated QR code"
          width={safeWidth}
          height={safeWidth}
          loading="lazy"
          decoding="async"
          className="max-w-full object-contain"
          style={{
            width: safeWidth,
            height: safeWidth,
          }}
        />
      )}
    </div>
  );
};

export default QRCodeDataUrl;