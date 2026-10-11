/**
 * Video Player Component
 *
 * Supports poster, autoplay, mute, playback controls,
 * custom styling, and fullscreen mode.
 */

import { useCallback, useEffect, useRef, useState } from "react";

import {
  Player,
  BigPlayButton,
  ControlBar,
  PlayToggle,
  CurrentTimeDisplay,
  TimeDivider,
  DurationDisplay,
  VolumeMenuButton,
  ProgressControl,
} from "video-react";

import "video-react/dist/video-react.css";
import "./video.css";

import { cn } from "@/lib/utils";

interface VideoProps {
  /** Video resource URL */
  src: string;

  /** Optional poster image URL */
  poster?: string;

  /** Optional CSS class */
  className?: string;

  /** Whether to autoplay */
  autoPlay?: boolean;

  /** Whether to mute */
  muted?: boolean;

  /** Whether to show controls */
  controls?: boolean;

  /** Video aspect ratio */
  aspectRatio?: "auto" | "16:9" | "4:3" | (string & {});
}

export default function Video({
  src,
  poster,
  className,
  autoPlay = false,
  muted = false,
  controls = true,
  aspectRatio = "auto",
}: VideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const normalizedSrc = src.trim();

  useEffect(() => {
    const handleFullscreenChange = () => {
      const container = containerRef.current;

      setIsFullscreen(
        Boolean(
          container &&
            document.fullscreenElement &&
            (document.fullscreenElement === container ||
              container.contains(document.fullscreenElement)),
        ),
      );
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange,
      );
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;

    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to toggle video fullscreen:", error);
    }
  }, []);

  if (!normalizedSrc) {
    return (
      <div
        className={cn(
          "flex min-h-32 w-full items-center justify-center rounded-md bg-muted p-4 text-center text-sm text-muted-foreground",
          className,
        )}
        role="status"
        data-custom-component="video"
      >
        Video source is not available.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "min-w-[100px] w-full",
        isFullscreen && "flex h-full flex-col justify-center bg-black",
        className,
      )}
      data-custom-component="video"
    >
      <Player
        src={normalizedSrc}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        playsInline
        aspectRatio={aspectRatio}
      >
        <BigPlayButton position="center" />

        {controls && (
          <ControlBar disableDefaultControls autoHide>
            <PlayToggle key="play-toggle" />

            <VolumeMenuButton
              key="volume-menu-button"
              vertical
            />

            <CurrentTimeDisplay key="current-time-display" />

            <TimeDivider key="time-divider" />

            <DurationDisplay key="duration-display" />

            <ProgressControl key="progress-control" />

            <button
              key="custom-fullscreen-toggle"
              type="button"
              className="video-react-control video-react-button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
              }
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              <span aria-hidden="true">
                {isFullscreen ? "⛶" : "⛶"}
              </span>
            </button>
          </ControlBar>
        )}
      </Player>
    </div>
  );
}