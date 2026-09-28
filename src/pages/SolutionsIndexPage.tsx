import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { CORE_SOLUTIONS } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

export const SolutionsIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");

  const initialPage =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const [currentPage, setCurrentPage] =
    useState(initialPage);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState("All");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        CORE_SOLUTIONS.map(
          (solution) => solution.category,
        ),
      ),
    );

    return ["All", ...uniqueCategories];
  }, []);

  const normalizedSearch = searchQuery
    .trim()
    .toLowerCase();

  const filteredSolutions = useMemo(() => {
    return CORE_SOLUTIONS.filter((solution) => {
      const matchesCategory =
        activeCategory === "All" ||
        solution.category === activeCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableContent = [
        solution.title,
        solution.category,
        solution.overview,
        solution.targetAudience,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        searchableContent.includes(normalizedSearch)
      );
    });
  }, [activeCategory, normalizedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredSolutions.length / ITEMS_PER_PAGE,
    ),
  );

  useEffect(() => {
    const safePage = Math.min(
      currentPage,
      totalPages,
    );

    if (safePage !== currentPage) {
      setCurrentPage(safePage);

      setSearchParams(
        safePage === 1
          ? {}
          : { page: String(safePage) },
        {
          replace: true,
        },
      );
    }
  }, [
    currentPage,
    totalPages,
    setSearchParams,
  ]);

  const paginatedSolutions = useMemo(() => {
    const startIndex =
      (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredSolutions.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredSolutions]);

  const goToPage = (page: number) => {
    const safePage = Math.max(
      1,
      Math.min(page, totalPages),
    );

    setCurrentPage(safePage);

    setSearchParams(
      safePage === 1
        ? {}
        : { page: String(safePage) },
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const handleCategoryChange = (
    category: string,
  ) => {
    setActiveCategory(category);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const getPageUrl = (page: number) => {
    if (page <= 1) {
      return "/solutions";
    }

    return `/solutions?page=${page}`;
  };

  const solutionsSchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/solutions#collection`,
    url: `${SITE_URL}/solutions`,
    name: "Enterprise Solutions & Architectural Frameworks | ADYANTA Technologies",
    description:
      "Explore ADYANTA Technologies enterprise solution frameworks for e-governance, workflow automation, industrial B2B commerce, business applications and digital transformation.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${SITE_URL}/solutions#solution-list`,
      name: "ADYANTA Technologies Enterprise Solutions",
      numberOfItems: CORE_SOLUTIONS.length,
      itemListElement: CORE_SOLUTIONS.map(
        (solution, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: solution.title,
          url: `${SITE_URL}/solutions/${solution.slug}`,
        }),
      ),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Enterprise Solutions & Architecture Frameworks"
        description="Explore ADYANTA Technologies enterprise software solutions for e-governance, workflow automation, industrial B2B commerce, business systems and digital transformation."
        canonicalPath="/solutions"
        schemaData={solutionsSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Enterprise Solution Frameworks"
          subtitle="Integrated architectures that eliminate operational bottlenecks, enforce compliance, and digitize mission-critical enterprise and government workflows."
          badge="Enterprise Architectural Blueprints"
          breadcrumbs={[{ label: "Solutions" }]}
          bgImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop"
        />

        {/* INTRO + SEARCH + FILTER */}
        <section
          aria-labelledby="solutions-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                <span>
                  Enterprise Solution Engineering
                </span>
              </div>

              <h1
                id="solutions-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Enterprise Software Solutions &amp;
                Architectural Frameworks
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                ADYANTA Technologies designs structured digital
                solution architectures for government, enterprise
                and industrial organizations. Explore solution
                frameworks covering e-governance, workflow
                automation, business systems, industrial B2B
                platforms and digital transformation.
              </p>
            </div>

            {/* SEARCH & FILTER */}
            <section
              aria-labelledby="solutions-filter-heading"
              className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <h2
                id="solutions-filter-heading"
                className="sr-only"
              >
                Search and filter enterprise solutions
              </h2>

              {/* Search */}
              <div className="space-y-2">
                <label
                  htmlFor="solution-search"
                  className="text-xs font-semibold text-foreground"
                >
                  Search Solutions
                </label>

                <div
                  className="relative"
                  role="search"
                  aria-label="Search enterprise solutions"
                >
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <Input
                    id="solution-search"
                    name="solution-search"
                    type="search"
                    inputMode="search"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search e-governance, automation, B2B, ERP..."
                    className="h-11 pl-9 pr-10 text-sm"
                    aria-label="Search enterprise solutions"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                      aria-label="Clear solution search"
                      title="Clear search"
                    >
                      <X
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Filter
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-semibold text-foreground">
                    Filter by Solution Category
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
                  aria-label="Solution categories"
                >
                  {categories.map((category) => {
                    const isActive =
                      activeCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() =>
                          handleCategoryChange(category)
                        }
                        aria-pressed={isActive}
                        className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                          isActive
                            ? "bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20"
                            : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* RESULTS STATUS */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-xs text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {paginatedSolutions.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredSolutions.length}
                </strong>{" "}
                solution{" "}
                {filteredSolutions.length === 1
                  ? "framework"
                  : "frameworks"}
                {activeCategory !== "All"
                  ? ` in ${activeCategory}`
                  : ""}
                {searchQuery.trim()
                  ? ` matching "${searchQuery.trim()}"`
                  : ""}
                .
              </p>

              {(searchQuery ||
                activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                >
                  Clear All Filters
                </button>
              )}
            </div>

            {/* SOLUTION GRID */}
            {paginatedSolutions.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {paginatedSolutions.map(
                  (solution) => (
                    <article
                      key={solution.id}
                      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="rounded bg-muted px-2.5 py-1 font-medium text-foreground/80">
                            {solution.category}
                          </span>

                          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />

                            Solution Framework
                          </span>
                        </div>

                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        >
                          <Layers className="h-6 w-6" />
                        </div>

                        <div className="space-y-2">
                          <h2 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            <Link
                              to={`/solutions/${solution.slug}`}
                              aria-label={`Explore ${solution.title} solution architecture`}
                            >
                              {solution.title}
                            </Link>
                          </h2>

                          <p className="line-clamp-4 text-xs leading-relaxed text-muted-foreground">
                            {solution.overview}
                          </p>
                        </div>

                        <div className="border-t border-border/50 pt-3">
                          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-foreground">
                            Target Audience
                          </span>

                          <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                            {solution.targetAudience}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-border/50 pt-6">
                        <Button
                          asChild
                          variant="outline"
                          className="w-full justify-between"
                        >
                          <Link
                            to={`/solutions/${solution.slug}`}
                            aria-label={`View ${solution.title} details`}
                          >
                            <span>
                              Explore Architecture
                            </span>

                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </div>
                    </article>
                  ),
                )}
              </div>
            ) : (
              /* EMPTY STATE */
              <div
                className="rounded-2xl border border-border bg-card py-20 text-center shadow-sm"
                role="status"
                aria-live="polite"
              >
                <Search
                  className="mx-auto mb-4 h-10 w-10 text-muted-foreground/60"
                  aria-hidden="true"
                />

                <h3 className="font-display text-xl font-bold text-foreground">
                  No Solution Frameworks Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                  No solution framework matches your current
                  search or category filter.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={clearFilters}
                >
                  Reset Solution Filters
                </Button>
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <nav
                aria-label="Solution framework pagination"
                className="border-t border-border pt-8"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {currentPage > 1 ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                    >
                      <Link
                        to={getPageUrl(
                          currentPage - 1,
                        )}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage - 1);
                        }}
                        aria-label={`Go to solution page ${
                          currentPage - 1
                        }`}
                      >
                        <ChevronLeft
                          className="mr-1 h-4 w-4"
                          aria-hidden="true"
                        />

                        Previous
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled
                    >
                      <ChevronLeft
                        className="mr-1 h-4 w-4"
                        aria-hidden="true"
                      />

                      Previous
                    </Button>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-1">
                    {Array.from(
                      {
                        length: totalPages,
                      },
                      (_, index) => index + 1,
                    ).map((page) => {
                      const isCurrent =
                        page === currentPage;

                      return (
                        <Button
                          key={page}
                          asChild
                          size="sm"
                          variant={
                            isCurrent
                              ? "default"
                              : "outline"
                          }
                          className={
                            isCurrent
                              ? "bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                              : ""
                          }
                        >
                          <Link
                            to={getPageUrl(page)}
                            onClick={(event) => {
                              event.preventDefault();
                              goToPage(page);
                            }}
                            aria-label={`Go to solution page ${page}`}
                            aria-current={
                              isCurrent
                                ? "page"
                                : undefined
                            }
                          >
                            {page}
                          </Link>
                        </Button>
                      );
                    })}
                  </div>

                  {currentPage < totalPages ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                    >
                      <Link
                        to={getPageUrl(
                          currentPage + 1,
                        )}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage + 1);
                        }}
                        aria-label={`Go to solution page ${
                          currentPage + 1
                        }`}
                      >
                        Next

                        <ChevronRight
                          className="ml-1 h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled
                    >
                      Next

                      <ChevronRight
                        className="ml-1 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Button>
                  )}
                </div>

                <p className="mt-4 text-center text-[11px] text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </p>
              </nav>
            )}

            {/* SEO INTERNAL LINKS */}
            <section
              aria-labelledby="solution-resources-heading"
              className="border-t border-border pt-10"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Explore ADYANTA
                </span>

                <h2
                  id="solution-resources-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Enterprise Software &amp; Technology Resources
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Explore related ADYANTA Technologies capabilities
                  across software development, technology architecture,
                  industry-specific solutions, digital transformation,
                  AI, cloud infrastructure and application security.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA solution resources"
                className="mt-5 flex flex-wrap gap-x-6 gap-y-3"
              >
                <Link
                  to="/services"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/technology"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Technology Stack
                </Link>

                <Link
                  to="/industries"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Industry Solutions
                </Link>

                <Link
                  to="/portfolio"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/ai"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  AI &amp; Automation
                </Link>

                <Link
                  to="/cloud"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cloud &amp; DevOps
                </Link>

                <Link
                  to="/cybersecurity"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cybersecurity
                </Link>

                <Link
                  to="/get-a-quote"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Get a Quote
                </Link>
              </nav>
            </section>

            {/* COMPANY FOCUS */}
            <section
              aria-labelledby="solution-company-focus-heading"
              className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6"
            >
              <h2
                id="solution-company-focus-heading"
                className="sr-only"
              >
                ADYANTA Technologies solution focus
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <article>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Enterprise
                  </span>

                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Business Systems
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Structured enterprise software architectures for
                    workflows, operations, approvals and business
                    applications.
                  </p>
                </article>

                <article>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Government
                  </span>

                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    E-Governance Platforms
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Digital platforms designed around citizen services,
                    administrative workflows and public-sector
                    processes.
                  </p>
                </article>

                <article>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Engineering
                  </span>

                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Scalable Architecture
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Solution frameworks that can integrate with existing
                    systems, APIs, infrastructure and operational
                    environments.
                  </p>
                </article>
              </div>
            </section>

            {/* FINAL CTA */}
            <section
              aria-labelledby="solutions-cta-heading"
              className="rounded-2xl border border-border bg-card p-6 text-center sm:p-8"
            >
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                From Origin to Infinity
              </p>

              <h2
                id="solutions-cta-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Architect Your Next Digital Solution
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                Discuss your requirements for enterprise software,
                e-governance, workflow automation, industrial platforms,
                integrations or digital transformation with ADYANTA
                Technologies.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  className="bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <Link to="/get-a-quote">
                    Get a Quote

                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] dark:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <Link to="/contact">
                    Contact ADYANTA
                  </Link>
                </Button>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
};