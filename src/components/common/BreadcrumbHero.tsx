import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home, Sparkles } from "lucide-react";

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
        className="relative w-full overflow-hidden border-b border-amber-500/20 bg-[#071A3D] py-16 text-white md:py-24"
        aria-labelledby="breadcrumb-hero-title"
      >
        {/* Decorative Background */}
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat opacity-20 transition-transform duration-1000"
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3D] via-[#071A3D]/95 to-[#0B2A5B]/90"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] opacity-10 [background-size:24px_24px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-4 px-4 sm:px-6">
          {/* Breadcrumb Trail */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-300"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center">
                <Link
                  to="/"
                  aria-label="ADYANTA Technologies home page"
                  className="flex items-center gap-1 hover:text-amber-400 transition-colors"
                >
                  <Home
                    className="h-3.5 w-3.5 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>Home</span>
                </Link>
              </li>

              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;

                return (
                  <React.Fragment key={`${crumb.label}-${idx}`}>
                    <li
                      className="flex items-center"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-3 w-3 shrink-0 text-slate-500" />
                    </li>

                    <li className="min-w-0">
                      {crumb.path && !isLast ? (
                        <Link
                          to={crumb.path}
                          className="hover:text-amber-400 transition-colors"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className="block max-w-[280px] truncate font-semibold text-amber-400 sm:max-w-none"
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

          {/* Optional Badge */}
          {badge && (
            <div
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300"
              aria-label={badge}
            >
              <Sparkles
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
              <span>{badge}</span>
            </div>
          )}

          {/* Title & Subtitle */}
          <div className="max-w-4xl space-y-3">
            <h1
              id="breadcrumb-hero-title"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              {title}
            </h1>

            {subtitle && (
              <p className="font-body text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};