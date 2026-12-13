
import {
    useEffect,
    useMemo,
    useState,
} from "react";

import { useLocation } from "react-router-dom";

import {
    SEO_CONFIG,
    SEO_SITE_NAME,
    SEO_SITE_ORIGIN,
    SEO_SITE_LANGUAGE,
    SEO_SITE_LOCALE,
    normalizeSeoPath,
    resolveCanonicalUrl,
    getRobotsDirective,
} from "@/config/seo.config";

import {
    resolvePageMetadata,
} from "@/data/seo/page-metadata";

import {
    getLatestSeoUpdate,
    subscribeToSeoUpdates,
    type SeoPageUpdate,
} from "@/components/common/SeoHead";

import StructuredData from "@/components/seo/StructuredData";

/*
|--------------------------------------------------------------------------
| CENTRAL CONFIGURATION
|--------------------------------------------------------------------------
*/

const COMPANY_NAME =
    SEO_SITE_NAME ||
    "ADYANTA Technologies";

const SITE_ORIGIN =
    SEO_SITE_ORIGIN.replace(/\/+$/, "");

const DEFAULT_TITLE =
    SEO_CONFIG.defaults.title ||
    COMPANY_NAME;

const DEFAULT_DESCRIPTION =
    SEO_CONFIG.defaults.description || "";

const DEFAULT_OG_TYPE =
    SEO_CONFIG.openGraph.type || "website";

const DEFAULT_OG_LOCALE =
    SEO_CONFIG.openGraph.locale ||
    SEO_SITE_LOCALE ||
    "en_IN";

const DEFAULT_TWITTER_CARD =
    SEO_CONFIG.twitter.card ||
    "summary_large_image";

/*
|--------------------------------------------------------------------------
| DEFAULT SOCIAL IMAGE
|--------------------------------------------------------------------------
|
| Existing project image.
|
| Recommended future improvement:
| Use a dedicated 1200x630 JPG or PNG social preview image.
|
*/

const DEFAULT_OG_IMAGE = new URL(
    "/assets/images/logo-dark.svg",
    `${SITE_ORIGIN}/`
).href;

/*
|--------------------------------------------------------------------------
| TYPES
|--------------------------------------------------------------------------
*/

type SeoMetadata = SeoPageUpdate["metadata"];

type MetaAttribute =
    | "name"
    | "property";

/*
|--------------------------------------------------------------------------
| TEXT UTILITIES
|--------------------------------------------------------------------------
*/

const cleanText = (
    value?: string | null
): string => {

    if (
        !value ||
        typeof value !== "string"
    ) {
        return "";
    }

    return value
        .replace(/\s+/g, " ")
        .trim();
};

/*
|--------------------------------------------------------------------------
| PAGE TITLE FORMATTING
|--------------------------------------------------------------------------
*/

const formatTitle = (
    title: string
): string => {

    const pageTitle = cleanText(title);

    if (!pageTitle) {
        return DEFAULT_TITLE;
    }

    if (
        pageTitle
            .toLowerCase()
            .includes(COMPANY_NAME.toLowerCase())
    ) {
        return pageTitle;
    }

    return `${pageTitle} | ${COMPANY_NAME}`;
};

/*
|--------------------------------------------------------------------------
| URL VALIDATION
|--------------------------------------------------------------------------
|
| Social images can use external HTTP/HTTPS URLs.
| Canonical URLs must use the configured website domain.
|
*/

/**
 * Validate an HTTP/HTTPS image URL.
 */
const getSafeImageUrl = (
    value?: string | null
): string | null => {

    const normalizedValue = cleanText(value);

    if (!normalizedValue) {
        return null;
    }

    try {

        const url = new URL(
            normalizedValue,
            `${SITE_ORIGIN}/`
        );

        if (
            url.protocol !== "https:" &&
            url.protocol !== "http:"
        ) {
            return null;
        }

        if (url.username || url.password) {
            return null;
        }

        return url.href;

    } catch {

        return null;

    }
};

/**
 * Validate canonical URL.
 *
 * External domains are never accepted.
 */
