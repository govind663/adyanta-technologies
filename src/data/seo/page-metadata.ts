/**
 * ADYANTA Technologies
 *
 * CENTRALIZED PAGE METADATA ENGINE
 *
 * File:
 * src/data/seo/page-metadata.ts
 *
 * Responsibilities:
 * 1. Route-based metadata resolution.
 * 2. Centralized page titles and descriptions.
 * 3. Canonical path management.
 * 4. Dynamic detail-page metadata fallback.
 * 5. Development and production robots directives.
 * 6. Admin and authentication route exclusion.
 * 7. Unknown route noindex protection.
 *
 * IMPORTANT:
 * - This file does not modify page content.
 * - This file does not create DOM elements.
 * - This file does not make API requests.
 * - This file does not generate meta keywords tags.
 * - Structured data will be handled separately.
 */

import {
  normalizeSeoPath,
  getRobotsDirective,
} from "@/config/seo.config";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type SeoPageType =
  | "website"
  | "article";

export type SeoRouteCategory =
  | "home"
  | "company"
  | "contact"
  | "services"
  | "solutions"
  | "industries"
  | "portfolio"
  | "insights"
  | "faq"
  | "locations"
  | "careers"
  | "technology"
  | "gallery"
  | "legal"
  | "utility"
  | "dynamic"
  | "private"
  | "not-found";

export interface PageMetadataDefinition {
  /**
   * Unique internal page identifier.
   */
  pageKey: string;

  /**
   * Page title without automatically appended company name.
   */
  title: string;

  /**
   * Search engine description.
   */
  description: string;

  /**
   * Canonical route.
   */
  path: string;

  /**
   * Whether this page is eligible for indexing.
   */
  indexable: boolean;

  /**
   * Open Graph content type.
   */
  ogType: SeoPageType;

  /**
   * Internal page category.
   */
  category: SeoRouteCategory;
}

export interface DynamicRouteDefinition {
  /**
   * Route pattern.
   *
   * Example:
   * /services/:slug
   */
  pattern: string;

  pageKey: string;

  title: string;

  description: string;

  category: SeoRouteCategory;

  ogType: SeoPageType;
}

export interface ResolvedPageMetadata {
  pageKey: string;

  title: string;

  description: string;

  /**
   * null means canonical should not be published.
   */
  canonicalPath: string | null;

  robots: string;

  indexable: boolean;

  ogType: SeoPageType;

  category: SeoRouteCategory;

  /**
   * Indicates whether this is a static or dynamic route.
   */
  routeKind:
    | "static"
    | "dynamic"
    | "private"
    | "not-found";
}

/* -------------------------------------------------------------------------- */
/* GLOBAL DEFAULTS                                                            */
/* -------------------------------------------------------------------------- */

export const PAGE_METADATA_DEFAULTS = {
  title: "ADYANTA Technologies",

  description:
    "ADYANTA Technologies delivers innovative software development, enterprise applications, AI automation and digital transformation solutions.",

  ogType: "website" as const,

  indexable: true,

} as const;

/* -------------------------------------------------------------------------- */
/* 1. STATIC PUBLIC ROUTE METADATA                                            */
/* -------------------------------------------------------------------------- */

/**
 * Centralized metadata for predefined website routes.
 *
 * Titles intentionally do not repeat the company name.
 * SeoHead will handle the title template.
 *
 * These paths are initial defaults based on the supplied
 * website page inventory and must be checked against App.tsx.
 */

