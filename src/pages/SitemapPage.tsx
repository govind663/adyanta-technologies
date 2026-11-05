import { useMemo, useState, type FC } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe2,
  HelpCircle,
  Layers3,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";

import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { Input } from "@/components/ui/input";

import {
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  BLOG_ARTICLES,
  LOCATIONS_DATA,
} from "@/data/mockData";

/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const PAGE_TITLE = "Website Sitemap | ADYANTA Technologies";
const PAGE_DESCRIPTION =
  "Explore the ADYANTA Technologies website through an interactive entity-relationship sitemap. Browse company pages, software services, technology hubs, enterprise solutions, portfolio, industries, insights, locations and legal information.";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1920&auto=format&fit=crop";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const primaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-500/70 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D]";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type SitemapItem = {
  id: string;
  title: string;
  to: string;
  description?: string;
};

type SitemapSection = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: SitemapItem[];
};

type DataRecord = {
  id?: string | number;
  slug?: string;
  title?: string;
  name?: string;
  city?: string;
  state?: string;
  stateOrRegion?: string;
  country?: string;
  description?: string;
  shortDesc?: string;
  shortSummary?: string;
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function normalizeText(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim()
    : "";
}

function normalizeSearch(value: string): string {
  return value.trim().toLowerCase();
}

function getLocationState(location: DataRecord): string {
  return (
    normalizeText(location.state) ||
    normalizeText(location.stateOrRegion)
  );
}

/** Keep this URL convention aligned with LocationsPage.tsx. */
function getLocationPath(location: DataRecord): string {
  const country = normalizeText(location.country);
  const state = getLocationState(location);
  const city = normalizeText(location.city);

  if (!country || !state || !city) return "/locations";

  return `/locations/${country.toLowerCase()}/${state.toLowerCase()}/${city.toLowerCase()}`;
}

function toSitemapItems(
  data: readonly unknown[],
  basePath: string,
  fallbackPrefix: string,
): SitemapItem[] {
  return (data as readonly DataRecord[])
    .map((item, index) => {
      const title =
        normalizeText(item.title) ||
        normalizeText(item.name) ||
        normalizeText(item.city) ||
        `${fallbackPrefix} ${index + 1}`;

      const slug = normalizeText(item.slug);
      const id = normalizeText(item.id) || slug || `${fallbackPrefix}-${index + 1}`;

      return {
        id: `${fallbackPrefix.toLowerCase()}-${id}`,
        title,
        to: slug ? `${basePath}/${slug}` : basePath,
        description:
          normalizeText(item.shortSummary) ||
          normalizeText(item.shortDesc) ||
          normalizeText(item.description),
      };
    })
    .filter((item) => item.title.length > 0);
}

function getLocationItems(): SitemapItem[] {
  return (LOCATIONS_DATA as readonly DataRecord[]).map((location, index) => {
    const city = normalizeText(location.city);
    const state = getLocationState(location);
    const country = normalizeText(location.country);

    return {
      id: normalizeText(location.id) || `location-${index + 1}`,
      title: [city, state].filter(Boolean).join(", ") || `Location ${index + 1}`,
      to: getLocationPath(location),
      description:
        normalizeText(location.description) ||
        `Explore ADYANTA Technologies service coverage in ${city}${country ? `, ${country}` : ""}.`,
    };
  });
}

function matchesItem(item: SitemapItem, query: string): boolean {
  if (!query) return true;
  return `${item.title} ${item.description || ""} ${item.to}`
    .toLowerCase()
    .includes(query);
}

function filterSections(
  sections: SitemapSection[],
  query: string,
): SitemapSection[] {
  if (!query) return sections;

  return sections
    .map((section) => {
      const sectionMatches = `${section.title} ${section.description}`
        .toLowerCase()
        .includes(query);

      return {
        ...section,
        items: sectionMatches
          ? section.items
          : section.items.filter((item) => matchesItem(item, query)),
      };
    })
    .filter((section) => section.items.length > 0);
}

function getAllSectionIds(sections: SitemapSection[]): string[] {
  return sections.map((section) => section.id);
}

function countItems(sections: SitemapSection[]): number {
  return sections.reduce((total, section) => total + section.items.length, 0);
}

/* -------------------------------------------------------------------------- */
/* Static Sitemap Entries                                                     */
/* -------------------------------------------------------------------------- */

const CORPORATE_ITEMS: SitemapItem[] = [
  {
    id: "home",
    title: "Home",
    to: "/",
    description: "Explore ADYANTA Technologies and our capabilities.",
  },
  {
    id: "about",
    title: "About ADYANTA",
    to: "/about",
    description: "Learn about our company, approach and engineering expertise.",
  },
  {
    id: "contact",
    title: "Contact Us",
    to: "/contact",
    description: "Get in touch with our team.",
  },
  {
    id: "quote",
    title: "Request a Quote",
    to: "/get-a-quote",
    description: "Share your project requirements with our team.",
  },
  {
    id: "careers",
    title: "Careers",
    to: "/careers",
    description: "Explore career opportunities and openings.",
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    to: "/faq",
    description: "Find answers to common questions.",
  },
];

const TECHNOLOGY_ITEMS: SitemapItem[] = [
  {
    id: "technology-overview",
    title: "Technology Overview",
    to: "/technology",
    description: "Explore our technology capabilities.",
  },
  {
    id: "ai",
    title: "AI & Conversational Solutions",
    to: "/ai",
    description: "AI-enabled applications and conversational experiences.",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    to: "/cloud",
    description: "Cloud infrastructure, automation and DevOps.",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    to: "/cybersecurity",
    description: "Security-focused technology and engineering.",
  },
  {
    id: "erp-crm",
    title: "ERP, CRM & HRMS",
    to: "/erp-crm",
    description: "Business systems and enterprise workflows.",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    to: "/mobile-app-development",
    description: "Mobile application design and engineering.",
  },
  {
    id: "web",
    title: "Web Development",
    to: "/web-development",
    description: "Modern web applications and digital platforms.",
  },
];

const LEGAL_ITEMS: SitemapItem[] = [
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    to: "/privacy-policy",
    description: "Privacy, personal data and information handling policy.",
  },
  {
    id: "terms",
    title: "Terms of Service",
    to: "/terms",
    description: "Terms governing website access and technology services.",
  },
  {
    id: "refund-policy",
    title: "Refund & Commercial Policy",
    to: "/refund-policy",
    description: "Commercial terms, milestone payments and refunds.",
  },
  {
    id: "cookie-policy",
    title: "Cookie & Tracking Policy",
    to: "/cookie-policy",
    description: "Cookies, browser storage and website tracking information.",
  },
];

