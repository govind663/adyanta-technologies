import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  X,
  SlidersHorizontal,
  ShieldCheck,
  Server,
  Lock,
  Target,
  Workflow,
  Code2,
  Sparkles,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const PAGE_TITLE = "Technology Stack & Software Engineering Capabilities";

const PAGE_DESCRIPTION =
  "Explore ADYANTA Technologies engineering capabilities across AI and automation, cloud infrastructure, DevOps, cybersecurity, ERP, CRM, mobile applications and modern web development. Find the right technology direction for your business project.";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const eyebrowClass =
  "text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

const primaryButtonClass =
  "min-h-11 bg-amber-500 font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const secondaryButtonClass =
  "min-h-11 border border-amber-500/70 bg-amber-500/10 font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

type TechnologyIconName =
  | "ai"
  | "cloud"
  | "security"
  | "business"
  | "mobile"
  | "web";

type TechnologyHub = {
  id: string;
  title: string;
  path: string;
  category: string;
  icon: TechnologyIconName;
  summary: string;
  stack: string[];
  keywords: string[];
};

const hubs: TechnologyHub[] = [
  {
    id: "ai-automation",
    title: "Artificial Intelligence & Automation",
    path: "/ai",
    category: "AI & Automation",
    icon: "ai",
    summary:
      "AI assistants, retrieval-based knowledge systems, conversational interfaces, document processing and workflow automation for practical enterprise use cases.",
    stack: [
      "Python",
      "OpenAI APIs",
      "Gemini APIs",
      "Vector Embeddings",
      "FastAPI",
      "Laravel Gateway",
    ],
    keywords: [
      "AI development",
      "AI automation",
      "Chatbot development",
      "RAG",
      "Document AI",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    path: "/cloud",
    category: "Cloud & Infrastructure",
    icon: "cloud",
    summary:
      "Linux-based application infrastructure, CI/CD workflows, containerized deployments, reverse proxies, caching, monitoring and disaster-recovery planning.",
    stack: [
      "Ubuntu Linux",
      "Docker",
      "Nginx",
      "AWS",
      "DigitalOcean",
      "GitHub Actions",
      "Redis",
    ],
    keywords: [
      "Cloud infrastructure",
      "DevOps",
      "Docker",
      "Linux",
      "CI/CD",
      "Nginx",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Application Hardening",
    path: "/cybersecurity",
    category: "Security",
    icon: "security",
    summary:
      "Application security architecture covering secure authentication, access control, vulnerability review, configuration hardening and security-conscious deployment.",
    stack: ["OWASP", "OWASP ZAP", "Argon2id", "Fail2ban", "TLS", "RBAC"],
    keywords: [
      "Cybersecurity",
      "Application security",
      "OWASP",
      "Secure software",
      "RBAC",
    ],
  },
  {
    id: "erp-crm",
    title: "ERP, CRM & Business Systems",
    path: "/erp-crm",
    category: "Business Systems",
    icon: "business",
    summary:
      "Custom business platforms combining operational workflows, inventory, sales pipelines, workforce management, reporting and business intelligence.",
    stack: [
      "Laravel",
      "MySQL",
      "React",
      "REST APIs",
      "PDF Engines",
      "Recharts",
    ],
    keywords: [
      "ERP development",
      "CRM development",
      "Business software",
      "Workflow automation",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    path: "/mobile-app-development",
    category: "Application Development",
    icon: "mobile",
    summary:
      "Modern Android and iOS applications with API integrations, local storage, offline-first workflows, notifications and device-level capabilities.",
    stack: [
      "React Native",
      "TypeScript",
      "Expo",
      "SQLite",
      "Firebase",
      "REST APIs",
    ],
    keywords: [
      "Mobile app development",
      "React Native",
      "Android",
      "iOS",
      "TypeScript",
    ],
  },
  {
    id: "web-development",
    title: "Modern Web Development",
    path: "/web-development",
    category: "Application Development",
    icon: "web",
    summary:
      "Responsive enterprise websites and web applications with modern frontend architecture, API integration, technical SEO, structured data and performance optimization.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "REST APIs",
      "GraphQL",
    ],
    keywords: [
      "Web development",
      "React development",
      "TypeScript",
      "Technical SEO",
      "Web applications",
    ],
  },
];

/** Purpose-built inline SVG illustrations for the six technology domains. */
const TechnologyHubIcon: React.FC<{
  type: TechnologyIconName;
  className?: string;
}> = ({ type, className = "h-8 w-8" }) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...common}
    >
      {type === "ai" && (
        <>
          <rect x="17" y="17" width="30" height="30" rx="8" />
          <path d="M25 27h14M25 33h9M25 39h12" />
          <path d="M32 8v9M32 47v9M8 32h9M47 32h9M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6" />
          <circle cx="43" cy="21" r="3" />
        </>
      )}

      {type === "cloud" && (
        <>
          <path d="M19 39h27a9 9 0 0 0 1-18 15 15 0 0 0-28-2 10 10 0 0 0 0 20Z" />
          <rect x="22" y="40" width="20" height="12" rx="3" />
          <path d="M27 45h10M27 49h6M32 40v-5" />
        </>
      )}

      {type === "security" && (
        <>
          <path d="M32 7 50 14v14c0 12-7.5 21-18 28C21.5 49 14 40 14 28V14L32 7Z" />
          <rect x="24" y="27" width="16" height="13" rx="3" />
          <path d="M28 27v-4a4 4 0 0 1 8 0v4M32 32v3" />
        </>
      )}

      {type === "business" && (
        <>
          <ellipse cx="32" cy="15" rx="17" ry="7" />
          <path d="M15 15v10c0 4 7.6 7 17 7s17-3 17-7V15M15 25v10c0 4 7.6 7 17 7 3 0 5.8-.3 8.2-.9M15 35v10c0 4 7.6 7 17 7" />
          <path d="M43 39v13M37 45h12" />
        </>
      )}

      {type === "mobile" && (
        <>
          <rect x="20" y="7" width="24" height="50" rx="5" />
          <path d="M27 13h10M29 49h6" />
          <circle cx="32" cy="43" r="1.5" />
          <path d="M26 23h12M26 29h12M26 35h7" />
        </>
      )}

      {type === "web" && (
        <>
          <circle cx="32" cy="32" r="23" />
          <path d="M9 32h46M32 9c7 7 11 14.5 11 23S39 48 32 55M32 9c-7 7-11 14.5-11 23s4 16 11 23" />
          <path d="M14 20h36M14 44h36" />
        </>
      )}
    </svg>
  );
};

