import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import {
    SEO_SITE_ORIGIN,
    SEO_SITE_NAME,
    SEO_SITE_LANGUAGE,
    SEO_SITE_LOCALE,
    normalizeSeoPath,
    resolveCanonicalUrl,
} from "@/config/seo.config";

import { COMPANY_PROFILE } from "@/data/seo/company-profile";

import { resolvePageMetadata } from "@/data/seo/page-metadata";

import {
    getLatestSeoUpdate,
    subscribeToSeoUpdates,
    type SeoPageUpdate,
} from "@/components/common/SeoHead";

/*
|--------------------------------------------------------------------------
| ADYANTA TECHNOLOGIES
|--------------------------------------------------------------------------
|
| Centralized SEO + AEO + GEO Structured Data Engine
|
| Responsibilities:
|
| 1. Organization schema.
| 2. Website schema.
| 3. WebPage schema.
| 4. BreadcrumbList schema.
| 5. Service schema.
| 6. Article / BlogPosting schema.
| 7. Custom page-level schema support.
|
| All company identity information comes from:
|
| src/config/seo.config.ts
| src/data/seo/company-profile.ts
| src/data/seo/page-metadata.ts
|
| Page metadata comes from SeoHead.
|
| This component generates one JSON-LD graph.
|
*/

/*
|--------------------------------------------------------------------------
| CENTRAL SCHEMA IDENTIFIERS
|--------------------------------------------------------------------------
*/

const ORGANIZATION_ID =
    `${SEO_SITE_ORIGIN}/#organization`;

const WEBSITE_ID =
    `${SEO_SITE_ORIGIN}/#website`;

/*
|--------------------------------------------------------------------------
| CENTRAL COMPANY IDENTITY
|--------------------------------------------------------------------------
*/

const COMPANY_IDENTITY = COMPANY_PROFILE.identity;

const COMPANY_NAME =
    COMPANY_IDENTITY.brandName || SEO_SITE_NAME;

const COMPANY_LEGAL_NAME =
    COMPANY_IDENTITY.legalName || COMPANY_NAME;

const COMPANY_DESCRIPTION =
    COMPANY_IDENTITY.description || "";

const COMPANY_SLOGAN =
    COMPANY_IDENTITY.slogan || "";

const COMPANY_WEBSITE =
    `${SEO_SITE_ORIGIN}/`;

const SCHEMA_LANGUAGE =
    SEO_SITE_LOCALE.replace("_", "-") ||
    SEO_SITE_LANGUAGE;

/*
|--------------------------------------------------------------------------
| JSON-LD TYPES
|--------------------------------------------------------------------------
*/

type JsonLdNode = Record<string, unknown>;

type BreadcrumbEntry = {
    name: string;
    url: string;
};

/*
|--------------------------------------------------------------------------
| CENTRAL SCHEMA POLICY
|--------------------------------------------------------------------------
|
| Read enabled/disabled schema policies from company-profile.ts.
|
| Supports both:
|
| organization: true
|
| and:
|
| organization: {
|     enabled: true
| }
|
*/

const isRecord = (
    value: unknown
): value is JsonLdNode => {
    return (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
    );
};

const isSchemaEnabled = (
    schemaName: string
): boolean => {

    const profile = COMPANY_PROFILE as unknown as {
        schemaPolicy?: Record<string, unknown>;
    };

    const policy = profile.schemaPolicy?.[schemaName];

    if (typeof policy === "boolean") {
        return policy;
    }

    if (isRecord(policy)) {
        return policy.enabled !== false;
    }

    return true;
};

/*
|--------------------------------------------------------------------------
| SCHEMA POLICY FLAGS
|--------------------------------------------------------------------------
*/

const ORGANIZATION_SCHEMA_ENABLED =
    isSchemaEnabled("organization");

const WEBSITE_SCHEMA_ENABLED =
    isSchemaEnabled("website");