const getSafeCanonicalUrl = (
    value?: string | null
): string | null => {

    const normalizedValue = cleanText(value);

    if (!normalizedValue) {
        return null;
    }

    try {

        const url = new URL(
            normalizedValue,
            `${SITE_ORIGIN}/`
        );

        const configuredOrigin = new URL(
            SITE_ORIGIN
        ).origin;

        if (url.origin !== configuredOrigin) {
            return null;
        }

        if (url.username || url.password) {
            return null;
        }

        /*
        |--------------------------------------------------------------------------
        | REMOVE QUERY PARAMETERS AND HASH
        |--------------------------------------------------------------------------
        */

        url.search = "";
        url.hash = "";

        const normalizedPath = normalizeSeoPath(
            url.pathname
        );

        return resolveCanonicalUrl(
            normalizedPath
        );

    } catch {

        return null;

    }
};

/*
|--------------------------------------------------------------------------
| DATE VALIDATION
|--------------------------------------------------------------------------
*/

const isValidDate = (
    value?: string
): boolean => {

    if (!value) {
        return false;
    }

    return !Number.isNaN(
        Date.parse(value)
    );
};

/*
|--------------------------------------------------------------------------
| DUPLICATE META TAG REMOVAL
|--------------------------------------------------------------------------
*/

const removeDuplicateMetaTags = (
    attribute: MetaAttribute,
    key: string
): void => {

    const elements = Array.from(
        document.head.querySelectorAll<HTMLMetaElement>(
            `meta[${attribute}="${key}"]`
        )
    );

    elements.slice(1).forEach((element) => {
        element.remove();
    });
};

/*
|--------------------------------------------------------------------------
| CREATE OR UPDATE META TAG
|--------------------------------------------------------------------------
*/

