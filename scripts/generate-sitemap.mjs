import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const OUTPUT_FILE = path.join(ROOT, "public", "sitemap.xml");

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

function readFile(fileName) {
  const filePath = path.join(DATA_DIR, fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Required data file not found: ${filePath}`);
  }

  return fs.readFileSync(filePath, "utf8");
}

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
    throw new Error(
      `Could not find section end marker: ${endMarker}`,
    );
  }

  return source.slice(contentStart, endIndex);
}

function extractSlugs(section) {
  const slugs = [];
  const regex = /slug\s*:\s*["'`]([^"'`]+)["'`]/g;

  let match;

  while ((match = regex.exec(section)) !== null) {
    slugs.push(match[1].trim());
  }

  return [...new Set(slugs)].filter(Boolean);
}

function extractLocationEntries(section) {
  const entries = [];

  const objectRegex = /\n\s*\{\n([\s\S]*?)\n\s*\},?/g;

  let objectMatch;

  while ((objectMatch = objectRegex.exec(section)) !== null) {
    const objectBody = objectMatch[1];

    const slugMatch = objectBody.match(
      /slug\s*:\s*["'`]([^"'`]+)["'`]/,
    );

    if (!slugMatch) {
      continue;
    }

    const getValue = (key) => {
      const match = objectBody.match(
        new RegExp(
          `${key}\\s*:\\s*["'\`]([^"'\`]+)["'\`]`,
        ),
      );

      return match?.[1]?.trim() || "";
    };

    entries.push({
      slug: slugMatch[1].trim(),
      country: getValue("country"),
      state: getValue("state"),
      city: getValue("city"),
    });
  }

  return entries;
}

function normalizeSegment(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function locationUrl(location) {
  let country = normalizeSegment(location.country);
  let state = normalizeSegment(location.state);
  let city = normalizeSegment(location.city);

  /*
   * Fallback:
   * The current location slugs are already structured as:
   * country-state-city
   *
   * Example:
   * india-maharashtra-navi-mumbai-panvel
   * -> /locations/india/maharashtra/navi-mumbai-panvel
   */
  if (!country || !state || !city) {
    const parts = location.slug.split("-").filter(Boolean);

    country = parts[0] || "";
    state = parts[1] || "";
    city = parts.slice(2).join("-") || "";
  }

  if (!country || !state || !city) {
    throw new Error(
      `Invalid location slug: ${location.slug}`,
    );
  }

  return `/locations/${country}/${state}/${city}`;
}

const mockData = readFile("mockData.ts");
const extendedData = readFile("extendedData.ts");

/*
|--------------------------------------------------------------------------
| SERVICES
|--------------------------------------------------------------------------
*/

const servicesSection = extractBetween(
  extendedData,
  "export const ALL_22_SERVICES: ServiceItem[] = [",
  "export const ALL_21_INDUSTRIES: IndustryItem[] = [",
);

const serviceSlugs = extractSlugs(servicesSection);

/*
|--------------------------------------------------------------------------
| INDUSTRIES
|--------------------------------------------------------------------------
*/

const industriesSection = extractBetween(
  extendedData,
  "export const ALL_21_INDUSTRIES: IndustryItem[] = [",
);

const industrySlugs = extractSlugs(industriesSection);

/*
|--------------------------------------------------------------------------
| PORTFOLIO
|--------------------------------------------------------------------------
*/

const portfolioSection = extractBetween(
  mockData,
  "export const VERIFIED_PORTFOLIO: PortfolioItem[] = [",
  "export const CORE_SERVICES: ServiceItem[] = ALL_22_SERVICES;",
);

const portfolioSlugs = extractSlugs(portfolioSection);

/*
|--------------------------------------------------------------------------
| SOLUTIONS
|--------------------------------------------------------------------------
*/

const solutionsSection = extractBetween(
  mockData,
  "export const CORE_SOLUTIONS: SolutionItem[] = [",
  "export const CORE_INDUSTRIES: IndustryItem[] = ALL_21_INDUSTRIES;",
);

const solutionSlugs = extractSlugs(solutionsSection);

/*
|--------------------------------------------------------------------------
| INSIGHTS
|--------------------------------------------------------------------------
*/

const insightsSection = extractBetween(
  mockData,
  "export const INSIGHTS_ARTICLES: InsightArticle[] = [",
  "export const LOCATIONS_DATA: LocationItem[] = [",
);

const insightSlugs = extractSlugs(insightsSection);

/*
|--------------------------------------------------------------------------
| LOCATIONS
|--------------------------------------------------------------------------
*/

const locationsSection = extractBetween(
  mockData,
  "export const LOCATIONS_DATA: LocationItem[] = [",
  "export const CHATBOT_KNOWLEDGE_BASE: ChatbotKnowledgeItem[] = [",
);

const locations = extractLocationEntries(locationsSection);

/*
|--------------------------------------------------------------------------
| STATIC PUBLIC ROUTES
|--------------------------------------------------------------------------
|
| Keep this list aligned with src/routes.tsx.
| Admin routes, wildcard routes and API routes are intentionally excluded.
|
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
| DYNAMIC ROUTES
|--------------------------------------------------------------------------
*/

const serviceRoutes = serviceSlugs.map(
  (slug) => `/services/${slug}`,
);

const solutionRoutes = solutionSlugs.map(
  (slug) => `/solutions/${slug}`,
);

const industryRoutes = industrySlugs.map(
  (slug) => `/industries/${slug}`,
);

const portfolioRoutes = portfolioSlugs.map(
  (slug) => `/portfolio/${slug}`,
);

const insightRoutes = insightSlugs.map(
  (slug) => `/insights/${slug}`,
);

const locationRoutes = locations.map(
  locationUrl,
);

/*
|--------------------------------------------------------------------------
| FINAL URL SET
|--------------------------------------------------------------------------
*/

const urls = [
  ...staticRoutes,
  ...serviceRoutes,
  ...solutionRoutes,
  ...industryRoutes,
  ...portfolioRoutes,
  ...insightRoutes,
  ...locationRoutes,
];

const uniqueUrls = [
  ...new Set(
    urls
      .map((url) => url.replace(/\/+/g, "/"))
      .map((url) => (url === "/" ? "/" : url.replace(/\/$/, ""))),
  ),
].sort((a, b) => {
  if (a === "/") return -1;
  if (b === "/") return 1;
  return a.localeCompare(b);
});

/*
|--------------------------------------------------------------------------
| XML
|--------------------------------------------------------------------------
*/

const escapeXml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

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

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
>
${xmlEntries}
</urlset>
`;

fs.mkdirSync(path.dirname(OUTPUT_FILE), {
  recursive: true,
});

fs.writeFileSync(
  OUTPUT_FILE,
  sitemap,
  "utf8",
);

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
console.log("========================================");
console.log("");
