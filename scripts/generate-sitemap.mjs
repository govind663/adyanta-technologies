/**
 * ADYANTA Advanced Sitemap Generator
 *
 * Features:
 * - Scans frontend source for React Router routes and internal links.
 * - Discovers data-driven service, solution, industry, portfolio,
 *   insight and location URLs.
 * - Optionally merges URLs from the previous sitemap.
 * - Removes duplicate URLs.
 * - Filters dynamic, private and non-public paths.
 * - Encodes spaces and Unicode in URLs.
 * - Generates valid sitemap XML.
 * - Writes sitemap atomically.
 *
 * Run from project root:
 *   node scripts/generate-sitemap.mjs
 *
 * Optional environment variables:
 *   SITE_URL=https://adyanta.shivshaktiequipments.com
 *   PROJECT_ROOT=/absolute/path/to/project
 *   SITEMAP_INCLUDE_EXISTING=false
 *   SITEMAP_ADD_LASTMOD=true
 *   SITEMAP_LASTMOD=2026-11-05
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

/* -------------------------------------------------------------------------- */
/* CONFIGURATION                                                              */
/* -------------------------------------------------------------------------- */

const ROOT = path.resolve(
  process.env.PROJECT_ROOT || process.cwd(),
);

const rawSiteUrl =
  process.env.SITE_URL ||
  "https://adyanta.shivshaktiequipments.com";

let SITE_URL;

try {
  const parsedSiteUrl = new URL(rawSiteUrl);

  if (!/^https?:$/.test(parsedSiteUrl.protocol)) {
    throw new Error("SITE_URL must use HTTP or HTTPS.");
  }

  if (parsedSiteUrl.username || parsedSiteUrl.password) {
    throw new Error("SITE_URL must not contain credentials.");
  }

  SITE_URL = parsedSiteUrl.origin;
} catch (error) {
  throw new Error(
    `Invalid SITE_URL "${rawSiteUrl}": ${error.message}`,
  );
}

const OUTPUT = path.join(ROOT, "public", "sitemap.xml");
const TEMP_OUTPUT = `${OUTPUT}.tmp-${process.pid}`;

const SCAN_DIRS = [
  "src",
  "app",
  "pages",
  "resources",
].map((dir) => path.join(ROOT, dir));

const DATA_DIRS = [
  path.join(ROOT, "src", "data"),
  path.join(ROOT, "app", "data"),
  path.join(ROOT, "resources", "data"),
];

const EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".html",
  ".json",
]);

const DATA_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
]);

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".turbo",
  ".vite",
  "dist",
  "build",
  "coverage",
  "vendor",
  "storage",
  "generated",
  "__tests__",
  "tests",
  "fixtures",
  "storybook-static",
]);

// Existing sitemap URLs are merged by default.
// Set SITEMAP_INCLUDE_EXISTING=false to remove stale entries.
const INCLUDE_EXISTING =
  process.env.SITEMAP_INCLUDE_EXISTING !== "false";

// Only include lastmod when an actual date is supplied.
const ADD_LASTMOD =
  process.env.SITEMAP_ADD_LASTMOD === "true";

const EXPLICIT_LASTMOD =
  process.env.SITEMAP_LASTMOD || "";

const MAX_URLS = 50_000;
const MAX_FILE_SIZE = 2 * 1024 * 1024;

const BLOCKED_SEGMENTS = new Set([
  "api",
  "admin",
  "administrator",
  "login",
  "logout",
  "register",
  "dashboard",
  "auth",
  "oauth",
  "callback",
  "preview",
  "_next",
  "assets",
  "static",
  "uploads",
  "private",
  "storage",
]);

const stats = {
  files: 0,
  routeCandidates: 0,
  linkCandidates: 0,
  dataCandidates: 0,
  existingCandidates: 0,
  baselineCandidates: 0,
  excluded: 0,
  duplicates: 0,
  warnings: [],
};

/* -------------------------------------------------------------------------- */
/* UTILITIES                                                                  */
/* -------------------------------------------------------------------------- */

