import { useEffect, useState } from "react";

const MOBILE_BREAKPOINT = 768;

/**
 * Detect whether the current viewport is mobile-sized.
 *
 * Mobile: viewport width below 768px.
 * Desktop/tablet: viewport width 768px or above.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`,
    ).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`,
    );

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    // Sync the state with the current viewport.
    setIsMobile(mediaQuery.matches);

    // Modern browsers.
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);

      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }

    // Legacy browser fallback.
    mediaQuery.addListener(handleChange);

    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

  return isMobile;
}