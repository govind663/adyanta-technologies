
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://adyanta.shivshaktiequipments.com";

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const SECTION_NAMES: Record<string, string> = {
  services: "Services",
  solutions: "Solutions",
  industries: "Industries",
  portfolio: "Portfolio",
  insights: "Insights",
  locations: "Locations",
  gallery: "Gallery",
  technology: "Technology",
};

const COLLECTION_PATHS = new Set([
  "/services",
  "/solutions",
  "/industries",
  "/portfolio",
  "/insights",
  "/locations",
  "/gallery",
  "/technology",
]);

const TITLE_OVERRIDES: Record<string, string> = {
  "/": "ADYANTA Technologies Pvt. Ltd.",
  "/about": "About Us",
  "/contact": "Contact Us",
  "/services": "Our Services",
  "/solutions": "Our Solutions",
  "/industries": "Industries We Serve",
  "/portfolio": "Our Portfolio",
  "/insights": "Insights & Resources",
  "/locations": "Our Locations",
  "/gallery": "Project Gallery",
  "/technology": "Technologies",
  "/ai": "AI Solutions",
  "/cloud": "Cloud Solutions",
  "/cybersecurity": "Cybersecurity",
  "/erp-crm": "ERP & CRM Solutions",
  "/mobile-app-development": "Mobile App Development",
  "/web-development": "Web Development",
  "/get-a-quote": "Get a Quote",
  "/faq": "Frequently Asked Questions",
  "/terms": "Terms of Service",
  "/terms-of-service": "Terms of Service",
  "/privacy-policy": "Privacy Policy",
  "/cookie-policy": "Cookie Policy",
  "/refund-policy": "Refund Policy",
};

const ACRONYMS: Record<string, string> = {
  ai: "AI",
  erp: "ERP",
  crm: "CRM",
  api: "API",
  apis: "APIs",
  saas: "SaaS",
  hrms: "HRMS",
  bfsi: "BFSI",
  smes: "SMEs",
  isp: "ISP",
  it: "IT",
  ites: "ITES",
};

type ArticleMeta = {
  datePublished: string;
  authorName: string;
  image: string;
  dateModified?: string;
};

type BreadcrumbEntry = {
  name: string;
  url: string;
};

/**
 * Normalize URL pathname.
 * Removes duplicate and trailing slashes.
 */
function normalizePath(pathname: string): string {
  let path = pathname || "/";

  if (!path.startsWith("/")) {
    path = `/${path}`;
  }

  path = path.replace(/\/+/g, "/");

  if (path.length > 1) {
    path = path.replace(/\/+$/, "");
  }

  return path || "/";
}

/**
 * Convert URL slug into readable page title.
 */
