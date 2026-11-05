
import React, { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Building2,
  ArrowRight,
  ShieldCheck,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  BriefcaseBusiness,
  Target,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { CORE_INDUSTRIES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const eyebrowClass =
  "text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

const serializeJsonLd = (value: unknown): string =>
  JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    const replacements: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029",
    };

    return replacements[character] ?? character;
  });

export const IndustriesIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  /*
   * URL is the source of truth for search, category and pagination.
   * This keeps filters shareable and supports browser navigation.
   */
  const searchQuery = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "";
  const rawPage = searchParams.get("page");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        CORE_INDUSTRIES.map((industry) => industry.category).filter(
          (category) => Boolean(category),
        ),
      ),
    ).sort((a, b) => a.localeCompare(b));

    return ["All", ...uniqueCategories];
  }, []);

  const activeCategory = categories.includes(categoryParam)
    ? categoryParam
    : "All";

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredIndustries = useMemo(() => {
    return CORE_INDUSTRIES.filter((industry) => {
      const matchesCategory =
        activeCategory === "All" ||
        industry.category === activeCategory;

      if (!matchesCategory) return false;

      if (!normalizedSearch) return true;

      const searchableContent = [
        industry.name,
        industry.category,
        industry.overview,
        ...(industry.opportunities ?? []),
        ...(industry.challenges ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });
  }, [activeCategory, normalizedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredIndustries.length / ITEMS_PER_PAGE),
  );

  const parsedPage = rawPage === null ? 1 : Number(rawPage);

  const requestedPage =
    Number.isSafeInteger(parsedPage) && parsedPage > 0
      ? parsedPage
      : 1;

  const currentPage = Math.min(requestedPage, totalPages);

  /*
   * Normalize invalid URL parameters while preserving unrelated
   * query parameters that may belong to other site features.
   */
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    let changed = false;

    if (
      categoryParam &&
      !categories.includes(categoryParam)
    ) {
      next.delete("category");
      changed = true;
    }

    if (next.has("q") && !(next.get("q") ?? "").trim()) {
      next.delete("q");
      changed = true;
    }

    if (
      rawPage !== null &&
      (!Number.isSafeInteger(Number(rawPage)) ||
        Number(rawPage) < 1 ||
        Number(rawPage) > totalPages)
    ) {
      if (currentPage === 1) {
        next.delete("page");
      } else {
        next.set("page", String(currentPage));
      }

      changed = true;
    }

    if (rawPage === "1") {
      next.delete("page");
      changed = true;
    }

    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [
    searchParams,
    categoryParam,
    categories,
    rawPage,
    currentPage,
    totalPages,
    setSearchParams,
  ]);

  const paginatedIndustries = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredIndustries.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredIndustries]);

  const updateQuery = (
    updates: {
      q?: string;
      category?: string;
      page?: number;
    },
    replace = true,
  ) => {
    const next = new URLSearchParams(searchParams);

    if (Object.prototype.hasOwnProperty.call(updates, "q")) {
      const query = updates.q ?? "";

      if (query.trim()) {
        next.set("q", query);
      } else {
        next.delete("q");
      }

      // New search starts from the first page.
      next.delete("page");
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, "category")
    ) {
      const category = updates.category ?? "All";

      if (category !== "All") {
        next.set("category", category);
      } else {
        next.delete("category");
      }

      // Changing category starts from the first page.
      next.delete("page");
    }

    if (typeof updates.page === "number") {
      if (updates.page > 1) {
        next.set("page", String(updates.page));
      } else {
        next.delete("page");
      }
    }

    setSearchParams(next, { replace });
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    updateQuery({ q: event.target.value });
  };

  const handleCategoryChange = (category: string) => {
    updateQuery({ category });
  };

  const clearSearch = () => {
    updateQuery({ q: "" });
  };

  const clearFilters = () => {
    const next = new URLSearchParams(searchParams);

    next.delete("q");
    next.delete("category");
    next.delete("page");

    setSearchParams(next, { replace: true });
  };

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));

    updateQuery({ page: safePage }, false);

    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const getPageUrl = (page: number) => {
    const next = new URLSearchParams(searchParams);

    if (page > 1) {
      next.set("page", String(page));
    } else {
      next.delete("page");
    }

    const query = next.toString();

    return query ? `/industries?${query}` : "/industries";
  };

  const industrySchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/industries#collection`,
      url: `${SITE_URL}/industries`,
      name: "Industry Practices & Domain Expertise | ADYANTA Technologies",
      description:
        "Explore industry-focused software engineering capabilities from ADYANTA Technologies across business sectors and operational domains.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@type": "ItemList",
        "@id": `${SITE_URL}/industries#industry-list`,
        name: "ADYANTA Technologies Industry Verticals",
        numberOfItems: CORE_INDUSTRIES.length,
        itemListElement: CORE_INDUSTRIES.map((industry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: industry.name,
          url: `${SITE_URL}/industries/${industry.slug}`,
        })),
      },
    }),
    [],
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || activeCategory !== "All";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title="Industries We Serve"
        description="Explore industry-focused software solutions from ADYANTA Technologies for government, manufacturing, healthcare, finance, logistics, retail, education, real estate and growing businesses."
        canonicalPath="/industries"
        type="website"
        ogImageAlt="ADYANTA Technologies industry software solutions"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(industrySchema),
        }}
      />

      <main id="main-content">
        {/* Hero */}
        <BreadcrumbHero
          title="Specialized Industry Practices"
          subtitle="Domain-specific software solutions shaped around industry workflows, operational processes, integrations, security considerations and business objectives."
          badge={`${CORE_INDUSTRIES.length} Industry Verticals`}
          breadcrumbs={[{ label: "Industries" }]}
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
        />

        {/* Introduction, search and filters */}
        <section
          aria-labelledby="industries-heading"
          className="bg-background py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-9 px-4 sm:px-6 lg:px-8">
            <header className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <ShieldCheck
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                Industry-Focused Engineering
              </div>

              <h1
                id="industries-heading"
                className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Software Solutions Built Around Your Industry
              </h1>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                Every industry has distinct workflows, regulatory
                considerations and operational priorities. Explore
                our industry practices to identify software
                capabilities relevant to your organization's needs.
              </p>
            </header>

            {/* Search and category filters */}
            <section
              aria-label="Search and filter industry practices"
              className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="space-y-2 lg:col-span-5">
                  <label
                    htmlFor="industry-search"
                    className="text-sm font-semibold text-foreground"
                  >
                    Find an Industry
                  </label>

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <Input
                      id="industry-search"
                      name="industry-search"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      placeholder="Search industry, workflow or challenge..."
                      className="h-11 pl-9 pr-10 text-sm"
                      aria-describedby="industry-search-help"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={clearSearch}
                        className={`absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${focusRing}`}
                        aria-label="Clear industry search"
                        title="Clear search"
                      >
                        <X
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  <p
                    id="industry-search-help"
                    className="text-xs leading-5 text-muted-foreground"
                  >
                    Search industry names, sectors, business opportunities
                    or common challenges. Results update as you type.
                  </p>
                </div>

                <div className="space-y-2 lg:col-span-7">
                  <div className="flex items-center gap-2">
                    <Filter
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-semibold text-foreground">
                      Browse by Category
                    </span>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Filter by industry category"
                  >
                    {categories.map((category) => {
                      const isActive = activeCategory === category;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() =>
                            handleCategoryChange(category)
                          }
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${focusRing} ${
                            isActive
                              ? "bg-amber-500 text-[#071A3D] shadow-sm"
                              : "border border-border bg-background text-muted-foreground hover:border-amber-500/60 hover:text-foreground"
                          }`}
                          aria-pressed={isActive}
                        >
                          {category}
                          <span className="ml-1 rounded-full bg-black/5 px-1.5 py-0.5 text-[10px] dark:bg-white/10">
                            {category === "All"
                              ? CORE_INDUSTRIES.length
                              : CORE_INDUSTRIES.filter(
                                  (industry) => industry.category === category,
                                ).length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Result summary */}
            <div className="flex flex-col gap-3 border-b border-border/70 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="text-sm text-muted-foreground"
              >
                Showing{" "}
                <strong className="text-foreground">
                  {paginatedIndustries.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredIndustries.length}
                </strong>{" "}
                {filteredIndustries.length === 1
                  ? "industry"
                  : "industries"}
                {activeCategory !== "All" && (
                  <>
                    {" "}
                    in{" "}
                    <strong className="text-foreground">
                      {activeCategory}
                    </strong>
                  </>
                )}
                {normalizedSearch && (
                  <>
                    {" "}
                    for{" "}
                    <strong className="break-words text-foreground">
                      “{searchQuery.trim()}”
                    </strong>
                  </>
                )}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline dark:text-amber-400 ${focusRing}`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear all filters
                </button>
              )}
            </div>

            {/* Industry cards */}
            {paginatedIndustries.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginatedIndustries.map((industry) => (
                  <article
                    key={industry.id}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <span className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
                        {industry.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <ShieldCheck
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />
                        Industry Practice
                      </span>
                    </div>

                    <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      <Building2
                        className="h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      <Link
                        to={`/industries/${industry.slug}`}
                        className={`rounded-sm ${focusRing}`}
                        aria-label={`Explore ${industry.name} industry solutions`}
                      >
                        {industry.name}
                      </Link>
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {industry.overview}
                    </p>

                    {industry.opportunities?.length > 0 && (
                      <div className="mt-5 rounded-lg bg-muted/40 p-4">
                        <div className="flex items-center gap-2">
                          <Target
                            className="h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <h3 className="text-xs font-bold text-foreground">
                            Business Opportunity
                          </h3>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {industry.opportunities[0]}
                        </p>
                      </div>
                    )}

                    {industry.challenges?.length > 0 && (
                      <div className="mt-4">
                        <h3 className="text-xs font-semibold text-foreground">
                          Common Challenge
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {industry.challenges[0]}
                        </p>
                      </div>
                    )}

                    <div className="mt-6 border-t border-border/70 pt-5">
                      <Button
                        asChild
                        variant="outline"
                        className={`w-full justify-between border-amber-500/60 hover:bg-amber-500 hover:text-[#071A3D] ${focusRing}`}
                      >
                        <Link
                          to={`/industries/${industry.slug}`}
                          aria-label={`View ${industry.name} industry practice details`}
                        >
                          <span>Explore Industry Solutions</span>

                          <ArrowRight
                            className="ml-2 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Empty state */
              <div
                className="rounded-2xl border border-dashed border-border bg-card px-5 py-16 text-center sm:py-20"
                role="status"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
                  <Search
                    className="h-6 w-6 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-foreground">
                  No Matching Industries Found
                </h2>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                  Try a different search term or choose another
                  category. You can also reset your filters to
                  browse all industry practices.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  onClick={clearFilters}
                  className={`mt-6 ${focusRing}`}
                >
                  Reset Search & Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Industry practice pages"
                className="border-t border-border/70 pt-7"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    disabled={currentPage <= 1}
                    className={focusRing}
                  >
                    <Link
                      to={getPageUrl(currentPage - 1)}
                      onClick={(event) => {
                        if (currentPage <= 1) {
                          event.preventDefault();
                          return;
                        }

                        event.preventDefault();
                        goToPage(currentPage - 1);
                      }}
                      aria-label="Go to previous industry page"
                      aria-disabled={currentPage <= 1}
                      tabIndex={currentPage <= 1 ? -1 : undefined}
                    >
                      <ChevronLeft
                        className="mr-1 h-4 w-4"
                        aria-hidden="true"
                      />
                      Previous
                    </Link>
                  </Button>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1,
                    ).map((page) => {
                      const isCurrent = page === currentPage;

                      return (
                        <Button
                          key={page}
                          asChild
                          size="sm"
                          variant={isCurrent ? "default" : "outline"}
                          className={
                            isCurrent
                              ? `bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600 ${focusRing}`
                              : focusRing
                          }
                        >
                          <Link
                            to={getPageUrl(page)}
                            onClick={(event) => {
                              event.preventDefault();

                              if (!isCurrent) {
                                goToPage(page);
                              }
                            }}
                            aria-label={`Go to industry page ${page}`}
                            aria-current={isCurrent ? "page" : undefined}
                          >
                            {page}
                          </Link>
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    disabled={currentPage >= totalPages}
                    className={focusRing}
                  >
                    <Link
                      to={getPageUrl(currentPage + 1)}
                      onClick={(event) => {
                        if (currentPage >= totalPages) {
                          event.preventDefault();
                          return;
                        }

                        event.preventDefault();
                        goToPage(currentPage + 1);
                      }}
                      aria-label="Go to next industry page"
                      aria-disabled={currentPage >= totalPages}
                      tabIndex={
                        currentPage >= totalPages ? -1 : undefined
                      }
                    >
                      Next
                      <ChevronRight
                        className="ml-1 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </p>
              </nav>
            )}

            {/* Internal navigation */}
            <section
              aria-labelledby="industry-resources-heading"
              className="border-t border-border/70 pt-10"
            >
              <div className="max-w-3xl">
                <p className={eyebrowClass}>
                  Explore Our Capabilities
                </p>

                <h2
                  id="industry-resources-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Industry Software & Technology Resources
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore related capabilities across software
                  development, technology architecture, AI, cloud
                  infrastructure, cybersecurity and project delivery.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA resources"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/services"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>Software Services</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/technology"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>Technology Stack</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/ai"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>AI & Automation</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/cloud"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>Cloud & DevOps</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/cybersecurity"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>Cybersecurity</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/portfolio"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>Portfolio</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/solutions"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold transition-colors hover:border-amber-500/60 hover:bg-amber-500/5 ${focusRing}`}
                >
                  <span>All Solutions</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/get-a-quote"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm font-semibold transition-colors hover:border-amber-500 hover:bg-amber-500/10 ${focusRing}`}
                >
                  <span>Request a Quote</span>
                  <BriefcaseBusiness
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>
              </nav>
            </section>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/70 bg-card py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <ShieldCheck
                className="h-4 w-4"
                aria-hidden="true"
              />
              From Origin to Infinity
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Let's Build Around Your Industry Needs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Share your business challenges, operational workflows,
              integration requirements and project priorities with
              ADYANTA Technologies to discuss a suitable solution scope.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className={`bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 ${focusRing}`}
              >
                <Link to="/get-a-quote">
                  Discuss Your Project
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className={`border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRing}`}
              >
                <Link to="/contact">Contact ADYANTA</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default IndustriesIndexPage;
