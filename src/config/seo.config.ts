/**
 * ADYANTA Technologies
 * Centralized SEO + AEO + GEO Configuration
 *
 * Purpose:
 * - Maintain one global SEO configuration.
 * - Keep website identity consistent.
 * - Centralize canonical URL generation.
 * - Provide environment-aware robots directives.
 *
 * No page-specific content is modified here.
 */

const SITE_ORIGIN = "https://adyanta.shivshaktiequipments.com";

export const SEO_CONFIG = {
  /**
   * Global website identity
   */
  site: {
    origin: SITE_ORIGIN,
    name: "ADYANTA Technologies",
    language: "en",
    locale: "en_IN",
  },

  /**
   * Global fallback metadata.
   * Existing homepage description is preserved.
   */
  defaults: {
    title: "ADYANTA Technologies",

    description:
      "ADYANTA Technologies delivers innovative software development, enterprise applications, AI automation and digital transformation solutions.",
  },

  /**
   * Search engine indexing directives.
   *
   * Development environments should not be indexed.
   */
  robots: {
    production:
      "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",

    nonProduction: "noindex,nofollow",
  },

  /**
   * Open Graph defaults
   */
  openGraph: {
    type: "website",
    locale: "en_IN",
  },

  /**
   * Twitter / X defaults
   */
  twitter: {
    card: "summary_large_image",
  },

  /**
   * Canonical URL policy:
   * - Remove query parameters.
   * - Remove URL fragments.
   * - Collapse duplicate slashes.
   * - Keep trailing slash only on homepage.
   */
  canonical: {
    removeQueryAndHash: true,
    trailingSlash: "root-only",
  },

  /**
   * Stable structured-data entity identifiers.
   */
  schemaIds: {
    organization: `${SITE_ORIGIN}/#organization`,
    website: `${SITE_ORIGIN}/#website`,
  },
} as const;

/**
 * Normalize an internal route into a canonical path.
 *
 * Examples:
 * /services/       -> /services
 * /about?ref=home  -> /about
 * /                -> /
 */
export function normalizeSeoPath(
  input?: string | null,
): string {
  let pathname = (input || "/").trim();

  if (!pathname) {
    return "/";
  }

  /**
   * Accept absolute URLs only from our own domain.
   * External URLs must never become canonical URLs.
   */
  if (/^https?:\/\//i.test(pathname)) {
    try {
      const parsedUrl = new URL(pathname);
      const configuredHost = new URL(
        SEO_CONFIG.site.origin,
      ).hostname;

      if (parsedUrl.hostname !== configuredHost) {
        return "/";
      }

      pathname = parsedUrl.pathname;
    } catch {
      return "/";
    }
  }

  /**
   * Remove query parameters and hash fragments.
   */
  if (SEO_CONFIG.canonical.removeQueryAndHash) {
    pathname = pathname.split(/[?#]/, 1)[0] || "/";
  }

  /**
   * Ensure leading slash.
   */
  if (!pathname.startsWith("/")) {
    pathname = `/${pathname}`;
  }

  /**
   * Collapse repeated slashes.
   */
  pathname = pathname.replace(/\/{2,}/g, "/");

  /**
   * Homepage keeps trailing slash.
   * Other routes use no trailing slash.
   */
  if (pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * Resolve one canonical URL for the entire application.
 *
 * Examples:
 * /                 -> https://adyanta.shivshaktiequipments.com/
 * /about            -> https://adyanta.shivshaktiequipments.com/about
 * /services/laravel -> https://adyanta.shivshaktiequipments.com/services/laravel
 */
export function resolveCanonicalUrl(
  pathname?: string | null,
): string {
  const normalizedPath = normalizeSeoPath(pathname);

  if (normalizedPath === "/") {
    return `${SEO_CONFIG.site.origin}/`;
  }

  return `${SEO_CONFIG.site.origin}${normalizedPath}`;
}

/**
 * Return environment-specific robots directives.
 *
 * Pass import.meta.env.PROD from the SEO manager.
 */
export function getRobotsDirective(
  isProduction: boolean,
): string {
  return isProduction
    ? SEO_CONFIG.robots.production
    : SEO_CONFIG.robots.nonProduction;
}

/**
 * Export commonly used identity constants.
 */
export const SEO_SITE_ORIGIN = SEO_CONFIG.site.origin;
export const SEO_SITE_NAME = SEO_CONFIG.site.name;
export const SEO_SITE_LANGUAGE = SEO_CONFIG.site.language;
export const SEO_SITE_LOCALE = SEO_CONFIG.site.locale;