export const TechnologyHubPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(hubs.map((hub) => hub.category)))],
    [],
  );

  const filteredHubs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return hubs.filter((hub) => {
      const matchesCategory =
        activeCategory === "All" || hub.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        hub.title,
        hub.category,
        hub.summary,
        ...hub.stack,
        ...hub.keywords,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  const technologySchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/technology#technology-page`,
      url: `${SITE_URL}/technology`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "ADYANTA Technologies",
      },
      about: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        "@id": `${SITE_URL}/technology#technology-list`,
        name: "ADYANTA Technologies Engineering Technology Hubs",
        numberOfItems: hubs.length,
        itemListElement: hubs.map((hub, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: hub.title,
          url: `${SITE_URL}${hub.path}`,
        })),
      },
    }),
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonicalPath="/technology"
        type="website"
        ogImageAlt="ADYANTA Technologies software engineering and technology capabilities"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(technologySchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <BreadcrumbHero
          title="Technology Ecosystem & Engineering Competencies"
          subtitle="Explore the technologies and engineering capabilities ADYANTA uses to plan, build, secure and support business applications—from AI-enabled workflows to cloud infrastructure and modern web platforms."
          badge="Engineering Architecture"
          breadcrumbs={[{ label: "Technology" }]}
          bgImage={HERO_IMAGE}
        />

        {/* Technology hubs */}
        <section
          aria-labelledby="technology-hubs-heading"
          className="bg-background py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-9 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="max-w-3xl space-y-3 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Technology Domains</span>
                </div>

                <h1
                  id="technology-hubs-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Explore Our Engineering Technology Hubs
                </h1>

                <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Find the technology area that matches your project. Each hub
                  explains its focus, common tools and the type of business
                  application or engineering challenge it can support.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 lg:col-span-4 lg:gap-3">
                {[
                  { value: "06", label: "Technology hubs" },
                  { value: "API", label: "Connected systems" },
                  { value: "360°", label: "Engineering view" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-card px-3 py-4 text-center sm:px-4"
                  >
                    <p className="font-display text-xl font-bold text-amber-600 dark:text-amber-400 sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-muted-foreground sm:text-xs">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Search and category filters */}
            <section
              aria-label="Search and filter technology hubs"
              className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <label
                    htmlFor="technology-search"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Find a technology or capability
                  </label>

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="technology-search"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search React, AWS, Laravel, AI..."
                      className="h-11 pl-10 pr-10"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear technology search"
                        className={`absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${focusRing}`}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Search hub names, descriptions, keywords or technology stacks.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="mb-2 flex items-center gap-2">
                    <SlidersHorizontal
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-foreground">
                      Filter by area
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => {
                      const active = activeCategory === category;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setActiveCategory(category)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${focusRing} ${
                            active
                              ? "bg-amber-500 text-[#071A3D]"
                              : "border border-border bg-background text-muted-foreground hover:border-amber-500/60 hover:text-foreground"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Results count */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm text-muted-foreground">
                Showing <strong className="text-foreground">{filteredHubs.length}</strong>{" "}
                of <strong className="text-foreground">{hubs.length}</strong> technology hubs
              </p>

              {(searchQuery || activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 transition-colors hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>

            {/* Technology cards */}
            {filteredHubs.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredHubs.map((hub) => (
                  <article
                    key={hub.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
                    aria-labelledby={`${hub.id}-heading`}
                  >
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/15 to-amber-500/5 text-amber-600 transition-transform duration-200 group-hover:scale-105 dark:text-amber-400">
                          <TechnologyHubIcon type={hub.icon} className="h-9 w-9" />
                        </div>

                        <span className="max-w-[65%] rounded-full border border-border bg-muted px-3 py-1.5 text-right text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          {hub.category}
                        </span>
                      </div>

                      <div className="mt-5 space-y-3">
                        <h2
                          id={`${hub.id}-heading`}
                          className="font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400"
                        >
                          <Link
                            to={hub.path}
                            className={`rounded-sm ${focusRing}`}
                            aria-label={`Explore ${hub.title} at ADYANTA Technologies`}
                          >
                            {hub.title}
                          </Link>
                        </h2>

                        <p className="text-sm leading-7 text-muted-foreground">
                          {hub.summary}
                        </p>
                      </div>

                      <div className="mt-5 rounded-xl border border-border/70 bg-muted/30 p-4">
                        <div className="mb-3 flex items-center gap-2">
                          <Server
                            className="h-4 w-4 text-amber-500"
                            aria-hidden="true"
                          />
                          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                            Technology Stack
                          </h3>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {hub.stack.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md border border-border/70 bg-background px-2.5 py-1 font-mono text-[10px] text-foreground/80"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Common focus areas
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                          {hub.keywords.slice(0, 4).map((keyword) => (
                            <span
                              key={keyword}
                              className="text-[11px] leading-5 text-muted-foreground"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border bg-muted/20 p-4 sm:px-6">
                      <Button asChild className={`w-full justify-between ${primaryButtonClass}`}>
                        <Link to={hub.path}>
                          <span>Explore Technology Hub</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div
                className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center sm:py-16"
                role="status"
                aria-live="polite"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-foreground">
                  No matching technology hubs found
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-muted-foreground">
                  Try another technology name or select a different category.
                  You can also contact our team to discuss a technology need
                  that is not listed here.
                </p>
                <Button
                  type="button"
                  onClick={clearFilters}
                  variant="outline"
                  className={`mt-6 ${secondaryButtonClass}`}
                >
                  <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                  Clear Search and Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Engineering approach */}
        <section
          aria-labelledby="engineering-approach-heading"
          className="border-y border-border bg-muted/20 py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Engineering Approach</span>
                </div>

                <h2
                  id="engineering-approach-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Technology Choices Built Around Your Project
                </h2>

                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Technology selection should follow the application's
                  business requirements, integration landscape, security model
                  and operational constraints. ADYANTA focuses on modular,
                  maintainable technology choices so systems can evolve with
                  the organization.
                </p>

                <div className="space-y-4">
                  {[
                    "Backend frameworks selected for structured business logic, APIs, authentication, queues and database-driven applications.",
                    "Modern frontend frameworks for responsive interfaces, reusable components and API-connected applications.",
                    "Deployment technologies selected for reliable hosting, automation, observability, caching and infrastructure management.",
                    "Security-conscious development practices across authentication, authorization, configuration and application lifecycle management.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Technology Priorities
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Practical considerations across application architecture
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      "Maintainability",
                      "Application Security",
                      "Performance",
                      "Scalability",
                      "API Integration",
                      "Data Integrity",
                      "Accessibility",
                      "Technical SEO",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/30 p-3"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-foreground">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project discovery steps */}
        <section
          aria-labelledby="technology-discovery-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrowClass}>A Practical Starting Point</p>
              <h2
                id="technology-discovery-heading"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Start with the Requirement, Then Choose the Technology
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                A suitable technical approach begins with understanding the
                business problem, users and existing systems—not with choosing
                tools in isolation.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Understand the workflow",
                  description:
                    "Discuss the current process, user roles, pain points and outcomes your organization expects.",
                  icon: Target,
                },
                {
                  number: "02",
                  title: "Review systems and constraints",
                  description:
                    "Identify integrations, data requirements, security needs, infrastructure and operational limits.",
                  icon: Workflow,
                },
                {
                  number: "03",
                  title: "Define a suitable approach",
                  description:
                    "Map the relevant capabilities, implementation priorities and practical next steps for the project.",
                  icon: Sparkles,
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.number}
                    className="rounded-xl border border-border bg-card p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                        {step.number}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Internal resources */}
        <section
          aria-labelledby="technology-resources-heading"
          className="border-t border-border/70 bg-muted/20 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
              <div className="space-y-3">
                <span className={eyebrowClass}>Explore More</span>

                <h2
                  id="technology-resources-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Explore ADYANTA Software Engineering Capabilities
                </h2>

                <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                  Explore related service areas, industry solutions and project
                  examples to understand how ADYANTA Technologies approaches
                  software development and digital transformation.
                </p>
              </div>

              <nav
                aria-label="ADYANTA technology related resources"
                className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
              >
                {[
                  {
                    title: "Software Development Services",
                    path: "/services",
                  },
                  { title: "Web Development", path: "/web-development" },
                  {
                    title: "Mobile App Development",
                    path: "/mobile-app-development",
                  },
                  { title: "AI & Automation", path: "/ai" },
                  { title: "Cloud & DevOps", path: "/cloud" },
                  { title: "Cybersecurity", path: "/cybersecurity" },
                  { title: "ERP & CRM", path: "/erp-crm" },
                  { title: "Verified Portfolio", path: "/portfolio" },
                  { title: "Get a Quote", path: "/get-a-quote" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border/70 bg-background px-3.5 py-3 text-xs font-semibold text-foreground transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                  >
                    <span>{item.title}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          aria-labelledby="technology-cta-heading"
          className="border-t border-border/70 bg-card py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Plan Your Technology Direction
            </span>

            <h2
              id="technology-cta-heading"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Have a Business or Software Project in Mind?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell us what you want to build, improve, integrate or automate.
              ADYANTA Technologies can discuss the relevant capabilities and a
              practical technical direction based on your requirements.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className={primaryButtonClass}>
                <Link to="/get-a-quote">
                  Discuss Your Project
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className={secondaryButtonClass}
              >
                <Link to="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TechnologyHubPage;