/*
|--------------------------------------------------------------------------
| TEXT UTILITIES
|--------------------------------------------------------------------------
*/

const cleanText = (
    value: unknown
): string => {

    if (typeof value !== "string") {
        return "";
    }

    return value
        .replace(/\s+/g, " ")
        .trim();
};

/*
|--------------------------------------------------------------------------
| TITLE UTILITIES
|--------------------------------------------------------------------------
*/

const escapeRegExp = (
    value: string
): string => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const removeCompanySuffix = (
    title: string
): string => {

    const normalizedTitle = cleanText(title);

    if (!normalizedTitle) {
        return "";
    }

    const suffixPattern = new RegExp(
        `\\s*[|–—-]\\s*${escapeRegExp(COMPANY_NAME)}$`,
        "i"
    );

    return normalizedTitle
        .replace(suffixPattern, "")
        .trim();
};

/*
|--------------------------------------------------------------------------
| URL VALIDATION
|--------------------------------------------------------------------------
*/

const getValidUrl = (
    value?: string | null
): string | undefined => {

    if (!value || typeof value !== "string") {
        return undefined;
    }

    try {

        const url = new URL(
            value.trim(),
            `${SEO_SITE_ORIGIN}/`
        );

        if (
            url.protocol !== "https:" &&
            url.protocol !== "http:"
        ) {
            return undefined;
        }

        return url.href;

    } catch {

        return undefined;
    }
};

/*
|--------------------------------------------------------------------------
| IMAGE URL VALIDATION
|--------------------------------------------------------------------------
*/

const getValidImageUrl = (
    value?: string | null
): string | undefined => {

    return getValidUrl(value);
};

/*
|--------------------------------------------------------------------------
| PATH UTILITIES
|--------------------------------------------------------------------------
*/

const normalizePath = (
    pathname: string
): string => {

    return normalizeSeoPath(pathname);
};

/*
|--------------------------------------------------------------------------
| HUMAN-READABLE BREADCRUMB LABEL
|--------------------------------------------------------------------------
*/

const ACRONYMS: Record<string, string> = {

    ai: "AI",

    api: "API",

    apis: "APIs",

    erp: "ERP",

    crm: "CRM",

    hrms: "HRMS",

    saas: "SaaS",

    seo: "SEO",

    ui: "UI",

    ux: "UX",

    php: "PHP",

    it: "IT",

    aws: "AWS",

    b2b: "B2B",

    b2c: "B2C",

    cms: "CMS",
};

const formatSegment = (
    segment: string
): string => {

    try {

        return decodeURIComponent(segment)
            .split("-")
            .filter(Boolean)
            .map((word) => {

                const lower = word.toLowerCase();

                if (ACRONYMS[lower]) {
                    return ACRONYMS[lower];
                }

                return (
                    lower.charAt(0).toUpperCase() +
                    lower.slice(1)
                );
            })
            .join(" ");

    } catch {

        return segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (character) =>
                character.toUpperCase()
            );
    }
};

/*
|--------------------------------------------------------------------------
| COLLECTION PAGE DETECTION
|--------------------------------------------------------------------------
*/

const COLLECTION_PATHS = new Set([

    "/services",

    "/solutions",

    "/industries",

    "/portfolio",

    "/insights",

    "/locations",

    "/gallery",

    "/technology-hub",

]);

/*
|--------------------------------------------------------------------------
| PAGE TYPE DETECTION
|--------------------------------------------------------------------------
*/

const getPageType = (
    pathname: string
): string => {

    if (pathname === "/about") {
        return "AboutPage";
    }

    if (pathname === "/contact") {
        return "ContactPage";
    }

    if (pathname === "/faq") {
        return "FAQPage";
    }

    if (COLLECTION_PATHS.has(pathname)) {
        return "CollectionPage";
    }

    return "WebPage";
};

/*
|--------------------------------------------------------------------------
| SERVICE DETAIL PAGE DETECTION
|--------------------------------------------------------------------------
*/

