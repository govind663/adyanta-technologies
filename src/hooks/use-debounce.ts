import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Navigate to the previous page.
 *
 * If no previous in-app history is available,
 * navigate to the provided fallback route.
 *
 * @param fallback - Route to navigate to when history is unavailable.
 * @returns A callback that navigates to the previous page.
 */
export function useGoBack(fallback = "/") {
  const navigate = useNavigate();

  return useCallback(() => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallback, { replace: true });
    }
  }, [navigate, fallback]);
}