export const STATIC_PAGE_METADATA = {

  /* ------------------------------------------------------------------------ */
  /* HOME                                                                     */
  /* ------------------------------------------------------------------------ */

  "/": {
    pageKey: "home",

    title: "ADYANTA Technologies",

    description:
      "ADYANTA Technologies delivers innovative software development, enterprise applications, AI automation and digital transformation solutions.",

    path: "/",

    indexable: true,

    ogType: "website",

    category: "home",
  },

  /* ------------------------------------------------------------------------ */
  /* COMPANY                                                                  */
  /* ------------------------------------------------------------------------ */

  "/about": {
    pageKey: "about",

    title: "About Us",

    description:
      "Learn about ADYANTA Technologies, its technology focus, software development approach and digital business solutions.",

    path: "/about",

    indexable: true,

    ogType: "website",

    category: "company",
  },

  /* ------------------------------------------------------------------------ */
  /* CONTACT                                                                  */
  /* ------------------------------------------------------------------------ */

  "/contact": {
    pageKey: "contact",

    title: "Contact Us",

    description:
      "Contact ADYANTA Technologies for enquiries about custom software development, web applications, enterprise applications and digital solutions.",

    path: "/contact",

    indexable: true,

    ogType: "website",

    category: "contact",
  },

  /* ------------------------------------------------------------------------ */
  /* SERVICES                                                                 */
  /* ------------------------------------------------------------------------ */

  "/services": {
    pageKey: "services",

    title: "Software Development Services",

    description:
      "Explore software development and technology service information from ADYANTA Technologies, including web applications, enterprise software and automation.",

    path: "/services",

    indexable: true,

    ogType: "website",

    category: "services",
  },

  /* ------------------------------------------------------------------------ */
  /* SOLUTIONS                                                                */
  /* ------------------------------------------------------------------------ */

  "/solutions": {
    pageKey: "solutions",

    title: "Business Software Solutions",

    description:
      "Explore business software solutions and technology approaches for digital workflows, enterprise applications and business process management.",

    path: "/solutions",

    indexable: true,

    ogType: "website",

    category: "solutions",
  },

  /* ------------------------------------------------------------------------ */
  /* INDUSTRIES                                                               */
  /* ------------------------------------------------------------------------ */

  "/industries": {
    pageKey: "industries",

    title: "Technology Solutions for Industries",

    description:
      "Explore technology applications and software solution information across different business and industry requirements.",

    path: "/industries",

    indexable: true,

    ogType: "website",

    category: "industries",
  },

  /* ------------------------------------------------------------------------ */
  /* PORTFOLIO                                                                */
  /* ------------------------------------------------------------------------ */

  "/portfolio": {
    pageKey: "portfolio",

    title: "Projects and Portfolio",

    description:
      "Explore project and portfolio information from ADYANTA Technologies, including software applications and digital technology work.",

    path: "/portfolio",

    indexable: true,

    ogType: "website",

    category: "portfolio",
  },

  /* ------------------------------------------------------------------------ */
  /* INSIGHTS                                                                 */
  /* ------------------------------------------------------------------------ */

  "/insights": {
    pageKey: "insights",

    title: "Technology Insights",

    description:
      "Explore insights and informational resources covering software development, business technology, applications and digital transformation.",

    path: "/insights",

    indexable: true,

    ogType: "website",

    category: "insights",
  },

  /* ------------------------------------------------------------------------ */
  /* FAQ                                                                      */
  /* ------------------------------------------------------------------------ */

  "/faq": {
    pageKey: "faq",

    title: "Frequently Asked Questions",

    description:
      "Find answers to common questions about software development, business applications, technology services and project requirements.",

    path: "/faq",

    indexable: true,

    ogType: "website",

    category: "faq",
  },

  /* ------------------------------------------------------------------------ */
  /* LOCATIONS                                                                */
  /* ------------------------------------------------------------------------ */

  "/locations": {
    pageKey: "locations",

    title: "Locations and Service Availability",

    description:
      "Explore location-related information for ADYANTA Technologies. Contact the company to confirm service availability for your requirements.",

    path: "/locations",

    indexable: true,

    ogType: "website",

    category: "locations",
  },

  /* ------------------------------------------------------------------------ */
  /* CAREERS                                                                  */
  /* ------------------------------------------------------------------------ */

  "/careers": {
    pageKey: "careers",

    title: "Careers",

    description:
      "Explore career-related information and opportunities associated with ADYANTA Technologies.",

    path: "/careers",

    indexable: true,

    ogType: "website",

    category: "careers",
  },

  /* ------------------------------------------------------------------------ */
  /* TECHNOLOGY                                                               */
  /* ------------------------------------------------------------------------ */

  "/technology-hub": {
    pageKey: "technology-hub",

    title: "Technology Hub",

    description:
      "Explore technology-related information, software development concepts and application technologies.",

    path: "/technology-hub",

    indexable: true,

    ogType: "website",

    category: "technology",
  },

  /* ------------------------------------------------------------------------ */
  /* GALLERY                                                                  */
  /* ------------------------------------------------------------------------ */

  "/gallery": {
    pageKey: "gallery",

    title: "Technology Gallery",

    description:
      "Explore the ADYANTA Technologies gallery and available visual information about projects and technology work.",

    path: "/gallery",

    indexable: true,

    ogType: "website",

    category: "gallery",
  },

  /* ------------------------------------------------------------------------ */
  /* HTML SITEMAP                                                             */
  /* ------------------------------------------------------------------------ */

  "/sitemap": {
    pageKey: "sitemap",

    title: "Website Sitemap",

    description:
      "Browse the ADYANTA Technologies website structure and discover available website sections.",

    path: "/sitemap",

    indexable: true,

    ogType: "website",

    category: "utility",
  },

  /* ------------------------------------------------------------------------ */
  /* PRIVACY POLICY                                                           */
  /* ------------------------------------------------------------------------ */

  "/privacy-policy": {
    pageKey: "privacy-policy",

    title: "Privacy Policy",

    description:
      "Read the privacy policy and information about privacy practices associated with the ADYANTA Technologies website.",

    path: "/privacy-policy",

    indexable: true,

    ogType: "website",

    category: "legal",
  },

  /* ------------------------------------------------------------------------ */
  /* TERMS AND CONDITIONS                                                     */
  /* ------------------------------------------------------------------------ */

  "/terms-and-conditions": {
    pageKey: "terms-and-conditions",

    title: "Terms and Conditions",

    description:
      "Review the terms and conditions applicable to the ADYANTA Technologies website.",

    path: "/terms-and-conditions",

    indexable: true,

    ogType: "website",

    category: "legal",
  },

  /* ------------------------------------------------------------------------ */
  /* GET QUOTE                                                                */
  /* ------------------------------------------------------------------------ */

  "/get-quote": {
    pageKey: "get-quote",

    title: "Request a Project Quote",

    description:
      "Contact ADYANTA Technologies to discuss your software development, website development or business application requirements.",

    path: "/get-quote",

    indexable: true,

    ogType: "website",

    category: "contact",
  },

} as const satisfies Record<
  string,
  PageMetadataDefinition
