
import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: "website" | "article" | "service";
  schemaData?: Record<string, unknown>;
}

const PRODUCTION_URL = "https://adyanta.shivshaktiequipments.com";

const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_EMAIL = "adyantatechnologiespvtltd@gmail.com";
const COMPANY_PHONE = "+91 90047 63926";

const ORGANIZATION_ID = `${PRODUCTION_URL}/#organization`;
const WEBSITE_ID = `${PRODUCTION_URL}/#website`;
const LOCAL_BUSINESS_ID = `${PRODUCTION_URL}/#localbusiness`;

const COMPANY_ADDRESS = {
  streetAddress: "Mansarover Complex, Kamothe, Sector-34",
  addressLocality: "Navi Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "410209",
  addressCountry: "IN",
};

const SOCIAL_LINKS = [
  "https://www.linkedin.com/company/adyanta-technologies",
  "https://www.facebook.com/adyantatechnologies",
  "https://www.instagram.com/adyantatechnologies",
  "https://twitter.com/adyantatech",
  "https://www.youtube.com/@adyantatechnologies",
];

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

type MetaAttribute = "name" | "property";

type BreadcrumbEntry = {
  name: string;
  url: string;
};

/**
 * Get the correct site origin.
 */
const getSiteUrl = (): string => {
  if (import.meta.env.DEV && typeof window !== "undefined") {
    return window.location.origin.replace(/\/+$/, "");
  }

  return PRODUCTION_URL;
};

/**
 * Get the company logo URL.
 */
const getLogoUrl = (): string => {
  if (import.meta.env.DEV) {
    return `${getSiteUrl()}/images/logo/logo-dark.svg`;
  }

  return `${PRODUCTION_URL}/assets/images/logo-dark.png`;
};

/**
 * Normalize canonical path.
 * Removes duplicate slashes, query parameters and fragments.
 */