const isServiceDetail = (
    pathname: string
): boolean => {

    return /^\/services\/[^/]+$/.test(pathname);
};

/*
|--------------------------------------------------------------------------
| BREADCRUMB GENERATOR
|--------------------------------------------------------------------------
*/

const getBreadcrumbs = (
    pathname: string,
    pageTitle: string,
    canonicalUrl: string
): BreadcrumbEntry[] => {

    const breadcrumbs: BreadcrumbEntry[] = [

        {
            name: "Home",
            url: `${SEO_SITE_ORIGIN}/`,
        },

    ];

    if (pathname === "/") {
        return breadcrumbs;
    }

    const segments = pathname
        .split("/")
        .filter(Boolean);

    /*
    |--------------------------------------------------------------------------
    | PARENT BREADCRUMBS
    |--------------------------------------------------------------------------
    */

    segments.slice(0, -1).forEach((segment, index) => {

        const parentPath =
            `/${segments.slice(0, index + 1).join("/")}`;

        breadcrumbs.push({

            name: formatSegment(segment),

            url: resolveCanonicalUrl(parentPath),

        });

    });

    /*
    |--------------------------------------------------------------------------
    | CURRENT PAGE
    |--------------------------------------------------------------------------
    */

    breadcrumbs.push({

        name:
            removeCompanySuffix(pageTitle) ||
            formatSegment(segments[segments.length - 1]),

        url: canonicalUrl,

    });

    return breadcrumbs;
};

/*
|--------------------------------------------------------------------------
| COMPANY EXPERTISE
|--------------------------------------------------------------------------
|
| Expertise categories are sourced from company-profile.ts.
|
| Unverified contact, address, service-area and social details
| are intentionally excluded from Organization schema.
|
*/

const getCompanyExpertise = (): string[] => {

    const expertise = COMPANY_PROFILE.expertise;

    if (
        !expertise ||
        !Array.isArray(expertise.categories)
    ) {
        return [];
    }

    return expertise.categories
        .map((item) => cleanText(item))
        .filter(Boolean);
};

/*
|--------------------------------------------------------------------------
| ORGANIZATION SCHEMA
|--------------------------------------------------------------------------
*/

const createOrganizationSchema = (): JsonLdNode | null => {

    if (!ORGANIZATION_SCHEMA_ENABLED) {
        return null;
    }

    const alternateNames = Array.isArray(
        COMPANY_IDENTITY.alternateName
    )
        ? COMPANY_IDENTITY.alternateName
            .map((item) => cleanText(item))
            .filter(Boolean)
        : [];

    const expertise = getCompanyExpertise();

    return {

        "@type": "Organization",

        "@id": ORGANIZATION_ID,

        name: COMPANY_NAME,

        legalName: COMPANY_LEGAL_NAME,

        url: COMPANY_WEBSITE,

        ...(alternateNames.length > 0
            ? {
                alternateName: alternateNames,
            }
            : {}),

        ...(COMPANY_DESCRIPTION
            ? {
                description: COMPANY_DESCRIPTION,
            }
            : {}),

        ...(COMPANY_SLOGAN
            ? {
                slogan: COMPANY_SLOGAN,
            }
            : {}),

        ...(expertise.length > 0
            ? {
                knowsAbout: expertise,
            }
            : {}),

    };
};

/*
|--------------------------------------------------------------------------
| WEBSITE SCHEMA
|--------------------------------------------------------------------------
*/

const createWebsiteSchema = (): JsonLdNode | null => {

    if (!WEBSITE_SCHEMA_ENABLED) {
        return null;
    }

    return {

        "@type": "WebSite",

        "@id": WEBSITE_ID,

        url: COMPANY_WEBSITE,

        name: COMPANY_NAME,

        ...(COMPANY_DESCRIPTION
            ? {
                description: COMPANY_DESCRIPTION,
            }
            : {}),

        publisher: {

            "@id": ORGANIZATION_ID,

        },

        inLanguage: SCHEMA_LANGUAGE,

    };
};