function titleFromPath(pathname: string): string {
  const path = normalizePath(pathname);

  if (TITLE_OVERRIDES[path]) {
    return TITLE_OVERRIDES[path];
  }

  const segments = path.split("/").filter(Boolean);
  const slug = segments[segments.length - 1];

  if (!slug) {
    return "ADYANTA Technologies Pvt. Ltd.";
  }

  try {
    return decodeURIComponent(slug)
      .split("-")
      .map((word) => {
        const lower = word.toLowerCase();

        if (ACRONYMS[lower]) {
          return ACRONYMS[lower];
        }

        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join(" ");
  } catch {
    return slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }
}

/**
 * Safely read metadata from document head.
 */
function readMeta(selector: string): string | undefined {
  const value = document
    .querySelector<HTMLMetaElement>(selector)
    ?.content?.trim();

  return value || undefined;
}

/**
 * Validate and normalize HTTP/HTTPS image URLs.
 */
function getValidImageUrl(value: string): string | undefined {
  try {
    const url = new URL(value, `${SITE_ORIGIN}/`);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
}

/**
 * Read explicitly provided article metadata.
 * Article schema is omitted when required information is missing.
 */
function readArticleMeta(): ArticleMeta | null {
  const datePublished =
    readMeta('meta[property="article:published_time"]') ??
    readMeta('meta[name="article:published_time"]');

  const authorName =
    readMeta('meta[name="article:author"]') ??
    readMeta('meta[property="article:author"]');

  const imageValue =
    readMeta('meta[property="og:image"]') ??
    readMeta('meta[name="twitter:image"]');

  if (
    !datePublished ||
    Number.isNaN(Date.parse(datePublished)) ||
    !authorName ||
    !imageValue
  ) {
    return null;
  }

  const image = getValidImageUrl(imageValue);

  if (!image) {
    return null;
  }

  const modifiedValue =
    readMeta('meta[property="article:modified_time"]') ??
    readMeta('meta[name="article:modified_time"]');

  return {
    datePublished,
    authorName,
    image,
    ...(modifiedValue && !Number.isNaN(Date.parse(modifiedValue))
      ? { dateModified: modifiedValue }
      : {}),
  };
}

/**
 * Identify service detail pages.
 * Example: /services/web-development
 */
function isServiceDetail(path: string): boolean {
  return /^\/services\/[^/]+$/.test(path);
}

/**
 * Identify insight/article detail pages.
 * Example: /insights/seo-guide
 */
function isInsightDetail(path: string): boolean {
  return /^\/insights\/[^/]+$/.test(path);
}

/**
 * Determine the appropriate Schema.org page type.
 */
function getPageType(path: string): string {
  if (path === "/about") {
    return "AboutPage";
  }

  if (path === "/contact") {
    return "ContactPage";
  }

  if (COLLECTION_PATHS.has(path)) {
    return "CollectionPage";
  }

  return "WebPage";
}

/**
 * Generate breadcrumb hierarchy.
 */
function getBreadcrumbs(
  path: string,
  pageTitle: string,
  pageUrl: string
): BreadcrumbEntry[] {
  const entries: BreadcrumbEntry[] = [
    {
      name: "Home",
      url: `${SITE_ORIGIN}/`,
    },
  ];

  if (path === "/") {
    return entries;
  }

  const segments = path.split("/").filter(Boolean);

  const sectionName =
    segments.length > 1
      ? SECTION_NAMES[segments[0]]
      : undefined;

  if (sectionName) {
    entries.push({
      name: sectionName,
      url: `${SITE_ORIGIN}/${segments[0]}`,
    });
  }

  entries.push({
    name: pageTitle,
    url: pageUrl,
  });

  return entries;
}

/**
 * Main Structured Data Component.
 */
export default function StructuredData() {
  const { pathname } = useLocation();

  const path = normalizePath(pathname);

  const pageUrl = `${SITE_ORIGIN}${path}`;

  const fallbackTitle = titleFromPath(path);

  const [pageTitle, setPageTitle] = useState(fallbackTitle);

  const [pageDescription, setPageDescription] = useState<
    string | undefined
  >(undefined);

  const [articleMeta, setArticleMeta] = useState<
    ArticleMeta | null
  >(null);

  /**
   * Read page information after route rendering.
   */
  useEffect(() => {
    const headingElement =
      document.querySelector<HTMLElement>("main h1") ??
      document.querySelector<HTMLElement>("h1");

    const heading = headingElement?.textContent
      ?.replace(/\s+/g, " ")
      .trim();

    setPageTitle(heading || fallbackTitle);

    setPageDescription(
      readMeta('meta[name="description"]')
    );

    setArticleMeta(
      isInsightDetail(path) ? readArticleMeta() : null
    );
  }, [path, fallbackTitle]);

  /**
   * Generate structured data graph.
   */
  const jsonLd = useMemo(() => {
    const pageId = `${pageUrl}#webpage`;
    const serviceId = `${pageUrl}#service`;
    const articleId = `${pageUrl}#article`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;

    // Organization
    const organization = {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "ADYANTA Technologies Pvt. Ltd.",
      url: `${SITE_ORIGIN}/`,
      slogan: "From Origin to Infinity",
    };

    // Website
    const website = {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_ORIGIN}/`,
      name: "ADYANTA Technologies Pvt. Ltd.",
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      inLanguage: "en-IN",
    };

    // Breadcrumb
    const breadcrumbs = getBreadcrumbs(
      path,
      pageTitle,
      pageUrl
    );

    const breadcrumbNode =
      path === "/"
        ? null
        : {
            "@type": "BreadcrumbList",
            "@id": breadcrumbId,
            itemListElement: breadcrumbs.map(
              (item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                item: item.url,
              })
            ),
          };

    // Service Schema
    const serviceNode = isServiceDetail(path)
      ? {
          "@type": "Service",
          "@id": serviceId,
          name: pageTitle,
          url: pageUrl,
          provider: {
            "@id": ORGANIZATION_ID,
          },
          mainEntityOfPage: {
            "@id": pageId,
          },
        }
      : null;

    // Article Schema
    const articleNode =
      isInsightDetail(path) && articleMeta
        ? {
            "@type": "Article",
            "@id": articleId,
            headline: pageTitle,
            image: [articleMeta.image],
            datePublished: articleMeta.datePublished,

            ...(articleMeta.dateModified
              ? {
                  dateModified: articleMeta.dateModified,
                }
              : {}),

            author: {
              "@type": "Person",
              name: articleMeta.authorName,
            },

            publisher: {
              "@id": ORGANIZATION_ID,
            },

            mainEntityOfPage: {
              "@id": pageId,
            },
          }
        : null;

    // Main Page Schema
    const pageNode: Record<string, unknown> = {
      "@type": getPageType(path),
      "@id": pageId,
      url: pageUrl,
      name: pageTitle,

      isPartOf: {
        "@id": WEBSITE_ID,
      },

      about: {
        "@id": ORGANIZATION_ID,
      },

      inLanguage: "en-IN",

      ...(pageDescription
        ? {
            description: pageDescription,
          }
        : {}),

      ...(breadcrumbNode
        ? {
            breadcrumb: {
              "@id": breadcrumbId,
            },
          }
        : {}),

      ...(serviceNode
        ? {
            mainEntity: {
              "@id": serviceId,
            },
          }
        : {}),

      ...(articleNode
        ? {
            mainEntity: {
              "@id": articleId,
            },
          }
        : {}),
    };

    // Complete Schema Graph
    const graph: Record<string, unknown>[] = [
      organization,
      website,
      pageNode,
    ];

    if (breadcrumbNode) {
      graph.push(breadcrumbNode);
    }

    if (serviceNode) {
      graph.push(serviceNode);
    }

    if (articleNode) {
      graph.push(articleNode);
    }

    // Escape HTML-sensitive characters in JSON-LD.
    return JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    }).replace(/</g, "\\u003c");

  }, [
    path,
    pageUrl,
    pageTitle,
    pageDescription,
    articleMeta,
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLd,
      }}
    />
  );
}