const normalizeCanonicalPath = (path: string): string => {
  const rawPath = (path || "/").trim();

  const pathWithoutQuery = rawPath.split(/[?#]/, 1)[0] || "/";

  const normalizedPath = `/${pathWithoutQuery}`
    .replace(/\/+/g, "/");

  if (normalizedPath === "/") {
    return "/";
  }

  return normalizedPath.replace(/\/+$/, "");
};

/**
 * Update or create meta tags correctly.
 *
 * Important:
 * name/property identifies the metadata field.
 * content stores its actual value.
 */
const setMetaTag = (
  attribute: MetaAttribute,
  key: string,
  content: string,
): void => {
  const selector = `meta[${attribute}="${key}"]`;

  const elements = document.head.querySelectorAll<HTMLMetaElement>(
    selector,
  );

  let element = elements[0];

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  // Remove duplicate metadata tags.
  elements.forEach((duplicate, index) => {
    if (index > 0) {
      duplicate.remove();
    }
  });

  element.setAttribute("content", content);
};

/**
 * Update canonical URL and remove duplicate canonical tags.
 */
const setCanonicalUrl = (url: string): void => {
  const elements = document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  let element = elements[0];

  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }

  element.href = url;

  // Prevent multiple canonical URLs.
  elements.forEach((duplicate, index) => {
    if (index > 0) {
      duplicate.remove();
    }
  });
};

/**
 * Generate readable page breadcrumbs.
 */
const getBreadcrumbs = (
  pathname: string,
  pageTitle: string,
  canonicalUrl: string,
): BreadcrumbEntry[] => {
  const breadcrumbs: BreadcrumbEntry[] = [
    {
      name: "Home",
      url: `${PRODUCTION_URL}/`,
    },
  ];

  if (pathname === "/") {
    return breadcrumbs;
  }

  const segments = pathname.split("/").filter(Boolean);

  const sectionName =
    segments.length > 1
      ? SECTION_NAMES[segments[0]]
      : undefined;

  if (sectionName) {
    breadcrumbs.push({
      name: sectionName,
      url: `${PRODUCTION_URL}/${segments[0]}`,
    });
  }

  breadcrumbs.push({
    name: pageTitle,
    url: canonicalUrl,
  });

  return breadcrumbs;
};

/**
 * Determine page schema type.
 */
const getPageType = (pathname: string): string => {
  if (pathname === "/about") {
    return "AboutPage";
  }

  if (pathname === "/contact") {
    return "ContactPage";
  }

  if (COLLECTION_PATHS.has(pathname)) {
    return "CollectionPage";
  }

  return "WebPage";
};

/**
 * Convert custom schema data into individual graph nodes.
 * Supports both single schema objects and @graph objects.
 */
const getCustomSchemaNodes = (
  schemaData?: Record<string, unknown>,
): Record<string, unknown>[] => {
  if (!schemaData) {
    return [];
  }

  const customGraph = schemaData["@graph"];

  if (Array.isArray(customGraph)) {
    return customGraph.filter(
      (node): node is Record<string, unknown> =>
        node !== null &&
        typeof node === "object" &&
        !Array.isArray(node),
    );
  }

  const node = { ...schemaData };

  // The root graph already defines the shared context.
  delete node["@context"];
  delete node["@graph"];

  return Object.keys(node).length > 0 ? [node] : [];
};

/**
 * Find a custom schema node by its @type.
 */
const hasSchemaType = (
  node: Record<string, unknown>,
  expectedType: string,
): boolean => {
  const type = node["@type"];

  if (type === expectedType) {
    return true;
  }

  return Array.isArray(type) && type.includes(expectedType);
};

/**
 * Safely serialize JSON-LD.
 *
 * Escapes HTML-sensitive characters to prevent script injection.
 */
const serializeJsonLd = (
  data: Record<string, unknown>,
): string => {
  return JSON.stringify(data).replace(
    /[<>&\u2028\u2029]/g,
    (character) => {
      const replacements: Record<string, string> = {
        "<": "\\u003c",
        ">": "\\u003e",
        "&": "\\u0026",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029",
      };

      return replacements[character];
    },
  );
};

/**
 * Create Organization, LocalBusiness, WebSite,
 * WebPage, Breadcrumb, Service and Article schemas.
 */
const createStructuredData = (
  canonicalUrl: string,
  fullTitle: string,
  description: string,
  logoUrl: string,
  type: SeoProps["type"],
  customSchema?: Record<string, unknown>,
): Record<string, unknown> => {
  const pageId = `${canonicalUrl}#webpage`;
  const serviceId = `${canonicalUrl}#service`;
  const articleId = `${canonicalUrl}#article`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const customNodes = getCustomSchemaNodes(customSchema);

  // Organization Schema
  const organization = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY_NAME,
    alternateName: "ADYANTA",
    url: `${PRODUCTION_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    image: logoUrl,
    slogan: "From Origin to Infinity",
    description:
      "ADYANTA Technologies provides software engineering, custom software development, enterprise applications, mobile apps, ERP, CRM, HRMS, AI automation, e-governance, cloud, DevOps, cybersecurity, API integration, technical SEO, and digital transformation services.",
    telephone: COMPANY_PHONE,
    email: COMPANY_EMAIL,
    address: {
      "@type": "PostalAddress",
      ...COMPANY_ADDRESS,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "State",
        name: "Maharashtra",
      },
      {
        "@type": "City",
        name: "Navi Mumbai",
      },
      {
        "@type": "City",
        name: "Panvel",
      },
      {
        "@type": "City",
        name: "Mumbai",
      },
      {
        "@type": "Place",
        name: "Worldwide",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY_PHONE,
        email: COMPANY_EMAIL,
        contactType: "customer service",
        areaServed: ["IN", "US", "AE"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    sameAs: SOCIAL_LINKS,
  };

  // Local Business Schema
  const localBusiness = {
    "@type": "LocalBusiness",
    "@id": LOCAL_BUSINESS_ID,
    name: COMPANY_NAME,
    url: `${PRODUCTION_URL}/`,
    image: logoUrl,
    logo: logoUrl,
    telephone: COMPANY_PHONE,
    email: COMPANY_EMAIL,
    address: {
      "@type": "PostalAddress",
      ...COMPANY_ADDRESS,
    },
    parentOrganization: {
      "@id": ORGANIZATION_ID,
    },
  };

  // Website Schema
  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${PRODUCTION_URL}/`,
    name: COMPANY_NAME,
    description:
      "Official website of ADYANTA Technologies for software development, AI, ERP, CRM, mobile apps, cloud, cybersecurity, and digital transformation.",
    publisher: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-IN",
  };

  // Breadcrumb Schema
  const breadcrumbNode =
    canonicalUrl === `${PRODUCTION_URL}/`
      ? null
      : {
          "@type": "BreadcrumbList",
          "@id": breadcrumbId,
          itemListElement: getBreadcrumbs(
            normalizeCanonicalPath(
              canonicalUrl.replace(PRODUCTION_URL, ""),
            ),
            fullTitle,
            canonicalUrl,
          ).map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
          })),
        };

  // Service Schema
  const customServiceIndex =
    type === "service"
      ? customNodes.findIndex((node) =>
          hasSchemaType(node, "Service"),
        )
      : -1;

  const customService =
    customServiceIndex >= 0
      ? customNodes[customServiceIndex]
      : undefined;

  const serviceNode =
    type === "service"
      ? {
          "@type": "Service",
          "@id": serviceId,
          name: fullTitle,
          description,
          url: canonicalUrl,
          provider: {
            "@id": ORGANIZATION_ID,
          },
          ...(customService ?? {}),
        }
      : null;

  // Article Schema
  const customArticleIndex =
    type === "article"
      ? customNodes.findIndex((node) =>
          hasSchemaType(node, "Article"),
        )
      : -1;

  const customArticle =
    customArticleIndex >= 0
      ? customNodes[customArticleIndex]
      : undefined;

  const articleNode =
    type === "article"
      ? {
          "@type": "Article",
          "@id": articleId,
          headline: fullTitle,
          description,
          url: canonicalUrl,
          mainEntityOfPage: {
            "@id": pageId,
          },
          publisher: {
            "@id": ORGANIZATION_ID,
          },
          ...(customArticle ?? {}),
        }
      : null;

  // Custom schemas not already merged into Article or Service.
  const additionalCustomNodes = customNodes.filter(
    (_, index) =>
      index !== customServiceIndex &&
      index !== customArticleIndex,
  );

  // Main WebPage Schema
  const pageNode: Record<string, unknown> = {
    "@type": getPageType(
      normalizeCanonicalPath(
        canonicalUrl.replace(PRODUCTION_URL, ""),
      ),
    ),
    "@id": pageId,
    url: canonicalUrl,
    name: fullTitle,
    description,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-IN",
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
            "@id": serviceNode["@id"] ?? serviceId,
          },
        }
      : {}),
    ...(articleNode
      ? {
          mainEntity: {
            "@id": articleNode["@id"] ?? articleId,
          },
        }
      : {}),
  };

  // Assemble complete graph.
  const graph: Record<string, unknown>[] = [
    organization,
    localBusiness,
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

  graph.push(...additionalCustomNodes);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * SEO Head Component
 */
export const SeoHead = ({
  title,
  description,
  canonicalPath = "/",
  type = "website",
  schemaData,
}: SeoProps) => {
  useEffect(() => {
    const siteUrl = getSiteUrl();

    const normalizedPath =
      normalizeCanonicalPath(canonicalPath);

    const canonicalUrl =
      normalizedPath === "/"
        ? `${siteUrl}/`
        : `${siteUrl}${normalizedPath}`;

    const trimmedTitle = title.trim() || COMPANY_NAME;
    const trimmedDescription = description.trim();

    // Prevent duplicate company name in document title.
    const fullTitle = trimmedTitle
      .toLowerCase()
      .includes(COMPANY_NAME.toLowerCase())
      ? trimmedTitle
      : `${trimmedTitle} | ${COMPANY_NAME}`;

    const logoUrl = getLogoUrl();

    // 1. Document Title
    document.title = fullTitle;

    // 2. Basic SEO Metadata
    setMetaTag(
      "name",
      "description",
      trimmedDescription,
    );

    setMetaTag(
      "name",
      "author",
      COMPANY_NAME,
    );

    setMetaTag(
      "name",
      "robots",
      import.meta.env.DEV
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    setMetaTag(
      "name",
      "googlebot",
      import.meta.env.DEV
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    setMetaTag(
      "name",
      "theme-color",
      "#0f172a",
    );

    // 3. Canonical URL
    setCanonicalUrl(canonicalUrl);

    // 4. Open Graph Metadata
    const openGraphType =
      type === "article" ? "article" : "website";

    setMetaTag(
      "property",
      "og:type",
      openGraphType,
    );

    setMetaTag(
      "property",
      "og:title",
      fullTitle,
    );

    setMetaTag(
      "property",
      "og:description",
      trimmedDescription,
    );

    setMetaTag(
      "property",
      "og:url",
      canonicalUrl,
    );

    setMetaTag(
      "property",
      "og:site_name",
      COMPANY_NAME,
    );

    setMetaTag(
      "property",
      "og:locale",
      "en_IN",
    );

    setMetaTag(
      "property",
      "og:image",
      logoUrl,
    );

    setMetaTag(
      "property",
      "og:image:alt",
      `${COMPANY_NAME} logo`,
    );

    // 5. Twitter / X Metadata
    setMetaTag(
      "name",
      "twitter:card",
      "summary_large_image",
    );

    setMetaTag(
      "name",
      "twitter:title",
      fullTitle,
    );

    setMetaTag(
      "name",
      "twitter:description",
      trimmedDescription,
    );

    setMetaTag(
      "name",
      "twitter:image",
      logoUrl,
    );

    setMetaTag(
      "name",
      "twitter:image:alt",
      `${COMPANY_NAME} logo`,
    );

    // 6. Structured Data
    const scriptId = "adyanta-dynamic-jsonld";

    let scriptTag = document.getElementById(
      scriptId,
    ) as HTMLScriptElement | null;

    if (!scriptTag) {
      scriptTag = document.createElement("script");
      scriptTag.id = scriptId;
      scriptTag.type = "application/ld+json";
      document.head.appendChild(scriptTag);
    }

    const schema = createStructuredData(
      canonicalUrl,
      fullTitle,
      trimmedDescription,
      logoUrl,
      type,
      schemaData,
    );

    scriptTag.textContent = serializeJsonLd(schema);

    // Do not remove the shared JSON-LD script here.
    // Another route may reuse the same document head.

  }, [
    title,
    description,
    canonicalPath,
    type,
    schemaData,
  ]);

  return null;
};

export default SeoHead;