>;

/* -------------------------------------------------------------------------- */
/* 2. DYNAMIC ROUTE METADATA                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Generic metadata for detail pages.
 *
 * Actual content-specific title, description and keywords
 * will be handled during the later page-wise SEO phase.
 *
 * Dynamic route values are not invented from URL slugs.
 */

export const DYNAMIC_ROUTE_METADATA: readonly DynamicRouteDefinition[] = [

  /* ------------------------------------------------------------------------ */
  /* SERVICE DETAILS                                                          */
  /* ------------------------------------------------------------------------ */

  {
    pattern: "/services/:slug",

    pageKey: "service-detail",

    title: "Service Details",

    description:
      "Explore service information from ADYANTA Technologies, including available capabilities, requirements and project-related information.",

    category: "services",

    ogType: "website",
  },

  /* ------------------------------------------------------------------------ */
  /* SOLUTION DETAILS                                                         */
  /* ------------------------------------------------------------------------ */

  {
    pattern: "/solutions/:slug",

    pageKey: "solution-detail",

    title: "Solution Details",

    description:
      "Explore business solution information, application capabilities and technology approaches for different business requirements.",

    category: "solutions",

    ogType: "website",
  },

  /* ------------------------------------------------------------------------ */
  /* INDUSTRY DETAILS                                                         */
  /* ------------------------------------------------------------------------ */

  {
    pattern: "/industries/:slug",

    pageKey: "industry-detail",

    title: "Industry Information",

    description:
      "Explore industry-related information and technology requirements associated with software and business applications.",

    category: "industries",

    ogType: "website",
  },

  /* ------------------------------------------------------------------------ */
  /* PORTFOLIO DETAILS                                                        */
  /* ------------------------------------------------------------------------ */

  {
    pattern: "/portfolio/:slug",

    pageKey: "portfolio-detail",

    title: "Project Details",

    description:
      "Explore project information and available details about software and technology work from ADYANTA Technologies.",

    category: "portfolio",

    ogType: "website",
  },

  /* ------------------------------------------------------------------------ */
  /* INSIGHT DETAILS                                                          */
  /* ------------------------------------------------------------------------ */

  {
    pattern: "/insights/:slug",

    pageKey: "insight-detail",

    title: "Technology Article",

    description:
      "Read technology-related information and insights covering software development, business applications and digital solutions.",

    category: "insights",

    ogType: "article",
  },

] as const;

/* -------------------------------------------------------------------------- */
/* 3. PRIVATE AND AUTHENTICATION ROUTES                                       */
/* -------------------------------------------------------------------------- */

/**
 * Private routes must never receive public SEO metadata.
 *
 * Prefix matching is used to protect nested dashboard routes.
 */

export const PRIVATE_ROUTE_PREFIXES = [

  "/admin",

  "/dashboard",

  "/login",

  "/register",

  "/forgot-password",

  "/reset-password",

  "/auth",

  "/account",

  "/profile",

] as const;

/**
 * Determine whether a route is private.
 */
export function isPrivateSeoRoute(
  pathname: string,
): boolean {
  const normalizedPath = normalizeSeoPath(pathname);

  const lowerPath = normalizedPath.toLowerCase();

  return PRIVATE_ROUTE_PREFIXES.some((prefix) => {
    return (
      lowerPath === prefix ||
      lowerPath.startsWith(`${prefix}/`)
    );
  });
}