function warn(message) {
  stats.warnings.push(message);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

/* -------------------------------------------------------------------------- */
/* REMOVE SOURCE COMMENTS                                                     */
/* -------------------------------------------------------------------------- */

function stripComments(source) {
  let output = "";
  let state = "code";
  let escaped = false;

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];

    if (state === "line-comment") {
      if (char === "\n") {
        output += "\n";
        state = "code";
      } else {
        output += " ";
      }
      continue;
    }

    if (state === "block-comment") {
      if (char === "*" && next === "/") {
        output += "  ";
        index += 1;
        state = "code";
      } else {
        output += char === "\n" ? "\n" : " ";
      }
      continue;
    }

    if (
      state === "single" ||
      state === "double" ||
      state === "template"
    ) {
      output += char;

      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (
        (state === "single" && char === "'") ||
        (state === "double" && char === '"') ||
        (state === "template" && char === "`")
      ) {
        state = "code";
      }

      continue;
    }

    if (char === "/" && next === "/") {
      output += "  ";
      index += 1;
      state = "line-comment";
      continue;
    }

    if (char === "/" && next === "*") {
      output += "  ";
      index += 1;
      state = "block-comment";
      continue;
    }

    if (char === "'") state = "single";
    else if (char === '"') state = "double";
    else if (char === "`") state = "template";

    output += char;
  }

  return output;
}

/* -------------------------------------------------------------------------- */
/* FILE SCANNER                                                               */
/* -------------------------------------------------------------------------- */

function walk(directory, output = [], seen = new Set()) {
  if (!fs.existsSync(directory)) {
    return output;
  }

  let entries;

  try {
    entries = fs.readdirSync(directory, {
      withFileTypes: true,
    });
  } catch (error) {
    warn(
      `Cannot read directory ${directory}: ${error.message}`,
    );
    return output;
  }

  for (const entry of entries) {
    if (
      entry.name.startsWith(".") ||
      IGNORED_DIRS.has(entry.name)
    ) {
      continue;
    }

    const filePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      walk(filePath, output, seen);
      continue;
    }

    if (!entry.isFile()) continue;

    const extension = path.extname(entry.name).toLowerCase();

    if (!EXTENSIONS.has(extension)) continue;

    if (/\.(test|spec|stories)\.[^.]+$/i.test(entry.name)) {
      continue;
    }

    if (/\.d\.ts$/i.test(entry.name)) {
      continue;
    }

    const resolved = path.resolve(filePath);

    if (seen.has(resolved)) continue;

    seen.add(resolved);

    try {
      const fileSize = fs.statSync(resolved).size;

      if (fileSize <= MAX_FILE_SIZE) {
        output.push(resolved);
      }
    } catch {
      // Ignore files that disappear during scanning.
    }
  }

  return output;
}

/* -------------------------------------------------------------------------- */
/* URL VALIDATION AND NORMALIZATION                                           */
/* -------------------------------------------------------------------------- */

function clean(raw) {
  if (typeof raw !== "string") {
    return null;
  }

  let value = raw.trim();

  if (!value) return null;

  if (
    value.startsWith("//") ||
    /^(mailto:|tel:|javascript:|data:|blob:|sms:)/i.test(value)
  ) {
    return null;
  }

  // Accept absolute URLs only from this website.
  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);

      if (parsed.origin !== SITE_URL) {
        return null;
      }

      value = parsed.pathname;
    } catch {
      return null;
    }
  } else if (!value.startsWith("/")) {
    // Relative paths are ambiguous and often refer to assets.
    return null;
  }

  // Remove query strings and fragments.
  value = value.split(/[?#]/, 1)[0];

  if (!value || value === "/") {
    return "/";
  }

  if (
    value.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(value)
  ) {
    return null;
  }

  let decoded;

  try {
    decoded = decodeURI(value);
  } catch {
    return null;
  }

  // Exclude unresolved React Router parameters.
  if (
    /\{[^}]+\}|<[^>]+>|:[A-Za-z_$][\w$]*|\*/.test(decoded)
  ) {
    return null;
  }

  const segments = decoded.split("/").filter(Boolean);

  if (
    segments.some(
      (segment) =>
        segment === "." ||
        segment === ".." ||
        segment.startsWith(":") ||
        segment.startsWith("*"),
    )
  ) {
    return null;
  }

  // Exclude private system paths.
  if (
    segments.some((segment) =>
      BLOCKED_SEGMENTS.has(segment.toLowerCase()),
    )
  ) {
    return null;
  }

  // Exclude file URLs: JS, CSS, PNG, PDF, etc.
  const lastSegment = segments.at(-1) || "";

  if (/\.[a-z0-9]{1,10}$/i.test(lastSegment)) {
    return null;
  }

  // Normalize trailing and duplicate slashes.
  const normalized = `/${segments.join("/")}`.replace(
    /\/{2,}/g,
    "/",
  );

  // Encode spaces and Unicode for valid sitemap URLs.
  return encodeURI(
    normalized.replace(/\/$/, "") || "/",
  );
}

