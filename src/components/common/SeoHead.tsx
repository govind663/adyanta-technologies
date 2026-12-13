
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
    SEO_CONFIG,
    SEO_SITE_NAME,
    normalizeSeoPath,
    resolveCanonicalUrl,
} from "@/config/seo.config";

import { COMPANY_PROFILE } from "@/data/seo/company-profile";

import {
    resolvePageMetadata,
    type ResolvedPageMetadata,
} from "@/data/seo/page-metadata";

/*
|--------------------------------------------------------------------------
| SEO PROPS
|--------------------------------------------------------------------------
|
| Supports existing PageMeta properties and centralized SEO fields.
|
*/

export interface SeoProps {
    title?: string;

    description?: string;

    canonicalPath?: string;

    type?: "website" | "article" | "service";

    schemaData?: Record<string, unknown>;

    noindex?: boolean;

    ogImage?: string;

    ogImageAlt?: string;

    author?: string;

    publishedTime?: string;

    modifiedTime?: string;
}

/*
|--------------------------------------------------------------------------
| SEO PAGE UPDATE TYPE
|--------------------------------------------------------------------------
|
| This payload is consumed by SEOManager.
|
| Optional fields preserve compatibility with existing
| SEOManager fallback update objects.
|
*/

export interface SeoPageUpdate {
    pathname: string;

    metadata: ResolvedPageMetadata;

    title: string;

    description: string;

    canonicalUrl: string | null;

    type: "website" | "article" | "service";

    schemaData?: Record<string, unknown>;

    noindex?: boolean;

    ogImage?: string;

    ogImageAlt?: string;

    author?: string;

    publishedTime?: string;

    modifiedTime?: string;
}

/*
|--------------------------------------------------------------------------
| CENTRAL COMPANY INFORMATION
|--------------------------------------------------------------------------
*/

const COMPANY_NAME =
    SEO_SITE_NAME ||
    COMPANY_PROFILE.identity.brandName;

const DEFAULT_TITLE =
    SEO_CONFIG.defaults.title ||
    COMPANY_NAME;

const DEFAULT_DESCRIPTION =
    SEO_CONFIG.defaults.description ||
    COMPANY_PROFILE.identity.description;

/*
|--------------------------------------------------------------------------
| TEXT UTILITIES
|--------------------------------------------------------------------------
*/

const cleanText = (
    value?: string | null
): string => {
    if (!value || typeof value !== "string") {
        return "";
    }

    return value
        .replace(/\s+/g, " ")
        .trim();
};

/*
|--------------------------------------------------------------------------
| PAGE TITLE FORMATTER
|--------------------------------------------------------------------------
|
| Prevents duplicate company names.
|
| Example:
| About Us
| becomes:
| About Us | ADYANTA Technologies
|
*/

const formatPageTitle = (
    title: string
): string => {

    const normalizedTitle = cleanText(title);

    if (!normalizedTitle) {
        return COMPANY_NAME;
    }

    const companyNameExists = normalizedTitle
        .toLowerCase()
        .includes(COMPANY_NAME.toLowerCase());

    if (companyNameExists) {
        return normalizedTitle;
    }

    return `${normalizedTitle} | ${COMPANY_NAME}`;
};

/*
|--------------------------------------------------------------------------
| SAFE IMAGE URL
|--------------------------------------------------------------------------
|
| Supports:
| - Absolute HTTP/HTTPS URLs.
| - Root-relative paths.
| - Relative image paths.
|
| Rejects:
| - javascript:
| - data:
| - Other unsafe protocols.
| - URLs containing credentials.
|
*/

const normalizeImageUrl = (
    value?: string
): string | undefined => {

    const normalizedValue = cleanText(value);

    if (!normalizedValue) {
        return undefined;
    }

    try {
        const url = new URL(
            normalizedValue,
            `${SEO_CONFIG.site.origin}/`
        );

        if (
            url.protocol !== "https:" &&
            url.protocol !== "http:"
        ) {
            return undefined;
        }

        if (url.username || url.password) {
            return undefined;
        }

        return url.href;

    } catch {
        return undefined;
    }
};

/*
|--------------------------------------------------------------------------
| SAFE CANONICAL URL
|--------------------------------------------------------------------------
|
| Canonical URLs always use the centralized website domain.
|
| External domains cannot become canonical URLs.
|
*/

const createCanonicalUrl = (
    path?: string | null
): string | null => {

    const normalizedPath = cleanText(path);

    if (!normalizedPath) {
        return null;
    }

    try {
        const safePath = normalizeSeoPath(
            normalizedPath
        );

        return resolveCanonicalUrl(safePath);

    } catch {
        return null;
    }
};

