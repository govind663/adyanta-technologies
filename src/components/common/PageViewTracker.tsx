import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { storageService } from "@/services/storageService";

export const PageViewTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    /* Scroll to the top after SPA route navigation */
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    /* Record the current page view */
    const pathname =
      location.pathname === ""
        ? "/"
        : location.pathname.replace(/\/{2,}/g, "/");

    storageService.recordPageview(pathname);
  }, [location.pathname]);

  return null;
};