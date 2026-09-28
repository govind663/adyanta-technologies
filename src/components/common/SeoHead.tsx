import React, { useEffect } from "react";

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

const getSiteUrl = (): string => {
  return import.meta.env.DEV
    ? window.location.origin
    : PRODUCTION_URL;
};

const getLogoUrl = (): string => {
  if (import.meta.env.DEV) {
    return `${window.location.origin}/images/logo/logo-dark.svg`;
  }

  return `${PRODUCTION_URL}/assets/images/logo-mark.png`;
};

const normalizeCanonicalPath = (path: string): string => {
  if (!path || path === "/") {
    return "/";
  }

  const cleanPath = path.split("?")[0].split("#")[0];

  return cleanPath.startsWith("/")
    ? cleanPath.replace(/\/{2,}/g, "/")
    : `/${cleanPath}`;
};

const setMetaTag = (
  selector: string,
  attribute: string,
  value: string,
) => {
  let element = document.head.querySelector(
    selector,
  ) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  element.setAttribute("content", value);
};

export const SeoHead: React.FC<SeoProps> = ({
  title,
  description,
  canonicalPath = "/",
  type = "website",
  schemaData,
}) => {
  useEffect(() => {
    const siteUrl = getSiteUrl();
    const canonicalBase = import.meta.env.DEV
      ? siteUrl
      : PRODUCTION_URL;

    const normalizedPath =
      normalizeCanonicalPath(canonicalPath);

    const canonicalUrl =
      normalizedPath === "/"
        ? `${canonicalBase}/`
        : `${canonicalBase}${normalizedPath}`;

    const fullTitle =
      title.includes(COMPANY_NAME)
        ? title
        : `${title} | ${COMPANY_NAME}`;

    const logoUrl = getLogoUrl();

    // ---------------------------------------------------------
    // Document Title
    // ---------------------------------------------------------
    document.title = fullTitle;

    // ---------------------------------------------------------
    // Basic SEO Meta
    // ---------------------------------------------------------
    setMetaTag(
      'meta[name="description"]',
      "name",
      "description",
    );

    setMetaTag(
      'meta[name="description"]',
      "name",
      description,
    );

    setMetaTag(
      'meta[name="author"]',
      "name",
      COMPANY_NAME,
    );

    setMetaTag(
      'meta[name="robots"]',
      "name",
      import.meta.env.DEV
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    setMetaTag(
      'meta[name="googlebot"]',
      "name",
      import.meta.env.DEV
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    setMetaTag(
      'meta[name="theme-color"]',
      "name",
      "#F4A300",
    );

    // ---------------------------------------------------------
    // Canonical URL
    // ---------------------------------------------------------
    let linkCanonical = document.head.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;

    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }

    linkCanonical.setAttribute("href", canonicalUrl);

    // ---------------------------------------------------------
    // Open Graph
    // ---------------------------------------------------------
    setMetaTag(
      'meta[property="og:type"]',
      "property",
      type === "article" ? "article" : "website",
    );

    setMetaTag(
      'meta[property="og:title"]',
      "property",
      fullTitle,
    );

    setMetaTag(
      'meta[property="og:description"]',
      "property",
      description,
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

    // ---------------------------------------------------------
    // Twitter / X
    // ---------------------------------------------------------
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
      description,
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

    // ---------------------------------------------------------
    // JSON-LD Schema
    // ---------------------------------------------------------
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

    const customSchema = schemaData
      ? Object.fromEntries(
          Object.entries(schemaData).filter(
            ([key]) => key !== "@context",
          ),
        )
      : null;

    const defaultOrganizationSchema = {
      "@context": "https://schema.org",

      "@graph": [
        {
          "@type": "Organization",
          "@id": `${PRODUCTION_URL}/#organization`,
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
            "ADYANTA Technologies Pvt. Ltd. is a software engineering and technology solutions company providing custom software development, enterprise web applications, mobile apps, ERP, CRM, HRMS, AI automation, e-governance, cloud, DevOps, cybersecurity, API integration, technical SEO, and digital transformation services.",
          telephone: COMPANY_PHONE,
          email: COMPANY_EMAIL,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Mansarover Complex, Kamothe, Sector-34",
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
              availableLanguage: [
                "English",
                "Hindi",
                "Marathi",
              ],
            },
          ],
          sameAs: [
            "https://www.linkedin.com/company/adyanta-technologies",
            "https://www.facebook.com/adyantatechnologies",
            "https://www.instagram.com/adyantatechnologies",
            "https://twitter.com/adyantatech",
            "https://www.youtube.com/@adyantatechnologies",
          ],
        },

        {
          "@type": "LocalBusiness",
          "@id": `${PRODUCTION_URL}/#localbusiness`,
          name: COMPANY_NAME,
          url: PRODUCTION_URL,
          image: logoUrl,
          logo: logoUrl,
          telephone: COMPANY_PHONE,
          email: COMPANY_EMAIL,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Mansarover Complex, Kamothe, Sector-34",
            addressLocality: "Navi Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "",
            addressCountry: "IN",
          },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
          priceRange: "$$",
          parentOrganization: {
            "@id": `${PRODUCTION_URL}/#organization`,
          },
        },

        {
          "@type": "WebSite",
          "@id": `${PRODUCTION_URL}/#website`,
          url: PRODUCTION_URL,
          name: COMPANY_NAME,
          description:
            "Official website of ADYANTA Technologies Pvt. Ltd. for custom software development, e-governance, AI, ERP, CRM, mobile apps, cloud, cybersecurity, and digital transformation.",
          publisher: {
            "@id": `${PRODUCTION_URL}/#organization`,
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
            "@id": `${PRODUCTION_URL}/#website`,
          },
          about: {
            "@id": `${PRODUCTION_URL}/#organization`,
          },
          inLanguage: "en-IN",
        },

        ...(customSchema ? [customSchema] : []),
      ],
    };

    scriptTag.textContent = JSON.stringify(
      defaultOrganizationSchema,
    );
  }, [
    title,
    description,
    canonicalPath,
    type,
    schemaData,
  ]);

  return null;
};