/*
|--------------------------------------------------------------------------
| CUSTOM SCHEMA EXTRACTION
|--------------------------------------------------------------------------
|
| Supports:
|
| 1. Single schema object.
| 2. Schema object with @graph.
|
| It does not copy the root @context into individual graph nodes.
|
*/

const getCustomSchemaNodes = (
    schemaData?: Record<string, unknown>
): JsonLdNode[] => {

    if (!schemaData || !isRecord(schemaData)) {
        return [];
    }

    const graph = schemaData["@graph"];

    const candidates: unknown[] = Array.isArray(graph)
        ? graph
        : [schemaData];

    return candidates
        .filter(isRecord)
        .map((node) => {

            const normalizedNode = {
                ...node,
            };

            delete normalizedNode["@context"];

            return normalizedNode;

        })
        .filter((node) => {

            return Object.keys(node).length > 0;

        });
};

/*
|--------------------------------------------------------------------------
| SCHEMA TYPE DETECTION
|--------------------------------------------------------------------------
*/

const hasSchemaType = (
    node: JsonLdNode,
    expectedType: string
): boolean => {

    const type = node["@type"];

    if (type === expectedType) {
        return true;
    }

    return (
        Array.isArray(type) &&
        type.includes(expectedType)
    );
};

/*
|--------------------------------------------------------------------------
| RESERVED SCHEMA TYPES
|--------------------------------------------------------------------------
|
| These types are centrally generated.
|
| Custom schema must not create duplicate Organization,
| Website, WebPage, Breadcrumb or LocalBusiness nodes.
|
*/

const isReservedSchemaNode = (
    node: JsonLdNode
): boolean => {

    const reservedTypes = [

        "Organization",

        "WebSite",

        "WebPage",

        "AboutPage",

        "ContactPage",

        "CollectionPage",

        "BreadcrumbList",

        "LocalBusiness",

    ];

    return reservedTypes.some((type) =>
        hasSchemaType(node, type)
    );
};

/*
|--------------------------------------------------------------------------
| ARTICLE SCHEMA VALIDATION
|--------------------------------------------------------------------------
|
| Article schema is generated only when valid article details
| are explicitly supplied through schemaData.
|
| No author or publication date is fabricated.
|
*/

const isValidArticleSchema = (
    node: JsonLdNode
): boolean => {

    const articleTypes = [

        "Article",

        "BlogPosting",

        "NewsArticle",

    ];

    const articleTypeExists = articleTypes.some((type) =>
        hasSchemaType(node, type)
    );

    if (!articleTypeExists) {
        return false;
    }

    const datePublished = cleanText(
        node.datePublished
    );

    const author = node.author;

    const validDate =
        Boolean(datePublished) &&
        !Number.isNaN(Date.parse(datePublished));

    const validAuthor =
        typeof author === "string"
            ? Boolean(cleanText(author))
            : isRecord(author) &&
                Boolean(cleanText(author.name));

    return validDate && validAuthor;
};

/*
|--------------------------------------------------------------------------
| SERVICE SCHEMA
|--------------------------------------------------------------------------
*/

const createServiceSchema = (
    update: SeoPageUpdate,
    customService?: JsonLdNode
): JsonLdNode | null => {

    const isServicePage =
        update.type === "service" ||
        isServiceDetail(update.pathname);

    if (!isServicePage && !customService) {
        return null;
    }

    const canonicalUrl = update.canonicalUrl;

    if (!canonicalUrl) {
        return null;
    }

    const defaultSchema: JsonLdNode = {

        "@type": "Service",

        "@id": `${canonicalUrl}#service`,

        name: removeCompanySuffix(update.title),

        serviceType: removeCompanySuffix(update.title),

        url: canonicalUrl,

        provider: {

            "@id": ORGANIZATION_ID,

        },

        mainEntityOfPage: {

            "@id": `${canonicalUrl}#webpage`,

        },

    };

    if (update.description) {

        defaultSchema.description =
            update.description;

    }

    return {

        ...defaultSchema,

        ...(customService ?? {}),

    };
};

