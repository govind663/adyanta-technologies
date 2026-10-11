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

const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const SOCIAL_LINKS = [
  "https://www.linkedin.com/company/adyanta-technologies",
  "https://www.facebook.com/adyantatechnologies",
  "https://www.instagram.com/adyantatechnologies",
  "https://twitter.com/adyantatech",
  "https://www.youtube.com/@adyantatechnologies",
];

const getSiteUrl = (): string => {
  if (import.meta.env.DEV && typeof window !== "undefined") {
    return window.location.origin;
  }

  return PRODUCTION_URL;
};

const getLogoUrl = (): string => {
  const siteUrl = getSiteUrl();

  if (import.meta.env.DEV) {
    return `${siteUrl}/images/logo/logo-dark.svg`;
  }

  return `${PRODUCTION_URL}/assets/images/logo-mark.png`;
};

const normalizeCanonicalPath = (path: string): string => {
  const rawPath = (path || "/").trim();

  // Remove query parameters and fragments.
  const pathWithoutQuery = rawPath.split(/[?#]/, 1)[0] || "/";

  // Ensure the path begins with exactly one slash.
  const normalizedSlashes = `/${pathWithoutQuery}`
    .replace(/\/+/g, "/");

  // Preserve the root path and remove trailing slashes elsewhere.
  if (normalizedSlashes === "/") {
    return "/";
  }

  return normalizedSlashes.replace(/\/+$/, "");
};

const setMetaTag = (
  selector: string,
  attribute: string,
  value: string,
): void => {
  let element = document.head.querySelector(
    selector,
  ) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
};

const setCanonicalUrl = (url: string): void => {
  let element = document.head.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;

  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }

  element.href = url;
};

const createOrganizationSchema = (
  logoUrl: string,
  canonicalUrl: string,
  fullTitle: string,
  description: string,
  customSchema?: Record<string, unknown>,
): Record<string, unknown> => {
  const organizationId = `${PRODUCTION_URL}/#organization`;
  const websiteId = `${PRODUCTION_URL}/#website`;
  const localBusinessId = `${PRODUCTION_URL}/#localbusiness`;

  const defaultSchema = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: COMPANY_NAME,
        alternateName: "ADYANTA",
        url: PRODUCTION_URL,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        image: logoUrl,
        slogan: "FROM ORIGIN TO INFINITY",
        description:
          "ADYANTA Technologies Pvt. Ltd. provides software engineering, custom software development, enterprise applications, mobile apps, ERP, CRM, HRMS, AI automation, e-governance, cloud, DevOps, cybersecurity, API integration, technical SEO, and digital transformation services.",
        telephone: COMPANY_PHONE,
        email: COMPANY_EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mansarover Complex, Kamothe, Sector-34",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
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
      },

      {
        "@type": "LocalBusiness",
        "@id": localBusinessId,
        name: COMPANY_NAME,
        url: PRODUCTION_URL,
        image: logoUrl,
        logo: logoUrl,
        telephone: COMPANY_PHONE,
        email: COMPANY_EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mansarover Complex, Kamothe, Sector-34",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        parentOrganization: {
          "@id": organizationId,
        },
      },

      {
        "@type": "WebSite",
        "@id": websiteId,
        url: PRODUCTION_URL,
        name: COMPANY_NAME,
        description:
          "Official website of ADYANTA Technologies Pvt. Ltd. for software development, AI, ERP, CRM, mobile apps, cloud, cybersecurity, and digital transformation.",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en-IN",
      },

      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: fullTitle,
        description,
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": organizationId,
        },
        inLanguage: "en-IN",
      },

      ...(customSchema ? [customSchema] : []),
    ],
  };

  return defaultSchema;
};

export const SeoHead = ({
  title,
  description,
  canonicalPath = "/",
  type = "website",
  schemaData,
}: SeoProps) => {
  useEffect(() => {
    const siteUrl = getSiteUrl();
    const normalizedPath = normalizeCanonicalPath(canonicalPath);

    const canonicalUrl =
      normalizedPath === "/"
        ? `${siteUrl}/`
        : `${siteUrl}${normalizedPath}`;

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    const fullTitle = trimmedTitle.includes(COMPANY_NAME)
      ? trimmedTitle
      : `${trimmedTitle} | ${COMPANY_NAME}`;

    const logoUrl = getLogoUrl();

    // Document title.
    document.title = fullTitle;

    // Basic SEO metadata.
    setMetaTag(
      'meta[name="description"]',
      "name",
      trimmedDescription,
    );

    setMetaTag(
      'meta[name="author"]',
      "name",
      COMPANY_NAME,
    );

    const robotsContent = import.meta.env.DEV
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

    setMetaTag(
      'meta[name="robots"]',
      "name",
      robotsContent,
    );

    setMetaTag(
      'meta[name="googlebot"]',
      "name",
      robotsContent,
    );

    setMetaTag(
      'meta[name="theme-color"]',
      "name",
      "#F4A300",
    );

    // Canonical URL.
    setCanonicalUrl(canonicalUrl);

    // Open Graph metadata.
    const openGraphType = type === "article" ? "article" : "website";

    setMetaTag(
      'meta[property="og:type"]',
      "property",
      openGraphType,
    );

    setMetaTag(
      'meta[property="og:title"]',
      "property",
      fullTitle,
    );

    setMetaTag(
      'meta[property="og:description"]',
      "property",
      trimmedDescription,
    );

    setMetaTag(
      'meta[property="og:url"]',
      "property",
      canonicalUrl,
    );

    setMetaTag(
      'meta[property="og:site_name"]',
      "property",
      COMPANY_NAME,
    );

    setMetaTag(
      'meta[property="og:locale"]',
      "property",
      "en_IN",
    );

    setMetaTag(
      'meta[property="og:image"]',
      "property",
      logoUrl,
    );

    setMetaTag(
      'meta[property="og:image:alt"]',
      "property",
      `${COMPANY_NAME} logo`,
    );

    // Twitter / X metadata.
    setMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "summary_large_image",
    );

    setMetaTag(
      'meta[name="twitter:title"]',
      "name",
      fullTitle,
    );

    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      trimmedDescription,
    );

    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      logoUrl,
    );

    setMetaTag(
      'meta[name="twitter:image:alt"]',
      "name",
      `${COMPANY_NAME} logo`,
    );

    // Structured data.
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

    const normalizedCustomSchema = schemaData
      ? { ...schemaData }
      : undefined;

    const schema = createOrganizationSchema(
      logoUrl,
      canonicalUrl,
      fullTitle,
      trimmedDescription,
      normalizedCustomSchema,
    );

    scriptTag.textContent = JSON.stringify(schema);

    // Keep the company address referenced and available for future metadata.
    void COMPANY_ADDRESS;

    return () => {
      // Do not remove the shared JSON-LD script here:
      // another route may reuse the same document head.
    };
  }, [title, description, canonicalPath, type, schemaData]);

  return null;
};

export default SeoHead;