/*
|--------------------------------------------------------------------------
| ARTICLE DATE VALIDATION
|--------------------------------------------------------------------------
|
| Only valid date values are forwarded.
|
*/

const normalizeArticleDate = (
    value?: string
): string | undefined => {

    const normalizedValue = cleanText(value);

    if (!normalizedValue) {
        return undefined;
    }

    const timestamp = Date.parse(normalizedValue);

    if (Number.isNaN(timestamp)) {
        return undefined;
    }

    return normalizedValue;
};

/*
|--------------------------------------------------------------------------
| ROUTE INDEXING VALIDATION
|--------------------------------------------------------------------------
|
| Private and unknown routes must not become indexable
| through a page-level override.
|
*/

const isRouteRestricted = (
    metadata: ResolvedPageMetadata
): boolean => {

    return (
        !metadata.indexable ||
        metadata.routeKind === "private" ||
        metadata.routeKind === "not-found"
    );
};

/*
|--------------------------------------------------------------------------
| CENTRALIZED SEO UPDATE STORE
|--------------------------------------------------------------------------
|
| SeoHead publishes updates.
| SEOManager subscribes to updates.
|
| The latest update is retained so SEOManager can receive
| it even when the initial publication happens before
| its subscription.
|
*/

type SeoUpdateListener = (
    update: SeoPageUpdate
) => void;

let currentSeoUpdate: SeoPageUpdate | null = null;

const seoUpdateListeners = new Set<SeoUpdateListener>();

/*
|--------------------------------------------------------------------------
| GET LATEST SEO UPDATE
|--------------------------------------------------------------------------
*/

export const getLatestSeoUpdate = ():
    SeoPageUpdate | null => {

    return currentSeoUpdate;
};

/*
|--------------------------------------------------------------------------
| SUBSCRIBE TO SEO UPDATES
|--------------------------------------------------------------------------
|
| Returns an unsubscribe function.
|
*/

export const subscribeToSeoUpdates = (
    listener: SeoUpdateListener
): (() => void) => {

    seoUpdateListeners.add(listener);

    /*
     * Immediately provide the latest update.
     */
    if (currentSeoUpdate) {
        listener(currentSeoUpdate);
    }

    /*
     * Remove listener during component cleanup.
     */
    return () => {
        seoUpdateListeners.delete(listener);
    };
};

/*
|--------------------------------------------------------------------------
| PUBLISH SEO UPDATE
|--------------------------------------------------------------------------
*/

const publishSeoUpdate = (
    update: SeoPageUpdate
): void => {

    currentSeoUpdate = update;

    /*
     * Use a snapshot to avoid listener collection
     * mutation during iteration.
     */
    [...seoUpdateListeners].forEach((listener) => {
        listener(update);
    });
};

/*
|--------------------------------------------------------------------------
| SEO HEAD COMPONENT
|--------------------------------------------------------------------------
|
| Responsibilities:
|
| 1. Detect current route.
| 2. Resolve centralized metadata.
| 3. Support legacy PageMeta properties.
| 4. Validate canonical URL.
| 5. Determine indexing restrictions.
| 6. Publish SEO information to SEOManager.
|
| This component does NOT:
|
| - Modify document.title.
| - Create meta tags.
| - Create canonical elements.
| - Create JSON-LD scripts.
| - Directly manipulate document.head.
|
*/

