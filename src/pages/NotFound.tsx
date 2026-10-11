
// import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  SearchX,
  Home,
  Compass,
  BriefcaseBusiness,
  Code2,
  MessageCircle,
} from "lucide-react";

import PageMeta from "@/components/common/PageMeta";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const HELPFUL_LINKS = [
  {
    label: "Technology",
    description: "Explore our technology stack and capabilities.",
    to: "/technology",
    icon: Code2,
  },
  {
    label: "Industries",
    description: "Discover the industries and businesses we support.",
    to: "/industries",
    icon: Compass,
  },
  {
    label: "Portfolio",
    description: "Explore our projects and solutions.",
    to: "/portfolio",
    icon: BriefcaseBusiness,
  },
];

export default function NotFound() {
  const location = useLocation();

  const requestedPath = `${location.pathname}${location.search}${location.hash}`;

  return (
    <>
      <PageMeta
        title="404 - Page Not Found | ADYANTA Technologies"
        description="We couldn't find the page you requested. Return to ADYANTA Technologies homepage or explore our software services, technology solutions, industries and portfolio."
      />

      <main
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-16 sm:px-6"
        aria-labelledby="not-found-heading"
      >
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl sm:top-24 sm:h-96 sm:w-96" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-amber-500/5 blur-3xl" />

          <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border))_0.7px,transparent_0.7px)] [background-size:24px_24px] opacity-30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-3xl">
          {/* Brand */}
          <div className="mb-8 text-center">
            <Link
              to="/"
              aria-label="ADYANTA Technologies home"
              className="inline-flex items-center gap-2 rounded-md text-sm font-bold tracking-wide text-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-[#071A3D]">
                <Home className="h-5 w-5" aria-hidden="true" />
              </span>

              ADYANTA Technologies
            </Link>
          </div>

          {/* Main error card */}
          <section className="rounded-2xl border border-border bg-card/95 p-6 text-center shadow-xl shadow-black/5 backdrop-blur-sm sm:p-10 md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <SearchX className="h-8 w-8" aria-hidden="true" />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              Error 404 · Page Not Found
            </p>

            <h1
              id="not-found-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              Looks like you took
              <span className="block text-amber-600 dark:text-amber-400">
                a wrong turn.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              The page you’re looking for may have moved, been removed,
              or the URL may be incorrect. Don’t worry — you can continue
              exploring ADYANTA Technologies from here.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Homepage
              </Link>

              <Link
                to="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Requested URL */}
            <div className="mt-8 rounded-lg border border-border bg-muted/40 px-4 py-3 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Requested address
              </p>

              <p
                className="mt-1 break-all font-mono text-xs text-foreground"
                title={requestedPath}
              >
                {requestedPath}
              </p>
            </div>
          </section>

          {/* Helpful links */}
          <section
            aria-labelledby="helpful-links-heading"
            className="mt-10"
          >
            <div className="mb-5 text-center">
              <h2
                id="helpful-links-heading"
                className="font-display text-xl font-bold text-foreground"
              >
                Where would you like to go?
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Here are some useful places to continue browsing.
              </p>
            </div>

            <nav
              aria-label="Helpful navigation"
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {HELPFUL_LINKS.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-amber-500/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-amber-600"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-foreground">
                      {item.label}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  </Link>
                );
              })}
            </nav>
          </section>

          {/* Contact support */}
          <section className="mt-8 rounded-xl border border-border bg-card p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
            <div>
              <h2 className="text-sm font-bold text-foreground">
                Need help finding something?
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Contact our team and tell us what you’re looking for.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-amber-500/50 px-4 py-2 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:text-amber-400 sm:mt-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </Link>
          </section>

          {/* Footer */}
          <footer className="mt-10 text-center">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} ADYANTA Technologies Pvt. Ltd.
              {" "}All rights reserved.
            </p>

            <p className="mt-2 text-[11px] text-muted-foreground">
              <a
                href={SITE_URL}
                className="transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                {SITE_URL.replace("https://", "")}
              </a>
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
