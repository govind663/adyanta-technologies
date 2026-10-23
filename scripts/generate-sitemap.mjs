#!/usr/bin/env node
/**
 * ADYANTA Advanced Sitemap Generator
 *
 * Features:
 * - Scans frontend source files for routes and internal links.
 * - Discovers data-driven service, industry, portfolio, solution,
 *   insight and location URLs.
 * - Merges existing sitemap URLs.
 * - Removes duplicates and filters non-public paths.
 * - Generates public/sitemap.xml atomically.
 *
 * Run from project root:
 *   node scripts/generate-sitemap.mjs
 *
 * Optional:
 *   SITE_URL=https://adyanta.shivshaktiequipments.com
 *   SITEMAP_INCLUDE_EXISTING=false
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.env.PROJECT_ROOT
  ? path.resolve(process.env.PROJECT_ROOT)
  : process.cwd();

const SITE_URL = new URL(
  process.env.SITE_URL ||
    "https://adyanta.shivshaktiequipments.com",
).origin;

const OUTPUT = path.join(ROOT, "public", "sitemap.xml");

const SCAN_DIRS = [
  "src",
  "app",
  "pages",
  "resources",
].map((dir) => path.join(ROOT, dir));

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

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  ".turbo",
  ".vite",
  "vendor",
  "storage",
]);

const INCLUDE_EXISTING =
  process.env.SITEMAP_INCLUDE_EXISTING !== "false";

const ADD_LASTMOD =
  process.env.SITEMAP_ADD_LASTMOD !== "false";

const TODAY = new Date().toISOString().slice(0, 10);

const stats = {
  files: 0,
  routes: 0,
  links: 0,
  data: 0,
  existing: 0,
  excluded: 0,
  duplicates: 0,
  warnings: [],
};

/* -------------------------------------------------------------------------- */
/* File Scanner                                                               */
/* -------------------------------------------------------------------------- */

function walk(dir, output = []) {
  if (!fs.existsSync(dir)) return output;

  let entries;

  try {
    entries = fs.readdirSync(dir, {
      withFileTypes: true,
    });
  } catch (error) {
    stats.warnings.push(
      `Cannot read ${dir}: ${error.message}`,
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

    const filePath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(filePath, output);
      continue;
    }

    if (
      !entry.isFile() ||
      !EXTENSIONS.has(
        path.extname(entry.name).toLowerCase(),
      )
    ) {
      continue;
    }

    try {
      const fileSize = fs.statSync(filePath).size;

      // Avoid scanning unusually large generated files.
      if (fileSize <= 2 * 1024 * 1024) {
        output.push(filePath);
      }
    } catch {
      // Ignore files that disappear during scanning.
    }
  }

  return output;
}

/* -------------------------------------------------------------------------- */
/* Source Parsing                                                             */
/* -------------------------------------------------------------------------- */

// Lightweight source scanning, not a complete TypeScript parser.
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/(^|[^:])\/\/.*$/gm, "$1 ");
}

/* -------------------------------------------------------------------------- */
/* URL Validation                                                             */
/* -------------------------------------------------------------------------- */

