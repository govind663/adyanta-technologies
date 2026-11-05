
import React, { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  // CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Filter,
  Handshake,
  Search,
  // ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { VERIFIED_PORTFOLIO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

const CATEGORIES = [
  "All",
  "Government & Municipal",
  "Industrial & Engineering",
  "Real Estate & Infrastructure",
  "Corporate",
] as const;

const cleanText = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase();

const makePortfolioUrl = (
  slug: string,
): string => `${SITE_URL}/portfolio/${slug}`;

const makePageUrl = (
  page: number,
  query: string,
  category: string,
): string => {
  const params = new URLSearchParams();

  if (query.trim()) params.set("q", query.trim());

  if (category !== "All") {
    params.set("category", category);
  }

  if (page > 1) params.set("page", String(page));

  const search = params.toString();

  return `/portfolio${search ? `?${search}` : ""}`;
};

const safePageNumber = (value: string | null): number => {
  if (!value || !/^\d+$/.test(value)) return 1;

  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0
    ? page
    : 1;
};

export const PortfolioIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL is the single source of truth for filter state.
  const searchQuery = searchParams.get("q") ?? "";
  const requestedCategory = searchParams.get("category") ?? "All";
  const requestedPage = safePageNumber(searchParams.get("page"));

  const activeCategory = (
    CATEGORIES as readonly string[]
  ).includes(requestedCategory)
    ? requestedCategory
    : "All";

  const normalizedSearch = normalize(searchQuery);

  const portfolio = useMemo(
    () =>
      VERIFIED_PORTFOLIO.filter(
        (item) =>
          cleanText(item.name) &&
          cleanText(item.slug),
      ),
    [],
  );

  const filteredPortfolio = useMemo(() => {
    return portfolio.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      const searchableContent = [
        item.name,
        item.client,
        item.category,
        item.shortSummary,
        ...(item.technologies ?? []),
      ]
        .map(cleanText)
        .filter(Boolean)
        .join(" ");

      return normalize(searchableContent).includes(
        normalizedSearch,
      );
    });
  }, [portfolio, activeCategory, normalizedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPortfolio.length / ITEMS_PER_PAGE),
  );

  const currentPage = Math.min(requestedPage, totalPages);

  // Normalize invalid categories and out-of-range page URLs.
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    let changed = false;

    if (
      requestedCategory !== "All" &&
      activeCategory !== requestedCategory
    ) {
      if (activeCategory === "All") {
        params.delete("category");
      } else {
        params.set("category", activeCategory);
      }

      changed = true;
    }

    if (requestedPage !== currentPage) {
      if (currentPage === 1) {
        params.delete("page");
      } else {
        params.set("page", String(currentPage));
      }

      changed = true;
    }

    if (changed) {
      setSearchParams(params, { replace: true });
    }
  }, [
    searchParams,
    setSearchParams,
    requestedCategory,
    activeCategory,
    requestedPage,
    currentPage,
  ]);

  const paginatedPortfolio = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredPortfolio.slice(
      start,
      start + ITEMS_PER_PAGE,
    );
  }, [filteredPortfolio, currentPage]);

  const updateUrl = (
    next: {
      q?: string;
      category?: string;
      page?: number;
    },
    replace = true,
  ) => {
    const nextQuery =
      next.q !== undefined ? next.q : searchQuery;

    const nextCategory =
      next.category !== undefined
        ? next.category
        : activeCategory;

    const nextPage =
      next.page !== undefined
        ? next.page
        : currentPage;

    const nextUrl = makePageUrl(
      nextPage,
      nextQuery,
      nextCategory,
    );

    setSearchParams(
      new URLSearchParams(nextUrl.split("?")[1] ?? ""),
      { replace },
    );
  };

  const handleSearch = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    updateUrl(
      {
        q: event.target.value,
        page: 1,
      },
      true,
    );
  };

  const handleCategory = (category: string) => {
    updateUrl(
      {
        category,
        page: 1,
      },
      false,
    );
  };

  const goToPage = (page: number) => {
    const safePage = Math.max(
      1,
      Math.min(page, totalPages),
    );

    updateUrl({ page: safePage }, false);

    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: false });
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    activeCategory !== "All";

  const portfolioSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/portfolio#collection`,
      url: `${SITE_URL}/portfolio`,
      name: "Software Development Portfolio | Adyanta Technologies",
      description:
        "Explore software development projects and case studies from Adyanta Technologies Pvt. Ltd.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@type": "ItemList",
        "@id": `${SITE_URL}/portfolio#portfolio-list`,
        name: "Adyanta Technologies Portfolio",
        numberOfItems: portfolio.length,
        itemListElement: portfolio.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: cleanText(item.name),
          url: makePortfolioUrl(item.slug),
        })),
      },
    }),
    [portfolio],
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title="Software Development Portfolio & Case Studies"
        description="Explore ADYANTA Technologies software development projects, web applications, integrations and engineering capabilities. Discuss a project or technology partnership with our team."
        canonicalPath="/portfolio"
        type="website"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        <BreadcrumbHero
          title="Software Projects. Practical Engineering."
          subtitle="Explore our project work, technical capabilities and software delivery experience. Looking for a dependable development partner? Let's discuss your requirements."
          badge={`${portfolio.length} Portfolio ${portfolio.length === 1 ? "Project" : "Projects"}`}
          breadcrumbs={[{ label: "Portfolio" }]}
          bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
        />

        {/* INTRO */}
        <section
          aria-labelledby="portfolio-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Code2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Our Work & Capabilities
                </div>

                <h1
                  id="portfolio-heading"
                  className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
                >
                  Software Development Portfolio
                </h1>

                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Review our available projects, technologies and
                  implementation experience. Whether you need a
                  development team, project support or a technology
                  partner, use our portfolio to start a focused
                  conversation.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600 dark:text-amber-400">
                    <Handshake
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-lg font-bold">
                      Need a Development Partner?
                    </h2>

                    <p className="text-sm leading-6 text-muted-foreground">
                      Discuss white-label development, subcontracting
                      or ongoing software delivery support.
                    </p>

                    <Button
                      asChild
                      className="mt-1 bg-amber-500 font-semibold text-[#071A3D] shadow-sm transition-colors hover:bg-amber-600"
                    >
                      <Link to="/contact">
                        Discuss a Partnership
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* SEARCH & FILTERS */}
            <section
              aria-labelledby="portfolio-filter-heading"
              className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="portfolio-filter-heading"
                  className="font-display text-lg font-bold"
                >
                  Find a Relevant Project
                </h2>

                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <X
                      className="mr-2 h-4 w-4"
                      aria-hidden="true"
                    />
                    Clear filters
                  </Button>
                )}
              </div>

              <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
                <div className="space-y-2">
                  <label
                    htmlFor="portfolio-search"
                    className="text-sm font-semibold"
                  >
                    Search projects
                  </label>

                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <Input
                      id="portfolio-search"
                      name="q"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={handleSearch}
                      placeholder="Project, client, category or technology..."
                      className="h-11 pl-9 pr-10"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() =>
                          updateUrl({ q: "", page: 1 })
                        }
                        className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-muted-foreground transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-slate-800 dark:hover:bg-slate-700"
                        aria-label="Clear search"
                      >
                        <X
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Filter
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  Filter by category
                </div>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Portfolio categories"
              >
                {CATEGORIES.map((category) => {
                  const selected = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategory(category)}
                      aria-pressed={selected}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                        selected
                          ? "border-amber-500 bg-amber-500 text-[#071A3D]"
                          : "border-border bg-background text-muted-foreground hover:border-amber-500/60 hover:text-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* RESULTS */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {paginatedPortfolio.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredPortfolio.length}
                </strong>{" "}
                {filteredPortfolio.length === 1
                  ? "project"
                  : "projects"}
                {activeCategory !== "All"
                  ? ` in ${activeCategory}`
                  : ""}
                {searchQuery.trim()
                  ? ` matching "${searchQuery.trim()}"`
                  : ""}
              </p>

              {totalPages > 1 && (
                <span className="text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </span>
              )}
            </div>

            {/* PROJECT GRID */}
            {paginatedPortfolio.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {paginatedPortfolio.map((item) => {
                  const technologies = (
                    item.technologies ?? []
                  )
                    .map(cleanText)
                    .filter(Boolean);

                  return (
                    <article
                      key={item.id}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl"
                    >
                      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground/80">
                            {cleanText(item.category) || "Software"}
                          </span>

                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <BriefcaseBusiness
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Project
                          </span>
                        </div>

                        <div className="my-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                          <Code2
                            className="h-6 w-6"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="space-y-3">
                          <h2 className="font-display text-xl font-bold leading-snug">
                            <Link
                              to={`/portfolio/${item.slug}`}
                              className="rounded-sm transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                            >
                              {item.name}
                            </Link>
                          </h2>

                          {cleanText(item.client) && (
                            <p className="text-sm text-muted-foreground">
                              <span className="font-semibold text-foreground">
                                Client:
                              </span>{" "}
                              {item.client}
                            </p>
                          )}

                          <p className="text-sm leading-6 text-muted-foreground">
                            {cleanText(item.shortSummary) ||
                              "Explore the project details and implementation scope."}
                          </p>
                        </div>

                        {technologies.length > 0 && (
                          <div className="mt-5 border-t border-border pt-4">
                            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground/80">
                              Technology Stack
                            </h3>

                            <div className="flex flex-wrap gap-2">
                              {technologies.slice(0, 5).map((technology) => (
                                <span
                                  key={technology}
                                  className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
                                >
                                  {technology}
                                </span>
                              ))}

                              {technologies.length > 5 && (
                                <span className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                                  +{technologies.length - 5} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        <div className="mt-auto space-y-3 pt-6">
                          <Button
                            asChild
                            className="w-full justify-between bg-amber-500 font-semibold text-[#071A3D] shadow-sm transition-colors hover:bg-amber-600"
                          >
                            <Link
                              to={`/portfolio/${item.slug}`}
                              aria-label={`View case study: ${item.name}`}
                            >
                              View Project Details
                              <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </Link>
                          </Button>

                          {cleanText(item.liveUrl) && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open live website for ${item.name} in a new tab`}
                              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            >
                              View Live Website
                              <ExternalLink
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                <Search
                  className="mx-auto mb-4 h-10 w-10 text-muted-foreground/60"
                  aria-hidden="true"
                />

                <h2 className="font-display text-xl font-bold">
                  No Matching Projects
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Try a different keyword or category. You can also
                  contact our team to discuss a project similar to
                  your requirements.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearFilters}
                    className="border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    Reset Filters
                  </Button>

                  <Button
                    asChild
                    className="bg-amber-500 text-[#071A3D] shadow-sm transition-colors hover:bg-amber-600"
                  >
                    <Link to="/contact">
                      Discuss Your Project
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <nav
                aria-label="Portfolio pages"
                className="flex flex-wrap items-center justify-center gap-2 border-t border-border pt-8"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage <= 1}
                  onClick={() => goToPage(currentPage - 1)}
                  aria-label="Previous page"
                  className="border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <ChevronLeft
                    className="mr-1 h-4 w-4"
                    aria-hidden="true"
                  />
                  Previous
                </Button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <Button
                    key={page}
                    type="button"
                    variant={
                      page === currentPage ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => goToPage(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={
                      page === currentPage ? "page" : undefined
                    }
                    className={
                      page === currentPage
                        ? "bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                        : "border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    }
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  aria-label="Next page"
                  className="border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  Next
                  <ChevronRight
                    className="ml-1 h-4 w-4"
                    aria-hidden="true"
                  />
                </Button>
              </nav>
            )}

            {/* CAPABILITIES */}
            <section
              aria-labelledby="portfolio-capabilities-heading"
              className="border-t border-border pt-12"
            >
              <div className="max-w-3xl space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Engineering Capabilities
                </span>

                <h2
                  id="portfolio-capabilities-heading"
                  className="font-display text-2xl font-bold sm:text-3xl"
                >
                  Looking for a Reliable Software Delivery Partner?
                </h2>

                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Adyanta Technologies works toward helping businesses
                  and technology partners with software development,
                  web applications, integrations and ongoing technical
                  delivery. Share your requirements to discuss the
                  right scope, delivery model and next steps.
                </p>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-5">
                  <Code2
                    className="mb-3 h-6 w-6 text-amber-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold">
                    Software Development
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Discuss web applications, custom development and
                    scoped implementation work.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                  <Handshake
                    className="mb-3 h-6 w-6 text-amber-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold">
                    Strategic Partnerships
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Explore white-label delivery, subcontracting and
                    additional engineering capacity.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                  <Sparkles
                    className="mb-3 h-6 w-6 text-amber-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold">
                    Ongoing Technical Support
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Discuss maintenance, improvements and ongoing
                    project support.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-amber-500 font-semibold text-[#071A3D] shadow-sm transition-colors hover:bg-amber-600"
                >
                  <Link to="/contact">
                    Start a Conversation
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <Link to="/services">
                    Explore Services
                    <ArrowUpRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </section>

            {/* RELATED LINKS */}
            <nav
              aria-label="Related resources"
              className="border-t border-border pt-8"
            >
              <h2 className="mb-4 font-display text-lg font-bold">
                Explore More
              </h2>

              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Services", to: "/services" },
                  { label: "Technology", to: "/technology" },
                  { label: "Industries", to: "/industries" },
                  { label: "Solutions", to: "/solutions" },
                  { label: "Insights", to: "/insights" },
                  { label: "Contact", to: "/contact" },
                ].map((resource) => (
                  <Link
                    key={resource.to}
                    to={resource.to}
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    {resource.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PortfolioIndexPage;
