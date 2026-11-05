
import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  type?: "website" | "article" | "service";
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const DEFAULT_DESCRIPTION =
  "ADYANTA Technologies provides professional website development, web applications, CRM, ERP, HRMS, eCommerce, Laravel and PHP development solutions.";

const DEFAULT_OG_IMAGE =
  `${SITE_URL}/assets/images/logo-dark.svg`;

const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/**
 * Normalize and validate HTTP/HTTPS URLs.
 */
const normalizeUrl = (
  value: string,
  baseUrl = `${SITE_URL}/`,
): string | undefined => {
  try {
    const url = new URL(value.trim(), baseUrl);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
};

/**
 * Generate a clean canonical URL.
 * Removes query parameters, fragments and duplicate slashes.
 */
const normalizeCanonicalUrl = (path: string): string => {
  const normalized = path.trim() || "/";

  const url = normalizeUrl(normalized);

  if (!url) {
    return `${SITE_URL}/`;
  }

  const canonical = new URL(url);

  // Keep canonical URLs on the official company domain.
  if (canonical.origin !== SITE_URL) {
    return `${SITE_URL}/`;
  }

  canonical.search = "";
  canonical.hash = "";

  canonical.pathname =
    canonical.pathname
      .replace(/\/+/g, "/")
      .replace(/\/+$/, "") || "/";

  return canonical.href;
};

/**
 * Generate SEO-friendly page title.
 */
const createPageTitle = (title: string): string => {
  const pageTitle = title.trim() || COMPANY_NAME;

  if (
    pageTitle.toLowerCase().includes(
      COMPANY_NAME.toLowerCase(),
    )
  ) {
    return pageTitle;
  }

  return `${pageTitle} | ${COMPANY_NAME}`;
};

/**
 * Page SEO Metadata Component.
 */
const PageMeta = ({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = `${COMPANY_NAME} - From Origin to Infinity`,
  noindex = false,
  type = "website",
  author = COMPANY_NAME,
  publishedTime,
  modifiedTime,
}: PageMetaProps) => {
  const location = useLocation();

  // Automatically use the current route.
  const currentPath = canonicalPath ?? location.pathname;

  const canonicalUrl =
    normalizeCanonicalUrl(currentPath);

  const imageUrl =
    normalizeUrl(ogImage) ?? DEFAULT_OG_IMAGE;

  const pageTitle = createPageTitle(title);

  const pageDescription =
    description.trim() || DEFAULT_DESCRIPTION;

  const robotsContent = noindex
    ? "noindex, nofollow"
    : DEFAULT_ROBOTS;

  // Open Graph supports website and article types.
  const openGraphType =
    type === "article" ? "article" : "website";

  return (
    <Helmet
      htmlAttributes={{
        lang: "en-IN",
      }}
      prioritizeSeoTags
    >
      {/* BASIC SEO */}

      <title>{pageTitle}</title>

      <meta
        name="description"
        content={pageDescription}
      />

      <meta
        name="author"
        content={author}
      />

      <meta
        name="robots"
        content={robotsContent}
      />

      <meta
        name="googlebot"
        content={robotsContent}
      />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />

      <meta
        name="theme-color"
        content="#0f172a"
      />

      <meta
        name="application-name"
        content="ADYANTA Technologies"
      />

      <meta
        name="format-detection"
        content="telephone=no"
      />

      {/* CANONICAL URL */}

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      {/* OPEN GRAPH / FACEBOOK / LINKEDIN */}

      <meta
        property="og:type"
        content={openGraphType}
      />

      <meta
        property="og:site_name"
        content={COMPANY_NAME}
      />

      <meta
        property="og:title"
        content={pageTitle}
      />

      <meta
        property="og:description"
        content={pageDescription}
      />

      <meta
        property="og:url"
        content={canonicalUrl}
      />

      <meta
        property="og:image"
        content={imageUrl}
      />

      <meta
        property="og:image:alt"
        content={ogImageAlt}
      />

      <meta
        property="og:locale"
        content="en_IN"
      />

      {/* ARTICLE-SPECIFIC METADATA */}

      {type === "article" && publishedTime && (
        <meta
          property="article:published_time"
          content={publishedTime}
        />
      )}

      {type === "article" && modifiedTime && (
        <meta
          property="article:modified_time"
          content={modifiedTime}
        />
      )}

      {type === "article" && author && (
        <meta
          property="article:author"
          content={author}
        />
      )}

      {/* TWITTER / X */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageTitle}
      />

      <meta
        name="twitter:description"
        content={pageDescription}
      />

      <meta
        name="twitter:image"
        content={imageUrl}
      />

      <meta
        name="twitter:image:alt"
        content={ogImageAlt}
      />

    </Helmet>
  );
};

/**
 * Application-level providers.
 * Keep this wrapper mounted once at the application root.
 */
export const AppWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <HelmetProvider>
    <TooltipProvider>
      {children}
    </TooltipProvider>
  </HelmetProvider>
);

export default PageMeta;
