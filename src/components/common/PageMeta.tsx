import React from "react";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  noindex?: boolean;
}

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const DEFAULT_OG_IMAGE =
  "https://adyanta.shivshaktiequipments.com/assets/images/logo-mark.png";

const PageMeta = ({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
}: PageMetaProps) => {
  const canonicalUrl = canonicalPath
    ? `${SITE_URL}${
        canonicalPath.startsWith("/")
          ? canonicalPath
          : `/${canonicalPath}`
      }`
    : undefined;

  const robotsContent = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  return (
    <Helmet>
      <title>{title}</title>

      <meta
        name="description"
        content={description}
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
        content="#F4A300"
      />

      <meta
        name="author"
        content="ADYANTA Technologies Pvt. Ltd."
      />

      <meta
        name="application-name"
        content="ADYANTA Technologies"
      />

      {canonicalUrl && (
        <link
          rel="canonical"
          href={canonicalUrl}
        />
      )}

      {/* Open Graph */}
      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:site_name"
        content="ADYANTA Technologies Pvt. Ltd."
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      {canonicalUrl && (
        <meta
          property="og:url"
          content={canonicalUrl}
        />
      )}

      <meta
        property="og:image"
        content={ogImage}
      />

      <meta
        property="og:image:alt"
        content="ADYANTA Technologies Pvt. Ltd. logo"
      />

      <meta
        property="og:locale"
        content="en_IN"
      />

      {/* Twitter / X */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={ogImage}
      />

      <meta
        name="twitter:image:alt"
        content="ADYANTA Technologies Pvt. Ltd. logo"
      />
    </Helmet>
  );
};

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