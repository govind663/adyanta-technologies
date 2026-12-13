
import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Sparkles,
  ArrowRight,
  Layers3,
} from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  bgImage?: string;
}

export const BreadcrumbHero: React.FC<BreadcrumbHeroProps> = ({
  title,
  subtitle,
  badge,
  breadcrumbs,
  bgImage = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop",
}) => {
  const siteUrl = "https://adyanta.shivshaktiequipments.com";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      ...breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        ...(crumb.path
          ? {
              item: crumb.path.startsWith("http")
                ? crumb.path
                : `${siteUrl}${crumb.path.startsWith("/") ? crumb.path : `/${crumb.path}`}`,
            }
          : {}),
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <section
        className="group relative isolate w-full overflow-hidden border-b border-amber-400/20 bg-[#071A3D] text-white"
        aria-labelledby="breadcrumb-hero-title"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 -z-30 scale-105 bg-cover bg-center bg-no-repeat opacity-25 transition-transform duration-[time:2000ms] group-hover:scale-110"
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden="true"
        />

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 -z-20 bg-gradient-to-br from-[#06132D] via-[#071A3D]/95 to-[#0B2A5B]/90"
          aria-hidden="true"
        />

        {/* Ambient Glow */}
        <div
          className="absolute -right-32 -top-40 -z-10 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[100px]"
          aria-hidden="true"
        />

        <div
          className="absolute -bottom-48 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/15 blur-[110px]"
          aria-hidden="true"
        />

        {/* Background Pattern */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#FBBF24 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        {/* Decorative Lines */}
        <div
          className="pointer-events-none absolute right-[8%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-amber-400/20 to-transparent lg:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">

          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-9"
          >
            <ol className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-medium shadow-lg shadow-black/10 backdrop-blur-xl sm:gap-2 sm:px-4">
              <li>
                <Link
                  to="/"
                  aria-label="ADYANTA Technologies Home"
                  className="flex items-center gap-1.5 text-slate-300 transition-colors hover:text-amber-400"
                >
                  <Home
                    size={14}
                    className="text-amber-400"
                    aria-hidden="true"
                  />
                  <span>Home</span>
                </Link>
              </li>

              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;

                return (
                  <React.Fragment key={`${crumb.label}-${idx}`}>
                    <li aria-hidden="true">
                      <ChevronRight
                        size={13}
                        className="text-slate-500"
                      />
                    </li>

                    <li className="min-w-0">
                      {crumb.path && !isLast ? (
                        <Link
                          to={crumb.path}
                          className="block max-w-[150px] truncate text-slate-300 transition-colors hover:text-amber-400 sm:max-w-none"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className="block max-w-[180px] truncate font-semibold text-amber-400 sm:max-w-[300px]"
                        >
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  </React.Fragment>
                );
              })}
            </ol>
          </nav>

          {/* Hero Content */}
          <div className="relative max-w-4xl">

            {/* Badge */}
            {badge && (
              <div
                aria-label={badge}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.10] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300 shadow-lg shadow-amber-500/5 backdrop-blur-md sm:text-xs"
              >
                <Sparkles
                  size={14}
                  className="animate-pulse text-amber-400"
                  aria-hidden="true"
                />
                <span>{badge}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#FBBF24]" />
              </div>
            )}

            {/* Heading Accent */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-amber-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300/80 sm:text-xs">
                ADYANTA TECHNOLOGIES
              </span>
            </div>

            {/* Main Heading */}
            <h1
              id="breadcrumb-hero-title"
              className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {title}
            </h1>

            {/* Gold Divider */}
            <div className="mt-6 flex items-center gap-2">
              <span className="h-1 w-16 rounded-full bg-amber-400" />
              <span className="h-1 w-5 rounded-full bg-amber-400/40" />
              <span className="h-1 w-2 rounded-full bg-amber-400/20" />
            </div>

            {/* Subtitle */}
            {subtitle && (
              <p className="mt-6 max-w-3xl font-body text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
                {subtitle}
              </p>
            )}

            {/* Brand Footer */}
            <div className="mt-9 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10">
                <Layers3
                  size={17}
                  className="text-amber-400"
                  aria-hidden="true"
                />
              </div>

              <div>
                <span className="block font-semibold text-white">
                  From Origin to Infinity
                </span>
                <span className="mt-0.5 block text-[10px] tracking-wider text-slate-400">
                  INNOVATION · TECHNOLOGY · EXCELLENCE
                </span>
              </div>

              <ArrowRight
                size={16}
                className="ml-1 text-amber-400/70"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Decorative Corner */}
          <div
            className="pointer-events-none absolute bottom-8 right-8 hidden opacity-30 lg:block"
            aria-hidden="true"
          >
            <div className="h-20 w-20 rounded-full border border-amber-400/30" />
            <div className="absolute inset-3 rounded-full border border-amber-400/20" />
            <div className="absolute inset-[26px] rounded-full bg-amber-400/20 blur-md" />
          </div>
        </div>
      </section>
    </>
  );
};