/* -------------------------------------------------------------------------- */
/* ER Diagram Entity Card                                                     */
/* -------------------------------------------------------------------------- */

type EntityCardProps = {
  section: SitemapSection;
  index: number;
  expanded: boolean;
  isSearching: boolean;
  onToggle: (id: string) => void;
};

const EntityCard: FC<EntityCardProps> = ({
  section,
  index,
  expanded,
  isSearching,
  onToggle,
}) => {
  const Icon = section.icon;
  const isOpen = expanded || isSearching;

  return (
    <article className="group relative min-w-0">
      {/* Relationship connector from the website root to this entity. */}
      <div
        aria-hidden="true"
        className="absolute -top-5 left-8 h-5 w-px bg-gradient-to-b from-amber-500/20 to-amber-500/70"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/50 hover:shadow-lg">
        {/* Entity header */}
        <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-muted/70 via-card to-amber-500/[0.06] p-4 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-amber-500/[0.07] blur-2xl"
          />

          <div className="relative flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Entity {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  1 : N
                </span>
              </div>

              <h3 className="mt-1 font-display text-base font-bold leading-snug text-foreground sm:text-lg">
                {section.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {section.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggle(section.id)}
              aria-expanded={isOpen}
              aria-controls={`entity-records-${section.id}`}
              aria-label={`${isOpen ? "Collapse" : "Expand"} ${section.title}`}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition hover:border-amber-500 hover:text-amber-600 ${focusRing}`}
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* ER fields / relationship metadata */}
        <div className="grid grid-cols-2 gap-px border-b border-border bg-border">
          <div className="bg-muted/30 px-4 py-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Primary Key
            </p>
            <p className="mt-1 font-mono text-[11px] font-semibold text-foreground">
              SECTION_ID
            </p>
          </div>
          <div className="bg-muted/30 px-4 py-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Foreign Key
            </p>
            <p className="mt-1 font-mono text-[11px] font-semibold text-foreground">
              WEBSITE_ID
            </p>
          </div>
        </div>

        {/* Child page records */}
        {isOpen && (
          <div id={`entity-records-${section.id}`}>
            <div className="flex items-center justify-between gap-3 bg-background px-4 py-3">
              <div className="flex items-center gap-2">
                <Layers3
                  className="h-3.5 w-3.5 text-amber-500"
                  aria-hidden="true"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Related Page Records
                </p>
              </div>
              <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-bold tabular-nums text-muted-foreground">
                {section.items.length} records
              </span>
            </div>

            <div className="border-t border-border px-3 pb-3 sm:px-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border/70 px-2 py-2">
                <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                  Page / Entity Name
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                  Route
                </span>
              </div>

              {section.items.map((item, itemIndex) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-dashed border-border/70 px-2 py-3 last:border-b-0"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-[9px] font-bold text-muted-foreground">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <Link
                        to={item.to}
                        className={`inline-flex max-w-full items-center gap-1 rounded-sm text-xs font-semibold leading-5 text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusRing}`}
                      >
                        <span className="truncate">{item.title}</span>
                        <ArrowUpRight
                          className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                      {item.description && (
                        <p className="mt-0.5 line-clamp-2 text-[10px] leading-4 text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <Link
                    to={item.to}
                    className={`max-w-[118px] truncate rounded-md border border-border bg-muted/40 px-2 py-1.5 font-mono text-[9px] text-muted-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600 ${focusRing}`}
                    title={item.to}
                    aria-label={`Open ${item.title} at ${item.to}`}
                  >
                    {item.to}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isOpen && (
          <button
            type="button"
            onClick={() => onToggle(section.id)}
            className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40 ${focusRing}`}
          >
            <span className="text-xs text-muted-foreground">
              Show {section.items.length} related page records
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
              View records
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        )}

        {/* Relationship footer */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/20 px-4 py-2.5">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
            SECTION_ID → PAGE_ID
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            One-to-Many
          </span>
        </div>
      </div>
    </article>
  );
};