function add(urls, raw, kind = "unknown") {
  const route = clean(raw);

  if (!route) {
    stats.excluded++;
    return false;
  }

  if (urls.has(route)) {
    stats.duplicates++;
    return false;
  }

  urls.add(route);

  if (kind === "route") stats.routeCandidates++;
  if (kind === "link") stats.linkCandidates++;
  if (kind === "data") stats.dataCandidates++;
  if (kind === "existing") stats.existingCandidates++;
  if (kind === "baseline") stats.baselineCandidates++;

  return true;
}

/* -------------------------------------------------------------------------- */
/* REACT ROUTER ROUTE AND INTERNAL LINK DISCOVERY                             */
/* -------------------------------------------------------------------------- */

function addRegexMatches(source, regex, urls, kind) {
  let match;

  while ((match = regex.exec(source)) !== null) {
    add(urls, match[2], kind);
  }
}

function scanSource(source, filePath, urls) {
  const text = stripComments(source);

  // React Router route definitions:
  // <Route path="/about" />
  // { path: "/about", element: ... }

  const routePatterns = [
    /\bpath\s*=\s*(["'`])([^"'`]+)\1/g,
    /\bpath\s*:\s*(["'`])([^"'`]+)\1/g,
  ];

  for (const pattern of routePatterns) {
    addRegexMatches(text, pattern, urls, "route");
  }

  // Internal navigation:
  // <Link to="/contact" />
  // <a href="/about" />
  // navigate("/services")

  const linkPatterns = [
    /\b(?:to|href)\s*=\s*(["'`])([^"'`]+)\1/g,
    /\b(?:to|href|url)\s*:\s*(["'`])([^"'`]+)\1/g,
    /\b(?:navigate|redirect|replace)\s*\(\s*(["'`])([^"'`]+)\1/g,
    /\bwindow\.location(?:\.href)?\s*=\s*(["'`])([^"'`]+)\1/g,
  ];

  for (const pattern of linkPatterns) {
    addRegexMatches(text, pattern, urls, "link");
  }

  // Warn about route files requiring manual review.
  if (
    /\b(?:Route|createBrowserRouter|createHashRouter|routes)\b/.test(text) &&
    !/\bpath\s*(?:=|:)\s*["'`]/.test(text)
  ) {
    warn(
      `Review possible route file: ${path.relative(ROOT, filePath)}`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* DATA ARRAY EXTRACTION                                                      */
/* -------------------------------------------------------------------------- */

function findMatchingDelimiter(
  source,
  startIndex,
  openChar,
  closeChar,
) {
  let depth = 0;
  let state = "code";
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (
    let index = startIndex;
    index < source.length;
    index += 1
  ) {
    const char = source[index];
    const next = source[index + 1];

    if (lineComment) {
      if (char === "\n") lineComment = false;
      continue;
    }

    if (blockComment) {
      if (char === "*" && next === "/") {
        blockComment = false;
        index += 1;
      }
      continue;
    }

    if (state !== "code") {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (
        (state === "single" && char === "'") ||
        (state === "double" && char === '"') ||
        (state === "template" && char === "`")
      ) {
        state = "code";
      }

      continue;
    }

    if (char === "/" && next === "/") {
      lineComment = true;
      index += 1;
      continue;
    }

    if (char === "/" && next === "*") {
      blockComment = true;
      index += 1;
      continue;
    }

    if (char === "'") {
      state = "single";
      continue;
    }

    if (char === '"') {
      state = "double";
      continue;
    }

    if (char === "`") {
      state = "template";
      continue;
    }

    if (char === openChar) depth++;

    if (char === closeChar) {
      depth--;

      if (depth === 0) {
        return index;
      }
    }
  }

  return -1;
}

function findExportedArray(source, exportName) {
  const pattern = new RegExp(
    `\\bexport\\s+(?:const|let|var)\\s+${escapeRegExp(exportName)}\\b[^;=]*=\\s*\\[`,
  );

  const match = pattern.exec(source);

  if (!match) return "";

  const openIndex =
    match.index + match[0].lastIndexOf("[");

  const closeIndex = findMatchingDelimiter(
    source,
    openIndex,
    "[",
    "]",
  );

  if (closeIndex < 0) {
    warn(
      `Could not find closing array bracket for ${exportName}`,
    );
    return "";
  }

  return source.slice(openIndex + 1, closeIndex);
}

function extractTopLevelObjects(arrayContent) {
  const objects = [];

  let state = "code";
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (
    let index = 0;
    index < arrayContent.length;
    index += 1
  ) {
    const char = arrayContent[index];
    const next = arrayContent[index + 1];

    if (lineComment) {
      if (char === "\n") lineComment = false;
      continue;
    }

    if (blockComment) {
      if (char === "*" && next === "/") {
        blockComment = false;
        index++;
      }
      continue;
    }

    if (state !== "code") {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (
        (state === "single" && char === "'") ||
        (state === "double" && char === '"') ||
        (state === "template" && char === "`")
      ) {
        state = "code";
      }

      continue;
    }

    if (char === "/" && next === "/") {
      lineComment = true;
      index++;
      continue;
    }

    if (char === "/" && next === "*") {
      blockComment = true;
      index++;
      continue;
    }

    if (char === "'") {
      state = "single";
      continue;
    }

    if (char === '"') {
      state = "double";
      continue;
    }

    if (char === "`") {
      state = "template";
      continue;
    }

    if (char === "{") {
      const closeIndex = findMatchingDelimiter(
        arrayContent,
        index,
        "{",
        "}",
      );

      if (closeIndex < 0) break;

      objects.push(
        arrayContent.slice(index, closeIndex + 1),
      );

      index = closeIndex;
    }
  }

  return objects;
}

function getStringField(objectSource, fieldNames) {
  for (const fieldName of fieldNames) {
    const key = escapeRegExp(fieldName);

    const pattern = new RegExp(
      `(?:\\b${key}\\b|["']${key}["'])\\s*:\\s*(["'\x60])([^"'\x60\\r\\n]+)\\1`,
    );

    const match = objectSource.match(pattern);

    if (match?.[2]) {
      return match[2].trim();
    }
  }

  return "";
}

function isSafeSlug(slug) {
  if (!slug || slug.startsWith("/") || slug.includes("..")) {
    return false;
  }

  if (/[?#\\{}:*]/.test(slug)) {
    return false;
  }

  if (/\.[a-z0-9]{1,10}$/i.test(slug)) {
    return false;
  }

  return /^[\p{L}\p{N}][\p{L}\p{N}._~-]*$/u.test(
    slug,
  );
}

/* -------------------------------------------------------------------------- */
/* DATA-DRIVEN ROUTE CONFIGURATION                                            */
/* -------------------------------------------------------------------------- */

const DATA_EXPORTS = [
  {
    names: [
      "CORE_SERVICES",
      "ALL_SERVICES",
      "ALL_22_SERVICES",
      "SERVICES_DATA",
    ],
    prefix: "/services",
  },
  {
    names: [
      "CORE_SOLUTIONS",
      "ALL_SOLUTIONS",
      "SOLUTIONS_DATA",
    ],
    prefix: "/solutions",
  },
  {
    names: [
      "CORE_INDUSTRIES",
      "ALL_INDUSTRIES",
      "ALL_21_INDUSTRIES",
      "INDUSTRIES_DATA",
    ],
    prefix: "/industries",
  },
  {
    names: [
      "VERIFIED_PORTFOLIO",
      "PORTFOLIO_DATA",
      "PORTFOLIO_ITEMS",
      "PROJECTS",
    ],
    prefix: "/portfolio",
  },
  {
    names: [
      "BLOG_ARTICLES",
      "INSIGHTS_ARTICLES",
      "INSIGHTS_DATA",
      "ARTICLES",
    ],
    prefix: "/insights",
  },
];

/* -------------------------------------------------------------------------- */
/* DISCOVER DATA FILES                                                        */
/* -------------------------------------------------------------------------- */

function getDataFiles() {
  const result = [];
  const seen = new Set();

  for (const directory of DATA_DIRS) {
    for (const file of walk(directory, [], seen)) {
      if (
        DATA_EXTENSIONS.has(
          path.extname(file).toLowerCase(),
        )
      ) {
        result.push(file);
      }
    }
  }

  return result;
}

/* -------------------------------------------------------------------------- */
/* GENERATE DATA-DRIVEN ROUTES                                                */
/* -------------------------------------------------------------------------- */

function addSlugRoutesFromData(
  source,
  filePath,
  urls,
) {
  for (const { names, prefix } of DATA_EXPORTS) {
    for (const exportName of names) {
      const arrayContent = findExportedArray(
        source,
        exportName,
      );

      if (!arrayContent) continue;

      const records = extractTopLevelObjects(arrayContent);

      for (const record of records) {
        const slug = getStringField(record, ["slug"]);

        if (!isSafeSlug(slug)) continue;

        add(urls, `${prefix}/${slug}`, "data");
      }
    }
  }

  // Location records use country/state/city rather than a slug.

  const locationArray = findExportedArray(
    source,
    "LOCATIONS_DATA",
  );

  if (locationArray) {
    const records = extractTopLevelObjects(locationArray);

    for (const record of records) {
      const country = getStringField(record, ["country"]);

      const state = getStringField(
        record,
        ["state", "stateOrRegion"],
      );

      const city = getStringField(record, ["city"]);

      if (!country || !state || !city) {
        warn(
          `Incomplete location record in ${path.relative(ROOT, filePath)}; expected country, state/stateOrRegion and city.`,
        );
        continue;
      }

      const locationPath = [
        country,
        state,
        city,
      ]
        .map((segment) =>
          encodeURIComponent(segment.toLowerCase()),
        )
        .join("/");

      add(
        urls,
        `/locations/${locationPath}`,
        "data",
      );
    }
  }
}

function addDataRoutes(urls) {
  for (const filePath of getDataFiles()) {
    try {
      const source = readText(filePath);

      addSlugRoutesFromData(
        source,
        filePath,
        urls,
      );
    } catch (error) {
      warn(
        `Failed to read data file ${filePath}: ${error.message}`,
      );
    }
  }
}

/* -------------------------------------------------------------------------- */
/* EXISTING SITEMAP MERGE                                                     */
/* -------------------------------------------------------------------------- */

function decodeXml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function addExisting(urls) {
  if (!INCLUDE_EXISTING || !fs.existsSync(OUTPUT)) {
    return;
  }

  let xml;

  try {
    xml = readText(OUTPUT);
  } catch (error) {
    warn(
      `Could not read existing sitemap: ${error.message}`,
    );
    return;
  }

  const locPattern = /<loc>\s*([\s\S]*?)\s*<\/loc>/gi;

  let match;

  while ((match = locPattern.exec(xml)) !== null) {
    add(
      urls,
      decodeXml(match[1].trim()),
      "existing",
    );
  }
}

/* -------------------------------------------------------------------------- */
/* PUBLIC BASELINE URLS                                                       */
/* -------------------------------------------------------------------------- */

const BASELINE_ROUTES = [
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
  "/refund-policy",
  "/cookie-policy",
  "/sitemap",
];

/* -------------------------------------------------------------------------- */
/* XML GENERATION                                                             */
/* -------------------------------------------------------------------------- */

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getLastModifiedDate() {
  if (!ADD_LASTMOD) return "";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(EXPLICIT_LASTMOD)) {
    warn(
      "SITEMAP_ADD_LASTMOD=true but SITEMAP_LASTMOD is missing or invalid. lastmod has been omitted.",
    );

    return "";
  }

  const date = new Date(
    `${EXPLICIT_LASTMOD}T00:00:00Z`,
  );

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== EXPLICIT_LASTMOD
  ) {
    warn(
      "SITEMAP_LASTMOD is not a valid calendar date.",
    );

    return "";
  }

  return EXPLICIT_LASTMOD;
}

function buildXml(urls) {
  const lastmod = getLastModifiedDate();

  const entries = urls.map((route) => {
    const location = `${SITE_URL}${route}`;

    const fields = [
      `    <loc>${escapeXml(location)}</loc>`,
    ];

    if (lastmod) {
      fields.push(
        `    <lastmod>${lastmod}</lastmod>`,
      );
    }

    return [
      "  <url>",
      ...fields,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

/* -------------------------------------------------------------------------- */
/* VALIDATE GENERATED XML                                                     */
/* -------------------------------------------------------------------------- */

function validateSitemapXml(xml, expectedCount) {
  if (
    !xml.startsWith(
      '<?xml version="1.0" encoding="UTF-8"?>',
    )
  ) {
    throw new Error(
      "Generated XML is missing the XML declaration.",
    );
  }

  if (
    !xml.includes(
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    )
  ) {
    throw new Error(
      "Generated XML is missing the sitemap namespace.",
    );
  }

  if ((xml.match(/<url>/g) || []).length !== expectedCount) {
    throw new Error(
      "Generated sitemap URL count does not match.",
    );
  }

  if ((xml.match(/<loc>/g) || []).length !== expectedCount) {
    throw new Error(
      "Unexpected number of loc elements.",
    );
  }

  if (!xml.trimEnd().endsWith("</urlset>")) {
    throw new Error(
      "Generated XML has no closing urlset tag.",
    );
  }
}

/* -------------------------------------------------------------------------- */
/* MAIN                                                                       */
/* -------------------------------------------------------------------------- */

function main() {
  if (
    !fs.existsSync(ROOT) ||
    !fs.statSync(ROOT).isDirectory()
  ) {
    throw new Error(
      `Project root not found: ${ROOT}`,
    );
  }

  const urls = new Set();

  const scanFiles = [];
  const seenFiles = new Set();

  // Scan frontend source files.

  for (const directory of SCAN_DIRS) {
    walk(directory, scanFiles, seenFiles);
  }

  for (const filePath of scanFiles) {
    stats.files++;

    try {
      const source = readText(filePath);

      scanSource(
        source,
        filePath,
        urls,
      );
    } catch (error) {
      warn(
        `Failed to scan ${path.relative(ROOT, filePath)}: ${error.message}`,
      );
    }
  }

  // Discover data-driven URLs.

  addDataRoutes(urls);

  // Optionally merge previous sitemap.

  addExisting(urls);

  // Add important public pages as a fallback.

  for (const route of BASELINE_ROUTES) {
    add(urls, route, "baseline");
  }

  // Sort routes alphabetically, keeping homepage first.

  const sortedUrls = [...urls].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;

    return a.localeCompare(b, "en");
  });

  if (sortedUrls.length === 0) {
    throw new Error(
      "No public URLs were discovered. Refusing to write an empty sitemap.",
    );
  }

  if (sortedUrls.length > MAX_URLS) {
    throw new Error(
      `Discovered ${sortedUrls.length} URLs. A single sitemap supports at most ${MAX_URLS}. Use a sitemap index for larger websites.`,
    );
  }

  // Create output directory.

  fs.mkdirSync(
    path.dirname(OUTPUT),
    { recursive: true },
  );

  // Build and validate XML before replacing the old sitemap.

  const xml = buildXml(sortedUrls);

  validateSitemapXml(
    xml,
    sortedUrls.length,
  );

  // Write temporary output first.

  fs.writeFileSync(
    TEMP_OUTPUT,
    xml,
    {
      encoding: "utf8",
      flag: "w",
    },
  );

  // Atomic replacement on the same filesystem.

  try {
    fs.renameSync(
      TEMP_OUTPUT,
      OUTPUT,
    );
  } catch (error) {
    try {
      if (fs.existsSync(TEMP_OUTPUT)) {
        fs.unlinkSync(TEMP_OUTPUT);
      }
    } catch {
      // Preserve the original rename error.
    }

    throw error;
  }

  const outputSize = fs.statSync(OUTPUT).size;

  /* ------------------------------------------------------------------------ */
  /* GENERATION REPORT                                                        */
  /* ------------------------------------------------------------------------ */

  console.log("");

  console.log(
    "====================================================",
  );

  console.log(
    " ADYANTA ADVANCED SITEMAP GENERATOR",
  );

  console.log(
    "====================================================",
  );

  console.log(`Project root          : ${ROOT}`);
  console.log(`Website URL           : ${SITE_URL}`);
  console.log(`Source files scanned  : ${stats.files}`);
  console.log(`Route candidates      : ${stats.routeCandidates}`);
  console.log(`Internal link entries : ${stats.linkCandidates}`);
  console.log(`Data-driven URLs      : ${stats.dataCandidates}`);
  console.log(`Existing sitemap URLs: ${stats.existingCandidates}`);
  console.log(`Baseline public URLs  : ${stats.baselineCandidates}`);
  console.log(`Excluded candidates   : ${stats.excluded}`);
  console.log(`Duplicate candidates  : ${stats.duplicates}`);

  console.log(
    "----------------------------------------------------",
  );

  console.log(
    `TOTAL UNIQUE URLS    : ${sortedUrls.length}`,
  );

  console.log(
    `XML file size         : ${(outputSize / 1024).toFixed(2)} KB`,
  );

  console.log(
    `Output                : ${OUTPUT}`,
  );

  console.log(
    "====================================================",
  );

  /* ------------------------------------------------------------------------ */
  /* WARNINGS                                                                  */
  /* ------------------------------------------------------------------------ */

  if (stats.warnings.length > 0) {
    const uniqueWarnings = [
      ...new Set(stats.warnings),
    ];

    console.log("");
    console.log("Warnings to review:");

    for (const warning of uniqueWarnings.slice(0, 50)) {
      console.log(` - ${warning}`);
    }

    if (uniqueWarnings.length > 50) {
      console.log(
        ` - ...and ${uniqueWarnings.length - 50} more warnings`,
      );
    }
  }

  /* ------------------------------------------------------------------------ */
  /* FINAL INSTRUCTIONS                                                       */
  /* ------------------------------------------------------------------------ */

  console.log("");

  console.log("Next checks:");
  console.log("  1. Open /sitemap.xml and confirm the XML is valid.");
  console.log("  2. Check that each URL is public, canonical and returns HTTP 200.");
  console.log("  3. Submit your sitemap.xml in Google Search Console.");

  console.log("");
}

/* -------------------------------------------------------------------------- */
/* EXECUTION                                                                  */
/* -------------------------------------------------------------------------- */

try {
  main();
} catch (error) {
  try {
    if (fs.existsSync(TEMP_OUTPUT)) {
      fs.unlinkSync(TEMP_OUTPUT);
    }
  } catch {
    // Ignore temporary-file cleanup errors.
  }

  console.error("\nSitemap generation failed:");

  console.error(
    error?.stack || error,
  );

  process.exitCode = 1;
}
