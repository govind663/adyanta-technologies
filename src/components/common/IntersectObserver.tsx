import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Observer } from "tailwindcss-intersect";

const IntersectObserver = () => {
  const location = useLocation();

  useEffect(() => {
    let frameId: number | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const restartObserver = () => {
      Observer.restart();
    };

    frameId = window.requestAnimationFrame(() => {
      restartObserver();

      timer = setTimeout(() => {
        restartObserver();
      }, 100);
    });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      if (timer !== null) {
        clearTimeout(timer);
      }
    };
  }, [location.pathname]);

  return null;
};

export default IntersectObserver;