/* -------------------------------------------------------------------------- */
/* 4. NOINDEX METADATA                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Metadata for private routes.
 *
 * Canonical is null because private routes should not
 * be published as public canonical documents.
 */

const PRIVATE_PAGE_METADATA: ResolvedPageMetadata = {

  pageKey: "private",

  title: "Private Area",

  description:
    "This area is not intended for public search engine indexing.",

  canonicalPath: null,

  robots: "noindex,nofollow",

  indexable: false,

  ogType: "website",

  category: "private",

  routeKind: "private",
};

/**
 * Metadata for unknown routes.
 */
const NOT_FOUND_PAGE_METADATA: ResolvedPageMetadata = {

  pageKey: "not-found",

  title: "Page Not Found",

  description:
    "The requested page could not be found on the ADYANTA Technologies website.",

  canonicalPath: null,

  robots: "noindex,nofollow",

  indexable: false,

  ogType: "website",

  category: "not-found",

  routeKind: "not-found",
};

/* -------------------------------------------------------------------------- */
/* 5. ROUTE PATTERN MATCHER                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Match a route against a dynamic route pattern.
 *
 * Example:
 *
 * Pattern: /services/:slug
 * Path:    /services/web-development
 *
 * Returns true.
 *
 * The matcher supports one segment per dynamic parameter.
 */

export function matchesDynamicRoute(
  pathname: string,
  pattern: string,
): boolean {

  const pathSegments = normalizeSeoPath(pathname)
    .split("/")
    .filter(Boolean);

  const patternSegments = normalizeSeoPath(pattern)
    .split("/")
    .filter(Boolean);

  if (pathSegments.length !== patternSegments.length) {
    return false;
  }

  return patternSegments.every((segment, index) => {

    const actualSegment = pathSegments[index];

    if (segment.startsWith(":")) {
      return Boolean(actualSegment?.trim());
    }

    return (
      segment.toLowerCase() ===
      actualSegment?.toLowerCase()
    );
  });
}

/* -------------------------------------------------------------------------- */
/* 6. STATIC ROUTE RESOLVER                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Find static route metadata.
 */

function getStaticRouteMetadata(
  pathname: string,
): PageMetadataDefinition | null {

  const normalizedPath = normalizeSeoPath(pathname);

  const routeKey = Object.keys(
    STATIC_PAGE_METADATA,
  ).find((path) => {
    return path.toLowerCase() === normalizedPath.toLowerCase();
  });

  if (!routeKey) {
    return null;
  }

  return STATIC_PAGE_METADATA[
    routeKey as keyof typeof STATIC_PAGE_METADATA
  ];
}

/* -------------------------------------------------------------------------- */
/* 7. DYNAMIC ROUTE RESOLVER                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Find matching dynamic route configuration.
 */

function getDynamicRouteMetadata(
  pathname: string,
): DynamicRouteDefinition | null {

  return (
    DYNAMIC_ROUTE_METADATA.find((route) =>
      matchesDynamicRoute(
        pathname,
        route.pattern,
      ),
    ) ?? null
  );
}

/* -------------------------------------------------------------------------- */
/* 8. RESOLVED PUBLIC METADATA BUILDER                                        */
/* -------------------------------------------------------------------------- */

/**
 * Build final metadata for a public page.
 *
 * Production:
 * index,follow...
 *
 * Development:
 * noindex,nofollow
 */

function buildResolvedMetadata(
  definition: PageMetadataDefinition,
  isProduction: boolean,
): ResolvedPageMetadata {

  const indexable = definition.indexable;

  return {

    pageKey: definition.pageKey,

    title: definition.title,

    description: definition.description,

    canonicalPath: definition.path,

    robots: indexable
      ? getRobotsDirective(isProduction)
      : "noindex,nofollow",

    indexable,

    ogType: definition.ogType,

    category: definition.category,

    routeKind: "static",
  };
}

/**
 * Build final metadata for a dynamic page.
 *
 * Canonical retains the actual normalized detail route.
 * Actual content-based metadata will replace these defaults later.
 */

function buildDynamicResolvedMetadata(
  definition: DynamicRouteDefinition,
  pathname: string,
  isProduction: boolean,
): ResolvedPageMetadata {

  const canonicalPath = normalizeSeoPath(pathname);

  return {

    pageKey: definition.pageKey,

    title: definition.title,

    description: definition.description,

    canonicalPath,

    robots: getRobotsDirective(isProduction),

    indexable: true,

    ogType: definition.ogType,

    category: definition.category,

    routeKind: "dynamic",
  };
}