/*
|--------------------------------------------------------------------------
| ARTICLE / BLOGPOSTING SCHEMA
|--------------------------------------------------------------------------
*/

const createArticleSchema = (
    update: SeoPageUpdate,
    customArticle?: JsonLdNode
): JsonLdNode | null => {

    if (!customArticle || !update.canonicalUrl) {
        return null;
    }

    if (!isValidArticleSchema(customArticle)) {
        return null;
    }

    const canonicalUrl = update.canonicalUrl;

    return {

        "@type":
            customArticle["@type"] || "BlogPosting",

        "@id":
            cleanText(customArticle["@id"]) ||
            `${canonicalUrl}#article`,

        headline:
            removeCompanySuffix(update.title),

        url: canonicalUrl,

        mainEntityOfPage: {

            "@id": `${canonicalUrl}#webpage`,

        },

        publisher: {

            "@id": ORGANIZATION_ID,

        },

        inLanguage: SCHEMA_LANGUAGE,

        ...customArticle,

    };
};

/*
|--------------------------------------------------------------------------
| BREADCRUMB SCHEMA
|--------------------------------------------------------------------------
*/

const createBreadcrumbSchema = (
    update: SeoPageUpdate
): JsonLdNode | null => {

    if (
        !update.canonicalUrl ||
        update.pathname === "/"
    ) {
        return null;
    }

    const breadcrumbs = getBreadcrumbs(
        update.pathname,
        update.title,
        update.canonicalUrl
    );

    if (breadcrumbs.length <= 1) {
        return null;
    }

    return {

        "@type": "BreadcrumbList",

        "@id": `${update.canonicalUrl}#breadcrumb`,

        itemListElement: breadcrumbs.map(
            (item, index) => ({

                "@type": "ListItem",

                position: index + 1,

                name: item.name,

                item: item.url,

            })
        ),

    };
};

/*
|--------------------------------------------------------------------------
| WEBPAGE SCHEMA
|--------------------------------------------------------------------------
*/

const createWebPageSchema = (
    update: SeoPageUpdate,
    breadcrumbNode: JsonLdNode | null,
    serviceNode: JsonLdNode | null,
    articleNode: JsonLdNode | null
): JsonLdNode | null => {

    const canonicalUrl = update.canonicalUrl;

    if (!canonicalUrl) {
        return null;
    }

    const pageNode: JsonLdNode = {

        "@type": getPageType(update.pathname),

        "@id": `${canonicalUrl}#webpage`,

        url: canonicalUrl,

        name: update.title,

        isPartOf: {

            "@id": WEBSITE_ID,

        },

        about: {

            "@id": ORGANIZATION_ID,

        },

        publisher: {

            "@id": ORGANIZATION_ID,

        },

        inLanguage: SCHEMA_LANGUAGE,

    };

    if (update.description) {

        pageNode.description =
            update.description;

    }

    if (breadcrumbNode) {

        pageNode.breadcrumb = {

            "@id": breadcrumbNode["@id"],

        };

    }

    if (serviceNode) {

        pageNode.mainEntity = {

            "@id": serviceNode["@id"],

        };

    }

    if (articleNode) {

        pageNode.mainEntity = {

            "@id": articleNode["@id"],

        };

    }

    return pageNode;
};

/*
|--------------------------------------------------------------------------
| SAFE JSON-LD SERIALIZATION
|--------------------------------------------------------------------------
|
| Escapes HTML-sensitive characters.
|
| Prevents JSON-LD content from accidentally terminating
| the script element.
|
*/

const serializeJsonLd = (
    data: JsonLdNode
): string => {

    try {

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

            }
        );

    } catch {

        return "{}";

    }
};

