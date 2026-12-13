
import * as Sentry from "@sentry/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import { AuthProvider } from "./contexts/AuthContext";
import { AppWrapper } from "./components/common/PageMeta.tsx";

import "./index.css";

/**
 * ADYANTA Technologies
 * Application Entry Point
 *
 * Responsibilities:
 * - Sentry error monitoring
 * - React StrictMode
 * - Global application providers
 * - Centralized SEO application wrapper
 * - Error boundary and recovery UI
 * - Root application mounting
 *
 * SEO ARCHITECTURE:
 * AppWrapper is the single global integration point
 * for centralized SEO management.
 *
 * Page-wise SEO configuration will be managed
 * through the centralized SEO configuration system.
 */

/**
 * Sentry Configuration
 */
const sentryDsn = import.meta.env.VITE_SENTRY_DSN?.trim();

if (sentryDsn && import.meta.env.PROD) {
  Sentry.init({
    dsn: sentryDsn,

    environment: import.meta.env.MODE,

    enabled: true,

    sendDefaultPii: false,

    integrations: [
      Sentry.browserTracingIntegration(),
    ],

    tracesSampleRate: 0.1,

    // Avoid collecting unnecessary personal information.
    beforeSend(event) {
      return event;
    },
  });
}

/**
 * Application Root Element
 */
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    'ADYANTA Technologies: React root element "#root" was not found.',
  );
}

/**
 * Application Error Fallback
 *
 * Displayed when a React component throws an error.
 */
function AppErrorFallback({
  resetError,
}: {
  resetError: () => void;
}) {
  const handleReset = () => {
    resetError();
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <main
      role="alert"
      aria-live="assertive"
      className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground"
    >
      <section
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-lg sm:p-10"
        aria-labelledby="app-error-title"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-2xl font-bold text-amber-500"
        >
          !
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
          ADYANTA Technologies
        </p>

        <h1
          id="app-error-title"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Something went wrong
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          We could not load this page correctly.
          Please try again or refresh the page to continue.
          Your experience matters to us.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Try Again
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:text-amber-400"
          >
            Refresh Page
          </button>
        </div>

        <p className="mt-7 text-xs text-muted-foreground">
          From Origin to Infinity
        </p>
      </section>
    </main>
  );
}

/**
 * Application Bootstrap
 */
const root = createRoot(rootElement, {
  onUncaughtError(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error(
        "ADYANTA React uncaught error:",
        error,
        errorInfo,
      );
    }
  },

  onRecoverableError(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.warn(
        "ADYANTA React recoverable error:",
        error,
        errorInfo,
      );
    }
  },
});

/**
 * Render Application
 *
 * Provider Hierarchy:
 *
 * StrictMode
 *  └── Sentry.ErrorBoundary
 *       └── AppWrapper
 *            └── AuthProvider
 *                 └── App
 *
 * Central SEO integration will be managed
 * through AppWrapper, not duplicated here.
 */
root.render(
  <StrictMode>
    <Sentry.ErrorBoundary
      fallback={({ resetError }) => (
        <AppErrorFallback resetError={resetError} />
      )}
    >
      <AppWrapper>
        <AuthProvider>
          <App />
        </AuthProvider>
      </AppWrapper>
    </Sentry.ErrorBoundary>
  </StrictMode>,
);