/* -------------------------------------------------------------------------- */
/* 9. MAIN METADATA RESOLVER                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Resolve metadata for the current application route.
 *
 * Usage:
 *
 * const metadata = resolvePageMetadata(
 *   window.location.pathname,
 *   import.meta.env.PROD
 * );
 *
 * NOTE:
 * Pass pathname only.
 * Query parameters and hash fragments are removed
 * by normalizeSeoPath().
 */

export function resolvePageMetadata(
  pathname: string,
  isProduction: boolean,
): ResolvedPageMetadata {

  const normalizedPath = normalizeSeoPath(pathname);

  /* ------------------------------------------------------------------------ */
  /* A. PRIVATE ROUTE PROTECTION                                              */
  /* ------------------------------------------------------------------------ */

  if (isPrivateSeoRoute(normalizedPath)) {
    return PRIVATE_PAGE_METADATA;
  }

  /* ------------------------------------------------------------------------ */
  /* B. STATIC ROUTE MATCHING                                                 */
  /* ------------------------------------------------------------------------ */

  const staticMetadata = getStaticRouteMetadata(
    normalizedPath,
  );

  if (staticMetadata) {

    return buildResolvedMetadata(
      staticMetadata,
      isProduction,
    );
  }

  /* ------------------------------------------------------------------------ */
  /* C. DYNAMIC ROUTE MATCHING                                                */
  /* ------------------------------------------------------------------------ */

  const dynamicMetadata = getDynamicRouteMetadata(
    normalizedPath,
  );

  if (dynamicMetadata) {

    return buildDynamicResolvedMetadata(
      dynamicMetadata,
      normalizedPath,
      isProduction,
    );
  }

  /* ------------------------------------------------------------------------ */
  /* D. UNKNOWN ROUTE                                                         */
  /* ------------------------------------------------------------------------ */

  return NOT_FOUND_PAGE_METADATA;
}

/* -------------------------------------------------------------------------- */
/* 10. GET DEFAULT METADATA                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Provide global fallback metadata.
 *
 * This is useful for index.html and initial SEO configuration.
 */

export function getDefaultPageMetadata(
  isProduction: boolean,
): ResolvedPageMetadata {

  return {

    pageKey: "default",

    title: PAGE_METADATA_DEFAULTS.title,

    description: PAGE_METADATA_DEFAULTS.description,

    canonicalPath: "/",

    robots: getRobotsDirective(isProduction),

    indexable: true,

    ogType: PAGE_METADATA_DEFAULTS.ogType,

    category: "home",

    routeKind: "static",
  };
}

/* -------------------------------------------------------------------------- */
/* 11. CHECK PUBLIC ROUTE                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Check whether a route can be considered public.
 */

export function isPublicSeoRoute(
  pathname: string,
): boolean {

  const metadata = resolvePageMetadata(
    pathname,
    true,
  );

  return (
    metadata.routeKind !== "private" &&
    metadata.routeKind !== "not-found"
  );
}

/* -------------------------------------------------------------------------- */
/* 12. CHECK INDEXABILITY                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Determine whether a route is eligible for indexing.
 */

export function isPageIndexable(
  pathname: string,
  isProduction: boolean,
): boolean {

  const metadata = resolvePageMetadata(
    pathname,
    isProduction,
  );

  return (
    isProduction &&
    metadata.indexable &&
    metadata.routeKind !== "private" &&
    metadata.routeKind !== "not-found"
  );
}

/* -------------------------------------------------------------------------- */
/* 13. GET PAGE CANONICAL PATH                                                */
/* -------------------------------------------------------------------------- */

/**
 * Return canonical path for a valid public route.
 *
 * Unknown and private routes return null.
 */

export function getPageCanonicalPath(
  pathname: string,
): string | null {

  const metadata = resolvePageMetadata(
    pathname,
    true,
  );

  return metadata.canonicalPath;
}

/* -------------------------------------------------------------------------- */
/* 14. ROUTE METADATA EXPORT                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Export all static route definitions.
 *
 * Useful for:
 * - Future sitemap generation.
 * - Route validation.
 * - SEO testing.
 *
 * Dynamic routes are intentionally excluded from this collection.
 */

export const ALL_STATIC_PUBLIC_ROUTES = Object.keys(
  STATIC_PAGE_METADATA,
);

/* -------------------------------------------------------------------------- */
/* END OF CENTRALIZED PAGE METADATA ENGINE                                    */
/* -------------------------------------------------------------------------- */