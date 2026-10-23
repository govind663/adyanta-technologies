import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://adyanta.shivshaktiequipments.com";
const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const SECTION_NAMES: Record<string, string> = {
  services: "Services",
  solutions: "Solutions",
  industries: "Industries",
  portfolio: "Portfolio",
  insights: "Insights",
  locations: "Locations",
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

const TITLE_OVERRIDES: Record<string, string> = {
  "/": "ADYANTA Technologies Pvt. Ltd.",
  "/about": "About Us",
  "/ai": "AI Solutions",
  "/cloud": "Cloud Solutions",
  "/cybersecurity": "Cybersecurity",
  "/erp-crm": "ERP & CRM",
  "/mobile-app-development": "Mobile App Development",
  "/web-development": "Web Development",
  "/get-a-quote": "Get a Quote",
  "/faq": "Frequently Asked Questions",
  "/terms": "Terms of Service",
  "/terms-of-service": "Terms of Service",
  "/privacy-policy": "Privacy Policy",
  "/cookie-policy": "Cookie Policy",
  "/refund-policy": "Refund Policy",
};

type ArticleMeta = {
  datePublished: string;
  authorName: string;
  image: string;
  dateModified?: string;
};

type BreadcrumbEntry = { name: string; url: string };

function normalizePath(pathname: string): string {
  let path = pathname || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

function titleFromPath(pathname: string): string {
  const path = normalizePath(pathname);
  if (TITLE_OVERRIDES[path]) return TITLE_OVERRIDES[path];

  const pathSegments = path.split("/").filter(Boolean);
  const slug = pathSegments[pathSegments.length - 1];
  if (!slug) return "ADYANTA Technologies Pvt. Ltd.";

  try {
    return decodeURIComponent(slug)
      .split("-")
      .map((word) => {
        const lower = word.toLowerCase();
        if (["ai", "erp", "crm", "api", "saas", "hrms", "bfsi", "smes", "isp", "it", "ites", "e"].includes(lower)) {
          return lower.toUpperCase();
        }
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join(" ");
  } catch {
    return slug.replace(/-/g, " ");
  }
}

function readMeta(selector: string): string | undefined {
  const value = document.querySelector<HTMLMetaElement>(selector)?.content?.trim();
  return value || undefined;
}

function readArticleMeta(): ArticleMeta | null {
  // Only emit Article rich-data when key facts are explicitly available.
  // Do not invent an author, publication date, or image from the sitemap.
  const datePublished =
    readMeta('meta[property="article:published_time"]') ??
    readMeta('meta[name="article:published_time"]');
  const authorName =
    readMeta('meta[name="article:author"]') ??
    readMeta('meta[property="article:author"]');
  const imageValue =
    readMeta('meta[property="og:image"]') ??
    readMeta('meta[name="twitter:image"]');

  if (!datePublished || Number.isNaN(Date.parse(datePublished)) || !authorName || !imageValue) {
    return null;
  }

  let image: string;
  try {
    image = new URL(imageValue, SITE_ORIGIN).href;
  } catch {
    return null;
  }

  const modifiedValue =
    readMeta('meta[property="article:modified_time"]') ??
    readMeta('meta[name="article:modified_time"]');

  return {
    datePublished,
    authorName,
    image,
    ...(modifiedValue && !Number.isNaN(Date.parse(modifiedValue))
      ? { dateModified: modifiedValue }
      : {}),
  };
}

function isServiceDetail(path: string): boolean {
  return /^\/services\/[^/]+$/.test(path);
}

function isInsightDetail(path: string): boolean {
  return /^\/insights\/[^/]+$/.test(path);
}

function getPageType(path: string): string {
  if (path === "/about") return "AboutPage";
  if (path === "/contact") return "ContactPage";
  if (COLLECTION_PATHS.has(path)) return "CollectionPage";
  return "WebPage";
}

function getBreadcrumbs(path: string, pageTitle: string, pageUrl: string): BreadcrumbEntry[] {
  const entries: BreadcrumbEntry[] = [
    { name: "Home", url: `${SITE_ORIGIN}/` },
  ];

  if (path === "/") return entries;

  const segments = path.split("/").filter(Boolean);
  const sectionName = segments.length > 1 ? SECTION_NAMES[segments[0]] : undefined;

  // These section pages exist in the sitemap. Skip intermediate URL prefixes
  // such as /locations/india if they are not actual site routes.
  if (sectionName) {
    entries.push({
      name: sectionName,
      url: `${SITE_ORIGIN}/${segments[0]}`,
    });
  }

  entries.push({ name: pageTitle, url: pageUrl });
  return entries;
}

export default function StructuredData() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const pageUrl = `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
  const fallbackTitle = titleFromPath(path);
  const [pageTitle, setPageTitle] = useState(fallbackTitle);
  const [articleMeta, setArticleMeta] = useState<ArticleMeta | null>(null);

  useEffect(() => {
    // Read the rendered page heading after React has committed the route.
    const heading = document.querySelector<HTMLElement>("main h1, h1")?.textContent
      ?.replace(/\s+/g, " ")
      .trim();

    setPageTitle(heading || fallbackTitle);
    setArticleMeta(isInsightDetail(path) ? readArticleMeta() : null);
  }, [path, fallbackTitle]);

  const jsonLd = useMemo(() => {
    const pageId = `${pageUrl}#webpage`;
    const serviceId = `${pageUrl}#service`;
    const articleId = `${pageUrl}#article`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;

    const organization = {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "ADYANTA Technologies Pvt. Ltd.",
      url: `${SITE_ORIGIN}/`,
      slogan: "From Origin to Infinity",
    };

    const website = {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_ORIGIN}/`,
      name: "ADYANTA Technologies Pvt. Ltd.",
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-IN",
    };

    const breadcrumbs = getBreadcrumbs(path, pageTitle, pageUrl);
    const breadcrumbNode = path === "/"
      ? null
      : {
          "@type": "BreadcrumbList",
          "@id": breadcrumbId,
          itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
          })),
        };

    const serviceNode = isServiceDetail(path)
      ? {
          "@type": "Service",
          "@id": serviceId,
          name: pageTitle,
          url: pageUrl,
          provider: { "@id": ORGANIZATION_ID },
          mainEntityOfPage: { "@id": pageId },
        }
      : null;

    const articleNode = isInsightDetail(path) && articleMeta
      ? {
          "@type": "Article",
          "@id": articleId,
          headline: pageTitle,
          image: [articleMeta.image],
          datePublished: articleMeta.datePublished,
          ...(articleMeta.dateModified ? { dateModified: articleMeta.dateModified } : {}),
          author: {
            "@type": "Person",
            name: articleMeta.authorName,
          },
          publisher: { "@id": ORGANIZATION_ID },
          mainEntityOfPage: { "@id": pageId },
        }
      : null;

    const pageNode: Record<string, unknown> = {
      "@type": getPageType(path),
      "@id": pageId,
      url: pageUrl,
      name: pageTitle,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en-IN",
      ...(breadcrumbNode ? { breadcrumb: { "@id": breadcrumbId } } : {}),
      ...(serviceNode ? { mainEntity: { "@id": serviceId } } : {}),
      ...(articleNode ? { mainEntity: { "@id": articleId } } : {}),
    };

    const graph: Record<string, unknown>[] = [organization, website, pageNode];
    if (breadcrumbNode) graph.push(breadcrumbNode);
    if (serviceNode) graph.push(serviceNode);
    if (articleNode) graph.push(articleNode);

    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
      .replace(/</g, "\\u003c");
  }, [path, pageUrl, pageTitle, articleMeta]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
