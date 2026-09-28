import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, SearchX } from "lucide-react";

import PageMeta from "@/components/common/PageMeta";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found | ADYANTA Technologies"
        description="The requested page could not be found on the ADYANTA Technologies website. Return to the homepage or explore our software services and technology capabilities."
      />

      <main
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-6"
        aria-labelledby="not-found-heading"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10">
            <SearchX
              className="h-7 w-7 text-amber-500"
              aria-hidden="true"
            />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
            ADYANTA Technologies
          </p>

          <h1
            id="not-found-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            Page Not Found
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            The page you are looking for may have been moved, deleted, or
            the URL may be incorrect. Please return to the homepage or
            explore the available sections of ADYANTA Technologies.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              <ArrowLeft
                className="h-4 w-4"
                aria-hidden="true"
              />
              Back to Home
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
            >
              Explore Services
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>
          </div>

          <nav
            aria-label="Helpful navigation"
            className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <Link
              to="/technology"
              className="rounded-lg border border-border bg-card px-4 py-3 text-xs font-semibold text-muted-foreground transition-all hover:border-amber-500/50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
            >
              Technology
            </Link>

            <Link
              to="/industries"
              className="rounded-lg border border-border bg-card px-4 py-3 text-xs font-semibold text-muted-foreground transition-all hover:border-amber-500/50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
            >
              Industries
            </Link>

            <Link
              to="/portfolio"
              className="rounded-lg border border-border bg-card px-4 py-3 text-xs font-semibold text-muted-foreground transition-all hover:border-amber-500/50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
            >
              Portfolio
            </Link>
          </nav>

          <p className="mt-10 text-[11px] text-muted-foreground">
            Requested URL could not be found on{" "}
            <span className="font-semibold text-foreground">
              {SITE_URL.replace("https://", "")}
            </span>
          </p>
        </div>

        <footer className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} ADYANTA Technologies Pvt. Ltd.
        </footer>
      </main>
    </>
  );
}