const setMetaTag = (
    attribute: MetaAttribute,
    key: string,
    content?: string | null
): void => {

    const value = cleanText(content);

    const selector =
        `meta[${attribute}="${key}"]`;

    const elements = Array.from(
        document.head.querySelectorAll<HTMLMetaElement>(
            selector
        )
    );

    /*
    |--------------------------------------------------------------------------
    | REMOVE META TAG WHEN VALUE IS EMPTY
    |--------------------------------------------------------------------------
    */

    if (!value) {

        elements.forEach((element) => {
            element.remove();
        });

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | REUSE EXISTING META TAG
    |--------------------------------------------------------------------------
    */

    let element = elements[0];

    /*
    |--------------------------------------------------------------------------
    | CREATE META TAG WHEN REQUIRED
    |--------------------------------------------------------------------------
    */

    if (!element) {

        element = document.createElement("meta");

        element.setAttribute(
            attribute,
            key
        );

        document.head.appendChild(element);

    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE META CONTENT
    |--------------------------------------------------------------------------
    */

    element.setAttribute(
        "content",
        value
    );

    /*
    |--------------------------------------------------------------------------
    | REMOVE DUPLICATES
    |--------------------------------------------------------------------------
    */

    removeDuplicateMetaTags(
        attribute,
        key
    );
};

/*
|--------------------------------------------------------------------------
| CANONICAL URL MANAGEMENT
|--------------------------------------------------------------------------
*/

const setCanonicalUrl = (
    canonicalUrl: string | null
): void => {

    const links = Array.from(
        document.head.querySelectorAll<HTMLLinkElement>(
            'link[rel="canonical"]'
        )
    );

    /*
    |--------------------------------------------------------------------------
    | REMOVE CANONICAL WHEN NOT AVAILABLE
    |--------------------------------------------------------------------------
    */

    if (!canonicalUrl) {

        links.forEach((link) => {
            link.remove();
        });

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | REUSE OR CREATE CANONICAL LINK
    |--------------------------------------------------------------------------
    */

    let canonicalLink = links[0];

    if (!canonicalLink) {

        canonicalLink = document.createElement("link");

        canonicalLink.setAttribute(
            "rel",
            "canonical"
        );

        document.head.appendChild(
            canonicalLink
        );

    }

    canonicalLink.setAttribute(
        "href",
        canonicalUrl
    );

    /*
    |--------------------------------------------------------------------------
    | REMOVE DUPLICATE CANONICAL LINKS
    |--------------------------------------------------------------------------
    */

    links.slice(1).forEach((link) => {
        link.remove();
    });
};

/*
|--------------------------------------------------------------------------
| HTML LANGUAGE MANAGEMENT
|--------------------------------------------------------------------------
*/

const setHtmlLanguage = (): void => {

    document.documentElement.setAttribute(
        "lang",
        SEO_SITE_LANGUAGE || "en"
    );

    document.documentElement.setAttribute(
        "data-seo-locale",
        SEO_SITE_LOCALE || "en_IN"
    );
};

/*
|--------------------------------------------------------------------------
| ROUTE INDEXING VALIDATION
|--------------------------------------------------------------------------
*/

const isRestrictedRoute = (
    metadata: SeoMetadata
): boolean => {

    return (
        metadata.indexable === false ||
        metadata.routeKind === "private" ||
        metadata.routeKind === "not-found"
    );
};

/*
|--------------------------------------------------------------------------
| ROBOTS MANAGEMENT
|--------------------------------------------------------------------------
*/

const getPageRobots = (
    update: SeoPageUpdate
): string => {

    const metadata = update.metadata;

    /*
    |--------------------------------------------------------------------------
    | EXPLICIT NOINDEX OR RESTRICTED ROUTE
    |--------------------------------------------------------------------------
    */

    if (
        update.noindex ||
        isRestrictedRoute(metadata)
    ) {

        return "noindex,nofollow";

    }

    /*
    |--------------------------------------------------------------------------
    | NON-PRODUCTION ENVIRONMENT
    |--------------------------------------------------------------------------
    */

    if (!import.meta.env.PROD) {

        return getRobotsDirective(false);

    }

    /*
    |--------------------------------------------------------------------------
    | PRODUCTION ENVIRONMENT
    |--------------------------------------------------------------------------
    */

    return (
        cleanText(metadata.robots) ||
        getRobotsDirective(true)
    );
};

/*
|--------------------------------------------------------------------------
| ROBOTS AND GOOGLEBOT
|--------------------------------------------------------------------------
*/

const updateRobotsTags = (
    update: SeoPageUpdate
): void => {

    const robots = getPageRobots(update);

    setMetaTag(
        "name",
        "robots",
        robots
    );

    setMetaTag(
        "name",
        "googlebot",
        robots
    );
};

/*
|--------------------------------------------------------------------------
| OPEN GRAPH METADATA
|--------------------------------------------------------------------------
*/

const updateOpenGraph = (
    update: SeoPageUpdate,
    canonicalUrl: string | null,
    imageUrl: string
): void => {

    /*
    |--------------------------------------------------------------------------
    | OPEN GRAPH TYPE
    |--------------------------------------------------------------------------
    */

    const pageType =
        update.type === "article"
            ? "article"
            : DEFAULT_OG_TYPE;

    /*
    |--------------------------------------------------------------------------
    | SOCIAL IMAGE ALT
    |--------------------------------------------------------------------------
    */

    const imageAlt =
        cleanText(update.ogImageAlt) ||
        `${COMPANY_NAME} - Official Website`;

    /*
    |--------------------------------------------------------------------------
    | BASIC OPEN GRAPH TAGS
    |--------------------------------------------------------------------------
    */

    setMetaTag(
        "property",
        "og:type",
        pageType
    );

    setMetaTag(
        "property",
        "og:title",
        update.title
    );

    setMetaTag(
        "property",
        "og:description",
        update.description
    );

    setMetaTag(
        "property",
        "og:site_name",
        COMPANY_NAME
    );

    setMetaTag(
        "property",
        "og:locale",
        DEFAULT_OG_LOCALE
    );

    setMetaTag(
        "property",
        "og:url",
        canonicalUrl
    );

    /*
    |--------------------------------------------------------------------------
    | OPEN GRAPH IMAGE
    |--------------------------------------------------------------------------
    */

    setMetaTag(
        "property",
        "og:image",
        imageUrl
    );

    setMetaTag(
        "property",
        "og:image:alt",
        imageAlt
    );

    /*
    |--------------------------------------------------------------------------
    | ARTICLE METADATA
    |--------------------------------------------------------------------------
    |
    | Clear article-specific metadata on non-article pages
    | to prevent stale tags after route navigation.
    |
    */

    const isArticle =
        update.type === "article";

    setMetaTag(
        "property",
        "article:published_time",
        isArticle && isValidDate(update.publishedTime)
            ? update.publishedTime
            : null
    );

    setMetaTag(
        "property",
        "article:modified_time",
        isArticle && isValidDate(update.modifiedTime)
            ? update.modifiedTime
            : null
    );

    setMetaTag(
        "property",
        "article:author",
        isArticle
            ? update.author
            : null
    );
};

/*
|--------------------------------------------------------------------------
| TWITTER / X METADATA
|--------------------------------------------------------------------------
*/

const updateTwitterMetadata = (
    update: SeoPageUpdate,
    imageUrl: string
): void => {

    const imageAlt =
        cleanText(update.ogImageAlt) ||
        `${COMPANY_NAME} - Official Website`;

    setMetaTag(
        "name",
        "twitter:card",
        DEFAULT_TWITTER_CARD
    );

    setMetaTag(
        "name",
        "twitter:title",
        update.title
    );

    setMetaTag(
        "name",
        "twitter:description",
        update.description
    );

    setMetaTag(
        "name",
        "twitter:image",
        imageUrl
    );

    setMetaTag(
        "name",
        "twitter:image:alt",
        imageAlt
    );
};

/*
|--------------------------------------------------------------------------
| BASIC PAGE METADATA
|--------------------------------------------------------------------------
*/

const updateBasicMetadata = (
    update: SeoPageUpdate
): void => {

    /*
    |--------------------------------------------------------------------------
    | DOCUMENT TITLE
    |--------------------------------------------------------------------------
    */

    document.title = update.title;

    /*
    |--------------------------------------------------------------------------
    | META DESCRIPTION
    |--------------------------------------------------------------------------
    */

    setMetaTag(
        "name",
        "description",
        update.description
    );

    /*
    |--------------------------------------------------------------------------
    | AUTHOR
    |--------------------------------------------------------------------------
    */

    setMetaTag(
        "name",
        "author",
        update.author || COMPANY_NAME
    );
};

/*
|--------------------------------------------------------------------------
| CLEANUP LEGACY SEO TAGS
|--------------------------------------------------------------------------
|
| Avoid duplicate metadata left by older implementations.
|
| The viewport, theme-color, application-name and other
| unrelated application tags are preserved.
|
*/

const cleanupManagedSeoTags = (): void => {

    const managedNames = [

        "description",

        "author",

        "robots",

        "googlebot",

        "twitter:card",

        "twitter:title",

        "twitter:description",

        "twitter:image",

        "twitter:image:alt",

    ];

    const managedProperties = [

        "og:type",

        "og:title",

        "og:description",

        "og:site_name",

        "og:locale",

        "og:url",

        "og:image",

        "og:image:alt",

        "article:published_time",

        "article:modified_time",

        "article:author",

    ];

    /*
    |--------------------------------------------------------------------------
    | REMOVE DUPLICATE NAME TAGS
    |--------------------------------------------------------------------------
    */

    managedNames.forEach((name) => {

        removeDuplicateMetaTags(
            "name",
            name
        );

    });

    /*
    |--------------------------------------------------------------------------
    | REMOVE DUPLICATE PROPERTY TAGS
    |--------------------------------------------------------------------------
    */

    managedProperties.forEach((property) => {

        removeDuplicateMetaTags(
            "property",
            property
        );

    });

    /*
    |--------------------------------------------------------------------------
    | REMOVE META KEYWORDS
    |--------------------------------------------------------------------------
    |
    | Central keyword dictionary does not use the meta keywords tag.
    |
    */

    document.head
        .querySelectorAll('meta[name="keywords"]')
        .forEach((element) => {
            element.remove();
        });

};

/*
|--------------------------------------------------------------------------
| APPLY CENTRALIZED SEO UPDATE
|--------------------------------------------------------------------------
|
| This is the single function responsible for updating
| the browser's managed SEO metadata.
|
*/

const applySeoUpdate = (
    update: SeoPageUpdate
): void => {

    /*
    |--------------------------------------------------------------------------
    | 1. ROUTE METADATA
    |--------------------------------------------------------------------------
    */

    const metadata = update.metadata;

    /*
    |--------------------------------------------------------------------------
    | 2. HTML LANGUAGE
    |--------------------------------------------------------------------------
    */

    setHtmlLanguage();

    /*
    |--------------------------------------------------------------------------
    | 3. BASIC METADATA
    |--------------------------------------------------------------------------
    */

    updateBasicMetadata(update);

    /*
    |--------------------------------------------------------------------------
    | 4. CANONICAL URL
    |--------------------------------------------------------------------------
    |
    | Restricted routes never receive a canonical URL.
    |
    */

    const canonicalUrl =
        update.noindex ||
        isRestrictedRoute(metadata)
            ? null
            : getSafeCanonicalUrl(
                update.canonicalUrl
            );

    setCanonicalUrl(canonicalUrl);

    /*
    |--------------------------------------------------------------------------
    | 5. ROBOTS
    |--------------------------------------------------------------------------
    */

    updateRobotsTags(update);

    /*
    |--------------------------------------------------------------------------
    | 6. SOCIAL IMAGE
    |--------------------------------------------------------------------------
    */

    const imageUrl =
        getSafeImageUrl(update.ogImage) ||
        getSafeImageUrl(DEFAULT_OG_IMAGE) ||
        DEFAULT_OG_IMAGE;

    /*
    |--------------------------------------------------------------------------
    | 7. OPEN GRAPH
    |--------------------------------------------------------------------------
    */

    updateOpenGraph(
        update,
        canonicalUrl,
        imageUrl
    );

    /*
    |--------------------------------------------------------------------------
    | 8. TWITTER / X
    |--------------------------------------------------------------------------
    */

    updateTwitterMetadata(
        update,
        imageUrl
    );

};

/*
|--------------------------------------------------------------------------
| FALLBACK ROUTE METADATA
|--------------------------------------------------------------------------
|
| Used when a route does not publish an update through SeoHead.
|
*/

const createFallbackUpdate = (
    pathname: string
): SeoPageUpdate => {

    /*
    |--------------------------------------------------------------------------
    | 1. NORMALIZE ROUTE
    |--------------------------------------------------------------------------
    */

    const normalizedPath = normalizeSeoPath(
        pathname
    );

    /*
    |--------------------------------------------------------------------------
    | 2. RESOLVE ROUTE METADATA
    |--------------------------------------------------------------------------
    */

    const metadata = resolvePageMetadata(
        normalizedPath,
        import.meta.env.PROD
    );

    /*
    |--------------------------------------------------------------------------
    | 3. CHECK INDEXING RESTRICTIONS
    |--------------------------------------------------------------------------
    */

    const noindex = isRestrictedRoute(
        metadata
    );

    /*
    |--------------------------------------------------------------------------
    | 4. RESOLVE CANONICAL PATH
    |--------------------------------------------------------------------------
    */

    const canonicalPath = noindex
        ? null
        : metadata.canonicalPath
            ? normalizeSeoPath(metadata.canonicalPath)
            : null;

    const canonicalUrl = canonicalPath
        ? resolveCanonicalUrl(canonicalPath)
        : null;

    /*
    |--------------------------------------------------------------------------
    | 5. RESOLVE TITLE
    |--------------------------------------------------------------------------
    */

    const pageTitle =
        cleanText(metadata.title) ||
        DEFAULT_TITLE;

    const title = formatTitle(pageTitle);

    /*
    |--------------------------------------------------------------------------
    | 6. RESOLVE DESCRIPTION
    |--------------------------------------------------------------------------
    */

    const description =
        cleanText(metadata.description) ||
        DEFAULT_DESCRIPTION;

    /*
    |--------------------------------------------------------------------------
    | 7. RESOLVE PAGE TYPE
    |--------------------------------------------------------------------------
    */

    let type: SeoPageUpdate["type"] = "website";

    if (
        /^\/insights\/[^/]+$/.test(normalizedPath)
    ) {

        type = "article";

    } else if (
        /^\/services\/[^/]+$/.test(normalizedPath)
    ) {

        type = "service";

    }

    /*
    |--------------------------------------------------------------------------
    | 8. RETURN FALLBACK UPDATE
    |--------------------------------------------------------------------------
    */

    return {

        pathname: normalizedPath,

        metadata,

        title,

        description,

        canonicalUrl,

        type,

        noindex,

        author: COMPANY_NAME,

    };
};

/*
|--------------------------------------------------------------------------
| MAIN SEO MANAGER
|--------------------------------------------------------------------------
|
| Mount exactly once inside App.tsx and inside BrowserRouter.
|
*/

export default function SEOManager() {

    const location = useLocation();

    /*
    |--------------------------------------------------------------------------
    | CURRENT ROUTE
    |--------------------------------------------------------------------------
    */

    const pathname = normalizeSeoPath(
        location.pathname
    );

    /*
    |--------------------------------------------------------------------------
    | FALLBACK SEO UPDATE
    |--------------------------------------------------------------------------
    */

    const fallbackUpdate = useMemo(
        () => createFallbackUpdate(pathname),
        [pathname]
    );

    /*
    |--------------------------------------------------------------------------
    | SEO UPDATE STATE
    |--------------------------------------------------------------------------
    */

    const [seoUpdate, setSeoUpdate] =
        useState<SeoPageUpdate | null>(() => {

            const latestUpdate =
                getLatestSeoUpdate();

            return (
                latestUpdate?.pathname === pathname
                    ? latestUpdate
                    : null
            );

        });

    /*
    |--------------------------------------------------------------------------
    | ACTIVE SEO UPDATE
    |--------------------------------------------------------------------------
    |
    | When the existing update belongs to another route,
    | use the current route's fallback metadata immediately.
    |
    */

    const activeUpdate =
        seoUpdate?.pathname === pathname
            ? seoUpdate
            : fallbackUpdate;

    /*
    |--------------------------------------------------------------------------
    | ROUTE SUBSCRIPTION
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        /*
        |--------------------------------------------------------------------------
        | CHECK LATEST PUBLISHED UPDATE
        |--------------------------------------------------------------------------
        */

        const latestUpdate =
            getLatestSeoUpdate();

        if (
            latestUpdate &&
            latestUpdate.pathname === pathname
        ) {

            setSeoUpdate(latestUpdate);

        } else {

            setSeoUpdate(fallbackUpdate);

        }

        /*
        |--------------------------------------------------------------------------
        | SUBSCRIBE TO SEO UPDATES
        |--------------------------------------------------------------------------
        */

        const unsubscribe = subscribeToSeoUpdates(
            (update) => {

                if (update.pathname === pathname) {

                    setSeoUpdate(update);

                }

            }
        );

        /*
        |--------------------------------------------------------------------------
        | CLEANUP SUBSCRIPTION
        |--------------------------------------------------------------------------
        */

        return () => {
            unsubscribe();
        };

    }, [
        pathname,
        fallbackUpdate,
    ]);

    /*
    |--------------------------------------------------------------------------
    | INITIAL SEO TAG CLEANUP
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        cleanupManagedSeoTags();

    }, []);

    /*
    |--------------------------------------------------------------------------
    | APPLY SEO METADATA
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (activeUpdate.pathname !== pathname) {
            return;
        }

        applySeoUpdate(activeUpdate);

    }, [
        activeUpdate,
        pathname,
    ]);

    /*
    |--------------------------------------------------------------------------
    | STRUCTURED DATA VISIBILITY
    |--------------------------------------------------------------------------
    |
    | Private, unknown and explicitly noindexed routes
    | should not publish public website structured data.
    |
    */

    const shouldRenderStructuredData =
        !activeUpdate.noindex &&
        !isRestrictedRoute(activeUpdate.metadata);

    /*
    |--------------------------------------------------------------------------
    | RENDER
    |--------------------------------------------------------------------------
    */

    return (
        <>
            {shouldRenderStructuredData && (
                <StructuredData />
            )}
        </>
    );
}
