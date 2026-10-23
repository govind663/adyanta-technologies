
import fs from "node:fs";
import path from "node:path";

/*
|--------------------------------------------------------------------------
| ADYANTA Sitemap Generator
|--------------------------------------------------------------------------
| Reads route slugs from the TypeScript data files and generates:
| public/sitemap.xml
|--------------------------------------------------------------------------
*/

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const OUTPUT_FILE = path.join(ROOT, "public", "sitemap.xml");

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

/*
|--------------------------------------------------------------------------
| File Helpers
|--------------------------------------------------------------------------
*/

function readFile(fileName) {
  const filePath = path.join(DATA_DIR, fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Required data file not found: ${filePath}`);
  }

  return fs.readFileSync(filePath, "utf8");
}

/*
|--------------------------------------------------------------------------
| Section Extraction
|--------------------------------------------------------------------------
*/

function extractBetween(source, startMarker, endMarker = null) {
  const startIndex = source.indexOf(startMarker);

  if (startIndex === -1) {
    throw new Error(`Could not find section: ${startMarker}`);
  }

  const contentStart = startIndex + startMarker.length;

  if (!endMarker) {
    return source.slice(contentStart);
  }

  const endIndex = source.indexOf(endMarker, contentStart);

  if (endIndex === -1) {
    throw new Error(`Could not find section end marker: ${endMarker}`);
  }

  return source.slice(contentStart, endIndex);
}

/*
|--------------------------------------------------------------------------
| Slug Extraction
|--------------------------------------------------------------------------
*/

function extractSlugs(section) {
  const slugs = [];
  const regex =
    /\bslug\s*:\s*(["'`])([^"'`]+)\1/g;

  let match;

  while ((match = regex.exec(section)) !== null) {
    const slug = match[2].trim();

    if (slug) {
      slugs.push(slug);
    }
  }

  return [...new Set(slugs)];
}

/*
|--------------------------------------------------------------------------
| Location Extraction
|--------------------------------------------------------------------------
| Assumes location objects have flat properties.
| Example:
| {
|   slug: "india-maharashtra-navi-mumbai",
|   country: "India",
|   state: "Maharashtra",
|   city: "Navi Mumbai"
| }
|--------------------------------------------------------------------------
*/

function extractLocationEntries(section) {
  const entries = [];
  const objectRegex = /\{([^{}]*)\}/g;

  let objectMatch;

  while ((objectMatch = objectRegex.exec(section)) !== null) {
    const objectBody = objectMatch[1];

    const getValue = (key) => {
      const escapedKey = key.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(
        `\\b${escapedKey}\\s*:\\s*(["'\`])([^"'\\\`]+)\\1`
      );

      return objectBody.match(regex)?.[2]?.trim() || "";
    };

    const slug = getValue("slug");

    if (!slug) {
      continue;
    }

    entries.push({
      slug,
      country: getValue("country"),
      state: getValue("state"),
      city: getValue("city"),
    });
  }

  return entries;
}

/*
|--------------------------------------------------------------------------
| URL Helpers
|--------------------------------------------------------------------------
*/

function normalizeSegment(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateSlug(slug, label = "slug") {
  if (
    typeof slug !== "string" ||
    !slug.trim() ||
    slug.startsWith("/") ||
    slug.includes("..") ||
    /[?#\\]/.test(slug)
  ) {
    throw new Error(`Invalid ${label}: ${slug}`);
  }

  return slug
    .split("/")
    .map((segment) => {
      const normalized = normalizeSegment(segment);

      if (!normalized) {
        throw new Error(`Invalid ${label}: ${slug}`);
      }

      return normalized;
    })
    .join("/");
}

function normalizePath(url) {
  if (typeof url !== "string" || !url.startsWith("/")) {
    throw new Error(`Invalid sitemap path: ${url}`);
  }

  if (url.includes("?") || url.includes("#") || url.includes("\\")) {
    throw new Error(`Query strings and fragments are not allowed: ${url}`);
  }

  const normalized = url
    .replace(/\/+/g, "/")
    .replace(/\/+$/, "");

  return normalized || "/";
}

/*
|--------------------------------------------------------------------------
| Location URLs
|--------------------------------------------------------------------------
*/

function locationUrl(location) {
  let country = normalizeSegment(location.country);
  let state = normalizeSegment(location.state);
  let city = normalizeSegment(location.city);

  /*
   * Fallback for existing slugs structured as:
   * country-state-city
   *
   * Example:
   * india-maharashtra-navi-mumbai-panvel
   * becomes:
   * /locations/india/maharashtra/navi-mumbai-panvel
   */

  if (!country || !state || !city) {
    const parts = location.slug
      .split("-")
      .filter(Boolean);

    country = country || parts[0] || "";
    state = state || parts[1] || "";
    city = city || parts.slice(2).join("-") || "";
  }

  if (!country || !state || !city) {
    throw new Error(
      `Invalid location data for slug: ${location.slug}`
    );
  }

  return (
    `/locations/${normalizeSegment(country)}` +
    `/${normalizeSegment(state)}` +
    `/${normalizeSegment(city)}`
  );
}

/*
|--------------------------------------------------------------------------
| Read Data
|--------------------------------------------------------------------------
*/

const mockData = readFile("mockData.ts");
const extendedData = readFile("extendedData.ts");

/*
|--------------------------------------------------------------------------
| Services
|--------------------------------------------------------------------------
*/

const servicesSection = extractBetween(
  extendedData,
  "export const ALL_22_SERVICES: ServiceItem[] = [",
  "export const ALL_21_INDUSTRIES: IndustryItem[] = ["
);

const serviceSlugs = extractSlugs(servicesSection);

/*
|--------------------------------------------------------------------------
| Industries
|--------------------------------------------------------------------------
*/

const industriesSection = extractBetween(
  extendedData,
  "export const ALL_21_INDUSTRIES: IndustryItem[] = ["
);

const industrySlugs = extractSlugs(industriesSection);

/*
|--------------------------------------------------------------------------
| Portfolio
|--------------------------------------------------------------------------
*/

const portfolioSection = extractBetween(
  mockData,
  "export const VERIFIED_PORTFOLIO: PortfolioItem[] = [",
  "export const CORE_SERVICES: ServiceItem[] = ALL_22_SERVICES;"
);

const portfolioSlugs = extractSlugs(portfolioSection);

/*
|--------------------------------------------------------------------------
| Solutions
|--------------------------------------------------------------------------
*/

const solutionsSection = extractBetween(
  mockData,
  "export const CORE_SOLUTIONS: SolutionItem[] = [",
  "export const CORE_INDUSTRIES: IndustryItem[] = ALL_21_INDUSTRIES;"
);

const solutionSlugs = extractSlugs(solutionsSection);

/*
|--------------------------------------------------------------------------
| Insights
|--------------------------------------------------------------------------
*/

const insightsSection = extractBetween(
  mockData,
  "export const INSIGHTS_ARTICLES: InsightArticle[] = [",
  "export const LOCATIONS_DATA: LocationItem[] = ["
);

const insightSlugs = extractSlugs(insightsSection);

/*
|--------------------------------------------------------------------------
| Locations
|--------------------------------------------------------------------------
*/

const locationsSection = extractBetween(
  mockData,
  "export const LOCATIONS_DATA: LocationItem[] = [",
  "export const CHATBOT_KNOWLEDGE_BASE: ChatbotKnowledgeItem[] = ["
);

const locations = extractLocationEntries(locationsSection);

/*
|--------------------------------------------------------------------------
| Static Public Routes
|--------------------------------------------------------------------------
| Keep aligned with src/routes.tsx.
| Admin, wildcard and API routes are excluded.
|--------------------------------------------------------------------------
*/

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/solutions",
  "/industries",
  "/portfolio",
  "/technology",
  "/ai",
  "/cloud",
  "/cybersecurity",
  "/erp-crm",
  "/mobile-app-development",
  "/web-development",
  "/insights",
  "/gallery",
  "/locations",
  "/contact",
  "/get-a-quote",
  "/careers",
  "/faq",
  "/privacy-policy",
  "/terms",
  "/terms-of-service",
  "/disclaimer",
  "/refund-policy",
  "/cookie-policy",
  "/sitemap",
];

/*
|--------------------------------------------------------------------------
| Dynamic Routes
|--------------------------------------------------------------------------
*/

const serviceRoutes = serviceSlugs.map(
  (slug) => `/services/${validateSlug(slug, "service slug")}`
);

const solutionRoutes = solutionSlugs.map(
  (slug) => `/solutions/${validateSlug(slug, "solution slug")}`
);

const industryRoutes = industrySlugs.map(
  (slug) => `/industries/${validateSlug(slug, "industry slug")}`
);

const portfolioRoutes = portfolioSlugs.map(
  (slug) => `/portfolio/${validateSlug(slug, "portfolio slug")}`
);

const insightRoutes = insightSlugs.map(
  (slug) => `/insights/${validateSlug(slug, "insight slug")}`
);

const locationRoutes = locations.map(locationUrl);

/*
|--------------------------------------------------------------------------
| Final URL Set
|--------------------------------------------------------------------------
*/

const allRoutes = [
  ...staticRoutes,
  ...serviceRoutes,
  ...solutionRoutes,
  ...industryRoutes,
  ...portfolioRoutes,
  ...insightRoutes,
  ...locationRoutes,
];

const uniqueUrls = [
  ...new Set(allRoutes.map(normalizePath)),
].sort((a, b) => {
  if (a === "/") return -1;
  if (b === "/") return 1;

  return a.localeCompare(b);
});

/*
|--------------------------------------------------------------------------
| XML Generation
|--------------------------------------------------------------------------
*/

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const xmlEntries = uniqueUrls
  .map((url) => {
    const loc = `${SITE_URL}${url}`;

    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      "  </url>",
    ].join("\n");
  })
  .join("\n");

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  xmlEntries,
  "</urlset>",
  "",
].join("\n");

/*
|--------------------------------------------------------------------------
| Write Sitemap
|--------------------------------------------------------------------------
*/

fs.mkdirSync(path.dirname(OUTPUT_FILE), {
  recursive: true,
});

fs.writeFileSync(OUTPUT_FILE, sitemap, "utf8");

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

console.log("");
console.log("========================================");
console.log(" ADYANTA SITEMAP GENERATOR");
console.log("========================================");
console.log(`Services    : ${serviceSlugs.length}`);
console.log(`Solutions   : ${solutionSlugs.length}`);
console.log(`Industries  : ${industrySlugs.length}`);
console.log(`Portfolio   : ${portfolioSlugs.length}`);
console.log(`Insights    : ${insightSlugs.length}`);
console.log(`Locations   : ${locationRoutes.length}`);
console.log(`Static      : ${staticRoutes.length}`);
console.log("----------------------------------------");
console.log(`TOTAL URLs  : ${uniqueUrls.length}`);
console.log("----------------------------------------");
console.log(`Output      : ${OUTPUT_FILE}`);
console.log(`Site URL    : ${SITE_URL}`);
console.log("========================================");
console.log("");
