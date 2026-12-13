
import React from "react";

import {
  HelmetProvider,
} from "react-helmet-async";

import {
  TooltipProvider,
} from "@/components/ui/tooltip";

import SeoHead from "@/components/common/SeoHead";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface PageMetaProps {
  /**
   * Page title.
   */
  title: string;

  /**
   * Page meta description.
   */
  description: string;

  /**
   * Optional canonical path.
   */
  canonicalPath?: string;

  /**
   * Open Graph image URL.
   */
  ogImage?: string;

  /**
   * Open Graph image alternative text.
   */
  ogImageAlt?: string;

  /**
   * Prevent search engine indexing.
   */
  noindex?: boolean;

  /**
   * Page content type.
   */
  type?: "website" | "article" | "service";

  /**
   * Article or page author.
   */
  author?: string;

  /**
   * Article publication date.
   */
  publishedTime?: string;

  /**
   * Article modification date.
   */
  modifiedTime?: string;

  /**
   * Optional page-specific structured data.
   */
  schemaData?: Record<string, unknown>;
}

/* -------------------------------------------------------------------------- */
/* PAGE META COMPONENT                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Centralized PageMeta compatibility component.
 *
 * Architecture:
 *
 * Page Component
 *       |
 *       v
 *    PageMeta
 *       |
 *       v
 *    SeoHead
 *       |
 *       v
 *   SEOManager
 *       |
 *       +----------------------+
 *       |                      |
 *       v                      v
 * Document Metadata      Structured Data
 *
 * Responsibilities:
 *
 * - Preserve existing PageMeta component usage.
 * - Forward page-level SEO metadata.
 * - Forward canonical URL configuration.
 * - Forward Open Graph image information.
 * - Forward robots indexing instructions.
 * - Forward article author and publication dates.
 * - Forward custom structured data.
 *
 * This component does not directly modify document.head.
 *
 * SEOManager remains the single owner of browser SEO metadata.
 */
const PageMeta = ({
  title,
  description,
  canonicalPath,
  ogImage,
  ogImageAlt,
  noindex = false,
  type = "website",
  author,
  publishedTime,
  modifiedTime,
  schemaData,
}: PageMetaProps) => {
  return (
    <SeoHead
      title={title}
      description={description}
      canonicalPath={canonicalPath}
      ogImage={ogImage}
      ogImageAlt={ogImageAlt}
      noindex={noindex}
      type={type}
      author={author}
      publishedTime={publishedTime}
      modifiedTime={modifiedTime}
      schemaData={schemaData}
    />
  );
};

/* -------------------------------------------------------------------------- */
/* APPLICATION WRAPPER                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Application-level providers.
 *
 * Keep this wrapper available for existing application imports.
 *
 * HelmetProvider is retained for compatibility with any other
 * legacy components that may still use react-helmet-async.
 *
 * PageMeta itself no longer generates Helmet metadata.
 */
export const AppWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <HelmetProvider>
      <TooltipProvider>
        {children}
      </TooltipProvider>
    </HelmetProvider>
  );
};

/* -------------------------------------------------------------------------- */
/* EXPORT                                                                     */
/* -------------------------------------------------------------------------- */

export default PageMeta;