/*
|--------------------------------------------------------------------------
| COMPLETE STRUCTURED DATA GRAPH
|--------------------------------------------------------------------------
*/

const createStructuredData = (
    update: SeoPageUpdate
): JsonLdNode | null => {

    /*
    |--------------------------------------------------------------------------
    | 1. CHECK INDEXABILITY
    |--------------------------------------------------------------------------
    */

    const metadata = update.metadata as
        typeof update.metadata & {
            indexable?: boolean;
        };

    if (
        metadata.indexable === false ||
        !update.canonicalUrl
    ) {
        return null;
    }

    /*
    |--------------------------------------------------------------------------
    | 2. CUSTOM SCHEMA NODES
    |--------------------------------------------------------------------------
    */

    const customNodes = getCustomSchemaNodes(
        update.schemaData
    );

    const customService = customNodes.find(
        (node) => hasSchemaType(node, "Service")
    );

    const customArticle = customNodes.find(
        (node) => isValidArticleSchema(node)
    );

    /*
    |--------------------------------------------------------------------------
    | 3. ORGANIZATION
    |--------------------------------------------------------------------------
    */

    const organization =
        createOrganizationSchema();

    /*
    |--------------------------------------------------------------------------
    | 4. WEBSITE
    |--------------------------------------------------------------------------
    */

    const website =
        createWebsiteSchema();

    /*
    |--------------------------------------------------------------------------
    | 5. BREADCRUMBS
    |--------------------------------------------------------------------------
    */

    const breadcrumbNode =
        createBreadcrumbSchema(update);

    /*
    |--------------------------------------------------------------------------
    | 6. SERVICE
    |--------------------------------------------------------------------------
    */

    const serviceNode =
        createServiceSchema(
            update,
            customService
        );

    /*
    |--------------------------------------------------------------------------
    | 7. ARTICLE
    |--------------------------------------------------------------------------
    */

    const articleNode =
        createArticleSchema(
            update,
            customArticle
        );

    /*
    |--------------------------------------------------------------------------
    | 8. WEBPAGE
    |--------------------------------------------------------------------------
    */

    const pageNode =
        createWebPageSchema(
            update,
            breadcrumbNode,
            serviceNode,
            articleNode
        );

    /*
    |--------------------------------------------------------------------------
    | 9. BUILD SINGLE GRAPH
    |--------------------------------------------------------------------------
    */

    const graph: JsonLdNode[] = [];

    if (organization) {
        graph.push(organization);
    }

    if (website) {
        graph.push(website);
    }

    if (pageNode) {
        graph.push(pageNode);
    }

    if (breadcrumbNode) {
        graph.push(breadcrumbNode);
    }

    if (serviceNode) {
        graph.push(serviceNode);
    }

    if (articleNode) {
        graph.push(articleNode);
    }

    /*
    |--------------------------------------------------------------------------
    | 10. ADD OTHER CUSTOM SCHEMAS
    |--------------------------------------------------------------------------
    |
    | Prevent duplicate centrally generated schema nodes.
    |
    */

    const additionalCustomNodes = customNodes.filter(
        (node) => {

            if (isReservedSchemaNode(node)) {
                return false;
            }

            if (hasSchemaType(node, "Service")) {
                return false;
            }

            if (
                hasSchemaType(node, "Article") ||
                hasSchemaType(node, "BlogPosting") ||
                hasSchemaType(node, "NewsArticle")
            ) {
                return false;
            }

            return true;

        }
    );

    graph.push(...additionalCustomNodes);

    /*
    |--------------------------------------------------------------------------
    | 11. RETURN COMPLETE GRAPH
    |--------------------------------------------------------------------------
    */

    if (graph.length === 0) {
        return null;
    }

    return {

        "@context": "https://schema.org",

        "@graph": graph,

    };
};

