import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ThemeToggle: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    try {
      const saved = window.localStorage.getItem("adyanta_theme");

      if (saved === "dark") {
        return true;
      }

      if (saved === "light") {
        return false;
      }
    } catch {
      // Ignore localStorage access errors.
    }

    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", isDark);

    try {
      window.localStorage.setItem(
        "adyanta_theme",
        isDark ? "dark" : "light",
      );
    } catch {
      // Ignore localStorage write errors.
    }
  }, [isDark]);

  const handleToggle = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      className={`relative h-9 w-9 rounded-full text-foreground transition-colors hover:bg-muted/80 ${className || ""}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? (
        <Sun
          className="h-4 w-4 text-amber-400 transition-transform duration-200"
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="h-4 w-4 text-slate-700 transition-transform duration-200 dark:text-slate-300"
          aria-hidden="true"
        />
      )}
    </Button>
  );
};