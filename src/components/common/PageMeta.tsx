import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  noindex?: boolean;
}

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/logo-mark.png`;

const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const normalizeUrl = (path: string): string => {
  try {
    return new URL(path, `${SITE_URL}/`).href;
  } catch {
    return SITE_URL;
  }
};

const PageMeta = ({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
}: PageMetaProps) => {
  const canonicalUrl = canonicalPath
    ? normalizeUrl(canonicalPath)
    : undefined;

  const imageUrl = normalizeUrl(ogImage);

  const robotsContent = noindex
    ? "noindex, nofollow"
    : DEFAULT_ROBOTS;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta name="robots" content={robotsContent} />

      <meta name="googlebot" content={robotsContent} />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />

      <meta name="theme-color" content="#F4A300" />

      <meta
        name="author"
        content="ADYANTA Technologies Pvt. Ltd."
      />

      <meta
        name="application-name"
        content="ADYANTA Technologies"
      />

      {/* Canonical URL */}
      {canonicalUrl && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      {/* Open Graph / Facebook / LinkedIn */}
      <meta property="og:type" content="website" />

      <meta
        property="og:site_name"
        content="ADYANTA Technologies Pvt. Ltd."
      />

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      {canonicalUrl && (
        <meta property="og:url" content={canonicalUrl} />
      )}

      <meta property="og:image" content={imageUrl} />

      <meta
        property="og:image:alt"
        content="ADYANTA Technologies Pvt. Ltd."
      />

      <meta property="og:locale" content="en_IN" />

      <meta property="og:image:type" content="image/png" />

      {/* Twitter / X */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta name="twitter:title" content={title} />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta name="twitter:image" content={imageUrl} />

      <meta
        name="twitter:image:alt"
        content="ADYANTA Technologies Pvt. Ltd."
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
    <TooltipProvider>{children}</TooltipProvider>
  </HelmetProvider>
);

export default PageMeta;