export const SeoHead = ({
    title,

    description,

    canonicalPath,

    type = "website",

    schemaData,

    noindex = false,

    ogImage,

    ogImageAlt,

    author,

    publishedTime,

    modifiedTime,
}: SeoProps) => {

    const location = useLocation();

    /*
    |--------------------------------------------------------------------------
    | PUBLISH PAGE SEO DATA
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        /*
        |--------------------------------------------------------------------------
        | 1. NORMALIZE CURRENT ROUTE
        |--------------------------------------------------------------------------
        */

        const pathname = normalizeSeoPath(
            location.pathname
        );

        /*
        |--------------------------------------------------------------------------
        | 2. RESOLVE ROUTE METADATA
        |--------------------------------------------------------------------------
        */

        const routeMetadata = resolvePageMetadata(
            pathname,
            import.meta.env.PROD
        );

        /*
        |--------------------------------------------------------------------------
        | 3. DETERMINE INDEXING RESTRICTION
        |--------------------------------------------------------------------------
        |
        | Priority:
        |
        | 1. Explicit noindex prop.
        | 2. Private route.
        | 3. Unknown/not-found route.
        | 4. Route metadata indexability.
        |
        | Page-level props cannot make a private route indexable.
        |
        */

        const routeRestricted = isRouteRestricted(
            routeMetadata
        );

        const shouldNoindex =
            noindex || routeRestricted;

        /*
        |--------------------------------------------------------------------------
        | 4. RESOLVE PAGE TITLE
        |--------------------------------------------------------------------------
        |
        | Priority:
        |
        | 1. Page-level title.
        | 2. Route-level title.
        | 3. Global default title.
        |
        */

        const resolvedTitle =
            cleanText(title) ||
            cleanText(routeMetadata.title) ||
            DEFAULT_TITLE;

        const finalTitle = formatPageTitle(
            resolvedTitle
        );

        /*
        |--------------------------------------------------------------------------
        | 5. RESOLVE PAGE DESCRIPTION
        |--------------------------------------------------------------------------
        |
        | Priority:
        |
        | 1. Page-level description.
        | 2. Route-level description.
        | 3. Global default description.
        |
        */

        const finalDescription =
            cleanText(description) ||
            cleanText(routeMetadata.description) ||
            DEFAULT_DESCRIPTION;

        /*
        |--------------------------------------------------------------------------
        | 6. RESOLVE CANONICAL URL
        |--------------------------------------------------------------------------
        |
        | Priority:
        |
        | 1. Explicit canonicalPath.
        | 2. Route metadata canonicalPath.
        |
        | No canonical URL is published for:
        | - Private routes.
        | - Unknown routes.
        | - Explicitly noindexed pages.
        |
        */

        const configuredCanonicalPath =
            cleanText(canonicalPath) ||
            routeMetadata.canonicalPath;

        const canonicalUrl = shouldNoindex
            ? null
            : createCanonicalUrl(
                configuredCanonicalPath
            );

        /*
        |--------------------------------------------------------------------------
        | 7. RESOLVE PAGE TYPE
        |--------------------------------------------------------------------------
        |
        | Preserve explicit article/service type.
        | Use route metadata for article detection
        | when the default website type is supplied.
        |
        */

        const resolvedType =
            type === "website" &&
            routeMetadata.ogType === "article"
                ? "article"
                : type;

        /*
        |--------------------------------------------------------------------------
        | 8. RESOLVE SOCIAL IMAGE
        |--------------------------------------------------------------------------
        */

        const safeOgImage = normalizeImageUrl(
            ogImage
        );

        const safeOgImageAlt =
            cleanText(ogImageAlt) || undefined;

        /*
        |--------------------------------------------------------------------------
        | 9. RESOLVE AUTHOR
        |--------------------------------------------------------------------------
        */

        const safeAuthor =
            cleanText(author) || COMPANY_NAME;

        /*
        |--------------------------------------------------------------------------
        | 10. VALIDATE ARTICLE DATES
        |--------------------------------------------------------------------------
        */

        const safePublishedTime = normalizeArticleDate(
            publishedTime
        );

        const safeModifiedTime = normalizeArticleDate(
            modifiedTime
        );

        /*
        |--------------------------------------------------------------------------
        | 11. PREPARE CENTRAL SEO UPDATE
        |--------------------------------------------------------------------------
        */

        const seoUpdate: SeoPageUpdate = {

            pathname,

            metadata: routeMetadata,

            title: finalTitle,

            description: finalDescription,

            canonicalUrl,

            type: resolvedType,

            noindex: shouldNoindex,

            author: safeAuthor,

            ...(safeOgImage
                ? { ogImage: safeOgImage }
                : {}),

            ...(safeOgImageAlt
                ? { ogImageAlt: safeOgImageAlt }
                : {}),

            ...(safePublishedTime
                ? { publishedTime: safePublishedTime }
                : {}),

            ...(safeModifiedTime
                ? { modifiedTime: safeModifiedTime }
                : {}),

            ...(schemaData
                ? { schemaData }
                : {}),
        };

        /*
        |--------------------------------------------------------------------------
        | 12. PUBLISH UPDATE
        |--------------------------------------------------------------------------
        */

        publishSeoUpdate(seoUpdate);

    }, [
        location.pathname,
        title,
        description,
        canonicalPath,
        type,
        schemaData,
        noindex,
        ogImage,
        ogImageAlt,
        author,
        publishedTime,
        modifiedTime,
    ]);

    /*
    |--------------------------------------------------------------------------
    | NO DIRECT HEAD RENDERING
    |--------------------------------------------------------------------------
    */

    return null;
};

/*
|--------------------------------------------------------------------------
| EXPORT
|--------------------------------------------------------------------------
*/

export default SeoHead;