function clean(raw) {
  if (typeof raw !== "string") return null;

  let value = raw.trim();

  if (
    !value ||
    value.startsWith("//") ||
    /^(mailto:|tel:|javascript:|data:|blob:)/i.test(value)
  ) {
    return null;
  }

  // Accept absolute URLs only when they belong to this website.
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
    // Relative values are ambiguous and often refer to assets.
    if (
      value.startsWith("./") ||
      value.startsWith("../") ||
      !/^[\w/-]+$/.test(value)
    ) {
      return null;
    }

    value = `/${value}`;
  }

  // Query strings and fragments do not belong in the sitemap.
  value = value.split(/[?#]/, 1)[0];

  if (!value || value === "/") {
    return "/";
  }

  if (
    value.includes("\\") ||
    /[\u0000-\u001f]/.test(value)
  ) {
    return null;
  }

  let decoded;

  try {
    decoded = decodeURI(value);
  } catch {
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

  // Ignore template paths and dynamic route placeholders.
  if (/\{[^}]+\}|<[^>]+>/.test(decoded)) {
    return null;
  }

  // Exclude file URLs such as .js, .css, .png and .pdf.
  const lastSegment = segments.at(-1) || "";

  if (/\.[a-z\d]{1,8}$/i.test(lastSegment)) {
    return null;
  }

  const blockedSegments =
    /^(api|admin|administrator|login|logout|register|dashboard|auth|oauth|callback|preview|_next|assets|static|uploads|private)$/i;

  if (segments.some((segment) => blockedSegments.test(segment))) {
    return null;
  }

  // Canonicalize duplicate and trailing slashes.
  return (
    `/${segments.join("/")}`
      .replace(/\/{2,}/g, "/")
      .replace(/\/$/, "") || "/"
  );
}

function add(set, raw, kind = "unknown") {
  const url = clean(raw);

  if (!url) {
    stats.excluded++;
    return;
  }

  if (set.has(url)) {
    stats.duplicates++;
    return;
  }

  set.add(url);

  if (kind === "route") stats.routes++;
  if (kind === "link") stats.links++;
  if (kind === "data") stats.data++;
}

/* -------------------------------------------------------------------------- */
/* Frontend Route and Link Discovery                                          */
/* -------------------------------------------------------------------------- */

function scanSource(source, file, urls) {
  const text = stripComments(source);

  // React Router route declarations:
  // <Route path="/about" />
  // { path: "/about", element: ... }
  const routePatterns = [
    /\bpath\s*=\s*["'`]([^"'`]+)["'`]/g,
    /\bpath\s*:\s*["'`]([^"'`]+)["'`]/g,
  ];

  for (const regex of routePatterns) {
    let match;

    while ((match = regex.exec(text)) !== null) {
      const route = match[1].trim();

      // Dynamic parameters and wildcard routes are excluded.
      if (!/[:*()]/.test(route)) {
        add(urls, route, "route");
      }
    }
  }

  // Static navigation links and redirects.
  const linkPatterns = [
    /\b(?:href|to|url)\s*=\s*["'`]([^"'`]+)["'`]/g,
    /\b(?:href|to|url)\s*:\s*["'`]([^"'`]+)["'`]/g,
    /(?:navigate|redirect)\(\s*["'`]([^"'`]+)["'`]\s*\)/g,
    /\bwindow\.location(?:\.href)?\s*=\s*["'`]([^"'`]+)["'`]/g,
  ];

  for (const regex of linkPatterns) {
    let match;

    while ((match = regex.exec(text)) !== null) {
      add(urls, match[1], "link");
    }
  }

  // Discover additional statically written internal paths.
  const literalPath =
    /["'`]((?:\/)[a-zA-Z0-9._~!$&'()*+,;=:@%/-]*)["'`]/g;

  let match;

  while ((match = literalPath.exec(text)) !== null) {
    add(urls, match[1], "link");
  }

  if (
    /\b(?:Route|routes)\b/.test(text) &&
    !/\bpath\s*[:=]/.test(text)
  ) {
    stats.warnings.push(
      `Review possible route file: ${path.relative(ROOT, file)}`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* Data-Driven Route Discovery                                                */
/* -------------------------------------------------------------------------- */

function extractSlugs(source) {
  const result = new Set();

  const regex =
    /\bslug\s*:\s*(["'`])([^"'`]+)\1/g;

  let match;

  while ((match = regex.exec(source)) !== null) {
    const slug = match[2].trim();

    if (
      slug &&
      !slug.startsWith("/") &&
      !slug.includes("..") &&
      !/[?#\\]/.test(slug)
    ) {
      result.add(slug);
    }
  }

  return [...result];
}

function getSection(source, startMarker, endMarker = null) {
  const start = source.indexOf(startMarker);

  if (start < 0) return "";

  const contentStart = start + startMarker.length;

  if (!endMarker) {
    return source.slice(contentStart);
  }

  const end = source.indexOf(endMarker, contentStart);

  return source.slice(
    contentStart,
    end < 0 ? undefined : end,
  );
}

function addDataRoutes(urls) {
  const dataDir = path.join(ROOT, "src", "data");

  function readData(fileName) {
    const filePath = path.join(dataDir, fileName);

    return fs.existsSync(filePath)
      ? fs.readFileSync(filePath, "utf8")
      : "";
  }

  const mock = readData("mockData.ts");
  const extended = readData("extendedData.ts");

  const groups = [
    [
      extended,
      "export const ALL_22_SERVICES",
      "export const ALL_21_INDUSTRIES",
      "/services",
    ],
    [
      extended,
      "export const ALL_21_INDUSTRIES",
      null,
      "/industries",
    ],
    [
      mock,
      "export const VERIFIED_PORTFOLIO",
      "export const CORE_SERVICES",
      "/portfolio",
    ],
    [
      mock,
      "export const CORE_SOLUTIONS",
      "export const CORE_INDUSTRIES",
      "/solutions",
    ],
    [
      mock,
      "export const INSIGHTS_ARTICLES",
      "export const LOCATIONS_DATA",
      "/insights",
    ],
  ];

  for (const [source, start, end, prefix] of groups) {
    if (!source) continue;

    const section = getSection(source, start, end);

    for (const slug of extractSlugs(section)) {
      add(urls, `${prefix}/${slug}`, "data");
    }
  }

  // Build location URLs from location records.
  const locationSection = getSection(
    mock,
    "export const LOCATIONS_DATA",
    "export const CHATBOT_KNOWLEDGE_BASE",
  );

  const objectRegex = /\{([^{}]*)\}/g;

  let objectMatch;

  while ((objectMatch = objectRegex.exec(locationSection)) !== null) {
    const objectBody = objectMatch[1];

    function getValue(key) {
      const regex = new RegExp(
        `\\b${key}\\s*:\\s*(["'\x60])([^"'\x60]+)\\1`,
      );

      return objectBody.match(regex)?.[2]?.trim() || "";
    }

    const slug = getValue("slug");

    if (!slug) continue;

    let country = getValue("country");
    let state = getValue("state");
    let city = getValue("city");

    if (!country || !state || !city) {
      const parts = slug.split("-").filter(Boolean);

      country ||= parts[0] || "";
      state ||= parts[1] || "";
      city ||= parts.slice(2).join("-") || "";
    }

    if (country && state && city) {
      add(
        urls,
        `/locations/${country}/${state}/${city}`,
        "data",
      );
    } else {
      stats.warnings.push(
        `Could not construct location URL from slug: ${slug}`,
      );
    }
  }
}

/* -------------------------------------------------------------------------- */
/* Existing Sitemap Merge                                                     */
/* -------------------------------------------------------------------------- */

function addExisting(urls) {
  if (
    !INCLUDE_EXISTING ||
    !fs.existsSync(OUTPUT)
  ) {
    return;
  }

  const xml = fs.readFileSync(OUTPUT, "utf8");
  const regex = /<loc>\s*([^<]+?)\s*<\/loc>/gi;

  let match;

  while ((match = regex.exec(xml)) !== null) {
    stats.existing++;

    const value = match[1]
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'");

    add(urls, value, "existing");
  }
}

/* -------------------------------------------------------------------------- */
/* Sitemap XML                                                                */
/* -------------------------------------------------------------------------- */

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getPriority(route) {
  if (route === "/") return "1.0";

  if (
    /^\/(services|solutions|industries|portfolio|insights|locations)$/.test(
      route,
    )
  ) {
    return "0.8";
  }

  if (
    /^\/(services|solutions|industries|portfolio|insights|locations)\//.test(
      route,
    )
  ) {
    return "0.7";
  }

  if (
    /^\/(privacy-policy|terms|terms-of-service|cookie-policy|disclaimer|refund-policy)$/.test(
      route,
    )
  ) {
    return "0.3";
  }

  return "0.6";
}

function buildXml(urls) {
  const entries = urls.map((route) => {
    const fields = [
      `    <loc>${escapeXml(SITE_URL + route)}</loc>`,
    ];

    if (ADD_LASTMOD) {
      fields.push(`    <lastmod>${TODAY}</lastmod>`);
    }

    const changeFrequency =
      route === "/" || route === "/insights"
        ? "weekly"
        : "monthly";

    fields.push(
      `    <changefreq>${changeFrequency}</changefreq>`,
    );

    fields.push(
      `    <priority>${getPriority(route)}</priority>`,
    );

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
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

function main() {
  if (!fs.existsSync(ROOT)) {
    throw new Error(`Project root not found: ${ROOT}`);
  }

  const urls = new Set();

  for (const directory of SCAN_DIRS) {
    for (const file of walk(directory)) {
      stats.files++;

      try {
        const source = fs.readFileSync(file, "utf8");

        scanSource(source, file, urls);
      } catch (error) {
        stats.warnings.push(
          `Failed to scan ${file}: ${error.message}`,
        );
      }
    }
  }

  addDataRoutes(urls);
  addExisting(urls);

  // Important public pages: fallback in case they are not linked in source.
  const baseline = [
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

  for (const route of baseline) {
    add(urls, route, "route");
  }

  const sortedUrls = [...urls].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;

    return a.localeCompare(b);
  });

  fs.mkdirSync(path.dirname(OUTPUT), {
    recursive: true,
  });

  const temporaryFile = `${OUTPUT}.tmp`;

  fs.writeFileSync(
    temporaryFile,
    buildXml(sortedUrls),
    "utf8",
  );

  // Replace the old sitemap only after the new file is written.
  fs.renameSync(temporaryFile, OUTPUT);

  console.log("");
  console.log("==============================================");
  console.log(" ADYANTA ADVANCED SITEMAP GENERATOR");
  console.log("==============================================");
  console.log(`Site URL              : ${SITE_URL}`);
  console.log(`Source files scanned  : ${stats.files}`);
  console.log(`Route declarations    : ${stats.routes}`);
  console.log(`Frontend links        : ${stats.links}`);
  console.log(`Data-driven routes    : ${stats.data}`);
  console.log(`Existing sitemap URLs : ${stats.existing}`);
  console.log(`Excluded candidates   : ${stats.excluded}`);
  console.log(`Duplicate candidates  : ${stats.duplicates}`);
  console.log("----------------------------------------------");
  console.log(`TOTAL UNIQUE URLS     : ${sortedUrls.length}`);
  console.log(`Output                : ${OUTPUT}`);
  console.log("==============================================");

  if (stats.warnings.length) {
    console.log("");
    console.log("Warnings (review if relevant):");

    for (
      const warning of [...new Set(stats.warnings)].slice(0, 40)
    ) {
      console.log(` - ${warning}`);
    }

    if (stats.warnings.length > 40) {
      console.log(
        ` - ...and ${stats.warnings.length - 40} more`,
      );
    }
  }

  console.log("");
}

try {
  main();
} catch (error) {
  console.error(
    "\nSitemap generation failed:",
    error?.stack || error,
  );

  process.exitCode = 1;
}
