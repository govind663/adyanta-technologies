
import * as Sentry from "@sentry/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import { AuthProvider } from "./contexts/AuthContext";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import "./index.css";

const sentryDsn = import.meta.env.VITE_SENTRY_DSN?.trim();

if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,
    environment: import.meta.env.MODE,
    enabled: import.meta.env.PROD,
    sendDefaultPii: false,
  });
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    'ADYANTA Technologies: React root element "#root" was not found.',
  );
}

function AppErrorFallback({
  resetError,
}: {
  resetError: () => void;
}) {
  return (
    <main
      role="alert"
      aria-live="assertive"
      className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground"
    >
      <section className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-lg sm:p-10">
        <div
          aria-hidden="true"
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-2xl text-amber-500"
        >
          !
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
          ADYANTA Technologies
        </p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Something went wrong
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          We could not load this page correctly. Please try again or refresh
          the page to continue.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={resetError}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Try Again
          </button>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
          >
            Refresh Page
          </button>
        </div>
      </section>
    </main>
  );
}

createRoot(rootElement).render(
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