/*
|--------------------------------------------------------------------------
| FALLBACK PAGE METADATA
|--------------------------------------------------------------------------
|
| Provides route metadata when no SeoHead update has been
| published yet.
|
*/

const createFallbackUpdate = (
    pathname: string
): SeoPageUpdate => {

    const metadata = resolvePageMetadata(
        pathname,
        import.meta.env.PROD
    );

    const canonicalPath = metadata.canonicalPath
        ? normalizePath(metadata.canonicalPath)
        : null;

    const canonicalUrl = canonicalPath
        ? resolveCanonicalUrl(canonicalPath)
        : null;

    const title = cleanText(metadata.title);

    const description = cleanText(
        metadata.description
    );

    let type: SeoPageUpdate["type"] = "website";

    if (isServiceDetail(pathname)) {
        type = "service";
    }

    if (
        /^\/insights\/[^/]+$/.test(pathname)
    ) {
        type = "article";
    }

    return {

        pathname,

        metadata,

        title: title.includes(COMPANY_NAME)
            ? title
            : `${title} | ${COMPANY_NAME}`,

        description,

        canonicalUrl,

        type,

    };
};

/*
|--------------------------------------------------------------------------
| MAIN STRUCTURED DATA COMPONENT
|--------------------------------------------------------------------------
|
| This component:
|
| 1. Subscribes to SeoHead updates.
| 2. Receives centralized page metadata.
| 3. Uses route metadata as a fallback.
| 4. Generates one JSON-LD graph.
|
| It does not read document.title, H1 or meta tags.
|
*/

export default function StructuredData() {

    const location = useLocation();

    const pathname = normalizePath(
        location.pathname
    );

    /*
    |--------------------------------------------------------------------------
    | 1. ROUTE FALLBACK
    |--------------------------------------------------------------------------
    */

    const fallbackUpdate = useMemo(
        () => createFallbackUpdate(pathname),
        [pathname]
    );

    /*
    |--------------------------------------------------------------------------
    | 2. SEO UPDATE STATE
    |--------------------------------------------------------------------------
    */

    const [seoUpdate, setSeoUpdate] =
        useState<SeoPageUpdate>(
            () =>
                getLatestSeoUpdate() ?? fallbackUpdate
        );

    /*
    |--------------------------------------------------------------------------
    | 3. SUBSCRIBE TO CENTRAL SEO UPDATES
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const unsubscribe = subscribeToSeoUpdates(
            (update) => {

                if (update.pathname === pathname) {

                    setSeoUpdate(update);

                }

            }
        );

        return unsubscribe;

    }, [pathname]);

    /*
    |--------------------------------------------------------------------------
    | 4. SYNCHRONIZE ROUTE CHANGES
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const latestUpdate = getLatestSeoUpdate();

        if (
            latestUpdate &&
            latestUpdate.pathname === pathname
        ) {

            setSeoUpdate(latestUpdate);

            return;
        }

        setSeoUpdate(fallbackUpdate);

    }, [
        pathname,
        fallbackUpdate,
    ]);

    /*
    |--------------------------------------------------------------------------
    | 5. GENERATE JSON-LD
    |--------------------------------------------------------------------------
    */

    const jsonLd = useMemo(() => {

        return createStructuredData(seoUpdate);

    }, [seoUpdate]);

    /*
    |--------------------------------------------------------------------------
    | 6. SERIALIZE JSON-LD
    |--------------------------------------------------------------------------
    */

    const serializedJsonLd = useMemo(() => {

        if (!jsonLd) {
            return null;
        }

        return serializeJsonLd(jsonLd);

    }, [jsonLd]);

    /*
    |--------------------------------------------------------------------------
    | 7. RENDER SINGLE JSON-LD SCRIPT
    |--------------------------------------------------------------------------
    |
    | Mount this component only once globally.
    |
    */

    if (!serializedJsonLd) {
        return null;
    }

    return (

        <script
            id="adyanta-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: serializedJsonLd,
            }}
        />

    );
}