/* -------------------------------------------------------------------------- */
/* Sitemap Page                                                               */
/* -------------------------------------------------------------------------- */

export const SitemapPage: FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "corporate",
    "services",
    "locations",
    "legal",
  ]);

  const normalizedSearch = normalizeSearch(searchQuery);

  /* ------------------------------------------------------------------------ */
  /* Dynamic Sitemap Entities                                                 */
  /* ------------------------------------------------------------------------ */

  const sections = useMemo<SitemapSection[]>(() => {
    return [
      {
        id: "corporate",
        title: "Corporate & General",
        description: "Company information and essential website pages.",
        icon: Building2,
        items: [
          ...CORPORATE_ITEMS,
          {
            id: "insights-directory",
            title: "Insights & Articles",
            to: "/insights",
            description: "Read our articles, insights and technical resources.",
          },
          {
            id: "sitemap",
            title: "Website Sitemap",
            to: "/sitemap",
            description: "Browse the website directory and page relationships.",
          },
        ],
      },
      {
        id: "technology",
        title: "Technology Hubs",
        description: "Technology platforms and engineering capabilities.",
        icon: Layers3,
        items: TECHNOLOGY_ITEMS,
      },
      {
        id: "services",
        title: "Services",
        description: "Software development and professional technology services.",
        icon: Sparkles,
        items: [
          {
            id: "services-directory",
            title: "All Services",
            to: "/services",
            description: "Browse the complete services directory.",
          },
          ...toSitemapItems(CORE_SERVICES, "/services", "Service"),
        ],
      },
      {
        id: "solutions",
        title: "Solutions",
        description: "Business applications and enterprise solution categories.",
        icon: CheckCircle2,
        items: [
          {
            id: "solutions-directory",
            title: "All Solutions",
            to: "/solutions",
            description: "Explore the solutions directory.",
          },
          ...toSitemapItems(CORE_SOLUTIONS, "/solutions", "Solution"),
        ],
      },
      {
        id: "portfolio",
        title: "Portfolio & Case Studies",
        description: "Projects, production deployments and case studies.",
        icon: FolderKanban,
        items: [
          {
            id: "portfolio-directory",
            title: "All Portfolio Projects",
            to: "/portfolio",
            description: "Browse the ADYANTA Technologies portfolio.",
          },
          ...toSitemapItems(VERIFIED_PORTFOLIO, "/portfolio", "Portfolio"),
        ],
      },
      {
        id: "industries",
        title: "Industries",
        description: "Industry-focused software engineering capabilities.",
        icon: Building2,
        items: [
          {
            id: "industries-directory",
            title: "All Industries",
            to: "/industries",
            description: "Explore all industry categories.",
          },
          ...toSitemapItems(CORE_INDUSTRIES, "/industries", "Industry"),
        ],
      },
      {
        id: "insights",
        title: "Insights & Resources",
        description: "Articles, technical resources and engineering insights.",
        icon: BookOpen,
        items: [
          {
            id: "insights-directory",
            title: "All Insights",
            to: "/insights",
            description: "Browse all published insights.",
          },
          ...toSitemapItems(BLOG_ARTICLES, "/insights", "Article"),
        ],
      },
      {
        id: "locations",
        title: "Locations & Regional Coverage",
        description: "Corporate location and city-specific service coverage.",
        icon: MapPin,
        items: [
          {
            id: "locations-directory",
            title: "All Locations",
            to: "/locations",
            description: "Explore the regional locations directory.",
          },
          ...getLocationItems(),
        ],
      },
      {
        id: "support",
        title: "Help & Support",
        description: "Customer assistance and frequently asked questions.",
        icon: HelpCircle,
        items: [
          {
            id: "support-faq",
            title: "FAQs",
            to: "/faq",
            description: "Answers to frequently asked questions.",
          },
          {
            id: "support-contact",
            title: "Contact Support",
            to: "/contact",
            description: "Reach out to our team for assistance.",
          },
          {
            id: "support-quote",
            title: "Project Enquiry",
            to: "/get-a-quote",
            description: "Share your project requirements.",
          },
        ],
      },
      {
        id: "legal",
        title: "Legal & Compliance",
        description: "Website policies and commercial information.",
        icon: ShieldCheck,
        items: LEGAL_ITEMS,
      },
    ];
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Search & Statistics                                                      */
  /* ------------------------------------------------------------------------ */

  const filteredSections = useMemo(
    () => filterSections(sections, normalizedSearch),
    [sections, normalizedSearch],
  );

  const totalLinks = useMemo(() => countItems(sections), [sections]);
  const visibleLinks = useMemo(
    () => countItems(filteredSections),
    [filteredSections],
  );

  const expandedSet = useMemo(
    () => new Set(expandedSections),
    [expandedSections],
  );

  const isSearching = normalizedSearch.length > 0;

  /* ------------------------------------------------------------------------ */
  /* Expand / Collapse Controls                                               */
  /* ------------------------------------------------------------------------ */

  const toggleSection = (sectionId: string) => {
    setExpandedSections((current) =>
      current.includes(sectionId)
        ? current.filter((id) => id !== sectionId)
        : [...current, sectionId],
    );
  };

  const expandAll = () => {
    setExpandedSections(getAllSectionIds(filteredSections));
  };

  const collapseAll = () => {
    setExpandedSections([]);
  };

  const clearSearch = () => setSearchQuery("");

  /* ------------------------------------------------------------------------ */
  /* Structured Data                                                          */
  /* ------------------------------------------------------------------------ */

  const sitemapSchema = useMemo(() => {
    const items = sections.flatMap((section) => section.items);

    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/sitemap#webpage`,
      url: `${SITE_URL}/sitemap`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "ADYANTA Technologies",
        url: SITE_URL,
      },
      about: {
        "@type": "Organization",
        name: "ADYANTA Technologies",
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        name: "ADYANTA Technologies Website Directory",
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: `${SITE_URL}${item.to}`,
        })),
      },
    };
  }, [sections]);

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* SEO Metadata */}
      <PageMeta
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonicalPath="/sitemap"
        type="website"
        ogImageAlt="ADYANTA Technologies website sitemap and entity relationship diagram"
      />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(sitemapSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumb Hero — shared design used across the website. */}
      <BreadcrumbHero
        title="Website Sitemap"
        subtitle="Explore the ADYANTA Technologies website through an interactive relationship diagram. Discover how our corporate pages, services, solutions, portfolio, locations and policies are organised."
        badge="Website Architecture"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Website Sitemap" },
        ]}
        bgImage={HERO_IMAGE}
      />

      <main id="main-content" className="flex-1">
        {/* ---------------------------------------------------------------- */}
        {/* DIRECTORY INTRODUCTION                                           */}
        {/* ---------------------------------------------------------------- */}

        <section className="border-b border-border/70 bg-background py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Entity Relationship View
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Explore Our Website Structure
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                  View the website as a connected information architecture.
                  The website is the root entity, each section is a related
                  entity, and each page is a record connected to its parent
                  section.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                    <Layers3 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Entities
                    </span>
                  </div>
                  <p className="mt-2 text-3xl font-bold tabular-nums">{sections.length + 1}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Root + Sections</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Records
                    </span>
                  </div>
                  <p className="mt-2 text-3xl font-bold tabular-nums">{totalLinks}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Navigable Pages</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* ER DIAGRAM                                                        */}
        {/* ---------------------------------------------------------------- */}

        <section
          id="sitemap-directory"
          aria-labelledby="sitemap-directory-heading"
          className="bg-muted/20 py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section header and actions */}
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Interactive Architecture
                </p>
                <h2
                  id="sitemap-directory-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Website Entity Relationship Diagram
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Expand an entity to inspect its page records and routes.
                  Search by section, page name, keyword or URL.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  className={`${secondaryButtonClass} min-h-10 px-3 py-2 text-xs ${focusRing}`}
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className={`${secondaryButtonClass} min-h-10 px-3 py-2 text-xs ${focusRing}`}
                >
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Collapse All
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search pages, services, locations, policies..."
                    aria-label="Search website sitemap"
                    className="h-12 pl-10 pr-10"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear sitemap search"
                      className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground ${focusRing}`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="shrink-0 text-sm text-muted-foreground" role="status" aria-live="polite">
                  <strong className="text-foreground">{visibleLinks}</strong>{" "}
                  {visibleLinks === 1 ? "result" : "results"}
                  {isSearching ? " found" : " available"}
                </p>
              </div>
              {isSearching && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground">
                    Matching entities are filtered and their records are shown automatically.
                  </p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className={`text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>

            {/* Root entity */}
            <div className="relative mx-auto mt-10 max-w-xl">
              <div className="overflow-hidden rounded-2xl border-2 border-amber-500/50 bg-card shadow-lg shadow-amber-500/5">
                <div className="flex items-center gap-4 bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent p-5 sm:p-6">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#071A3D] shadow-md shadow-amber-500/20">
                    <Globe2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                        Root Entity
                      </span>
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-700 dark:text-amber-400">
                        WEBSITE
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl">
                      ADYANTA Technologies
                    </h3>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {SITE_URL}
                    </p>
                  </div>
                  <Link
                    to="/"
                    aria-label="Open website homepage"
                    className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition hover:border-amber-500 hover:text-amber-600 sm:flex ${focusRing}`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-px bg-border">
                  <div className="bg-background px-5 py-3">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Primary Key</p>
                    <p className="mt-1 font-mono text-xs font-semibold text-foreground">WEBSITE_ID</p>
                  </div>
                  <div className="bg-background px-5 py-3">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Relationship</p>
                    <p className="mt-1 font-mono text-xs font-semibold text-foreground">1 : N SECTIONS</p>
                  </div>
                </div>
              </div>

              {/* Relationship connector */}
              <div className="mx-auto flex h-14 flex-col items-center" aria-hidden="true">
                <div className="h-7 w-px bg-gradient-to-b from-amber-500/70 to-amber-500/30" />
                <span className="rounded-full border border-amber-500/30 bg-background px-3 py-1 font-mono text-[9px] font-bold tracking-wider text-amber-700 shadow-sm dark:text-amber-400">
                  1 : N RELATIONSHIP
                </span>
                <div className="h-5 w-px bg-amber-500/40" />
              </div>
            </div>

            {/* Entity cards */}
            {filteredSections.length > 0 ? (
              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Related Entities
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {filteredSections.length} of {sections.length} entities
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
                  {filteredSections.map((section) => {
                    const originalIndex = sections.findIndex(
                      (item) => item.id === section.id,
                    );

                    return (
                      <EntityCard
                        key={section.id}
                        section={section}
                        index={originalIndex >= 0 ? originalIndex : 0}
                        expanded={expandedSet.has(section.id)}
                        isSearching={isSearching}
                        onToggle={toggleSection}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center" role="status" aria-live="polite">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  No Matching Entities Found
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  No pages match “{searchQuery}”. Try another keyword or clear the search.
                </p>
                <button
                  type="button"
                  onClick={clearSearch}
                  className={`${primaryButtonClass} ${focusRing} mt-6`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear Search
                </button>
              </div>
            )}

            {/* ER Diagram Legend */}
            <div className="mt-8 rounded-2xl border border-border bg-card p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">
                    Diagram Legend
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Understand the entity keys and relationships used in this website directory.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 sm:gap-5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 font-mono text-[9px] font-bold text-amber-700 dark:text-amber-400">PK</span>
                    <span className="text-xs text-muted-foreground">Primary Key</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[9px] font-bold text-foreground">FK</span>
                    <span className="text-xs text-muted-foreground">Foreign Key</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 font-mono text-[9px] font-bold text-amber-700 dark:text-amber-400">1 : N</span>
                    <span className="text-xs text-muted-foreground">One-to-Many</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    From Origin to Infinity
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Have a Project in Mind?
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                    Tell us what you are planning. ADYANTA Technologies can help you explore the right software, technology and engineering approach for your business.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link to="/get-a-quote" className={`${primaryButtonClass} ${focusRing}`}>
                    Request a Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className={`${secondaryButtonClass} ${focusRing}`}>
                    Contact Us
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SitemapPage;
