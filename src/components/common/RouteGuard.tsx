import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { routes } from "@/routes";

interface RouteGuardProps {
  children: React.ReactNode;
}

// System-level public routes
const SYSTEM_PUBLIC_ROUTES = ["/login", "/403", "/404"];

// Routes explicitly marked as public in routes.tsx
const routePublicPaths = routes
  .filter((route) => route.public)
  .map((route) => route.path);

const PUBLIC_ROUTES = Array.from(
  new Set([...SYSTEM_PUBLIC_ROUTES, ...routePublicPaths]),
);

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchPublicRoute(
  path: string,
  patterns: string[],
): boolean {
  return patterns.some((pattern) => {
    if (!pattern) {
      return false;
    }

    if (pattern.includes("*")) {
      const regexPattern = pattern
        .split("*")
        .map(escapeRegExp)
        .join(".*");

      return new RegExp(`^${regexPattern}$`).test(path);
    }

    return path === pattern;
  });
}

export function RouteGuard({
  children,
}: RouteGuardProps) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loading) {
      return;
    }

    const isPublic = matchPublicRoute(
      location.pathname,
      PUBLIC_ROUTES,
    );

    if (!user && !isPublic) {
      const from =
        `${location.pathname}${location.search}${location.hash}`;

      navigate("/login", {
        state: { from },
        replace: true,
      });
    }
  }, [
    user,
    loading,
    location.pathname,
    location.search,
    location.hash,
    navigate,
  ]);

  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-background"
        role="status"
        aria-live="polite"
        aria-label="Checking authentication"
      >
        <div
          className="h-12 w-12 animate-spin rounded-full border-4 border-border border-b-primary"
          aria-hidden="true"
        />
      </div>
    );
  }

  return <>{children}</>;
}