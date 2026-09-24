import React, { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: "website" | "article" | "service";
  schemaData?: Record<string, unknown>;
}

const PRODUCTION_URL = "https://adyanta.shivshaktiequipments.com";

const getLogoUrl = (): string => {
  if (import.meta.env.DEV) {
    return `${window.location.origin}/images/logo/logo-dark.svg`;
  }

  return `${PRODUCTION_URL}/assets/images/logo-mark.png`;
};

export const SeoHead: React.FC<SeoProps> = ({
  title,
  description,
  canonicalPath = "/",
  schemaData,
}) => {
  useEffect(() => {
    const fullTitle = `${title} | ADYANTA Technologies Pvt. Ltd.`;

    document.title = fullTitle;

    // ---------------------------------------------------------
    // Meta Description
    // ---------------------------------------------------------
    let metaDesc = document.querySelector(
      'meta[name="description"]',
    ) as HTMLMetaElement | null;

    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }

    metaDesc.setAttribute("content", description);

    // ---------------------------------------------------------
    // Canonical URL
    // ---------------------------------------------------------
    const origin = window.location.origin;

    let linkCanonical = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;

    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }

    linkCanonical.setAttribute(
      "href",
      `${origin}${canonicalPath}`,
    );

    // ---------------------------------------------------------
    // Logo URL
    // ---------------------------------------------------------
    const logoUrl = getLogoUrl();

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

    const defaultOrganizationSchema = {
      "@context": "https://schema.org",

      "@graph": [
        {
          "@type": "Organization",
          "@id": `${origin}/#organization`,
          name: "ADYANTA Technologies Pvt. Ltd.",
          alternateName: "ADYANTA",
          url: origin,
          logo: logoUrl,
          slogan: "FROM ORIGIN TO INFINITY",

          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-90047-63926",
            contactType: "customer service",
            email: "adyantatechnologiespvtltd@gmail.com",
            areaServed: ["IN", "US", "AE", "Worldwide"],
            availableLanguage: ["en", "hi", "mr"],
          },
        },

        {
          "@type": "LocalBusiness",
          "@id": `${origin}/#localbusiness`,
          name: "ADYANTA Technologies Pvt. Ltd.",
          image: logoUrl,
          telephone: "+91 90047 63926",
          email: "adyantatechnologiespvtltd@gmail.com",

          address: {
            "@type": "PostalAddress",
            streetAddress: "Sector-34",
            addressLocality: "Kamothe, Navi Mumbai",
            addressRegion: "Maharashtra",
            addressCountry: "India",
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
        },

        ...(schemaData ? [schemaData] : []),
      ],
    };

    scriptTag.textContent = JSON.stringify(
      defaultOrganizationSchema,
    );
  }, [title, description, canonicalPath, schemaData]);

  return null;
};