import React, { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  ArrowRight,
  Search,
  // Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Layers3,
  ShieldCheck,
  Building2,
  Workflow,
  Landmark,
  Factory,
  BriefcaseBusiness,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Target,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { CORE_SOLUTIONS } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

const PAGE_TITLE = "Business & Enterprise Software Solutions";

const PAGE_DESCRIPTION =
  "Explore business-focused software solutions from ADYANTA Technologies, including workflow automation, e-governance, industrial platforms, enterprise applications and digital transformation. Discuss your business requirements with our team.";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const eyebrowClass =
  "text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

// const sectionHeadingClass =
//   "font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl";

type SearchUpdates = {
  q?: string;
  category?: string;
  page?: number;
};

const normalize = (value: string) =>
  value.trim().toLowerCase();

const getCategoryIcon = (category: string) => {
  const value = normalize(category);

  if (
    value.includes("governance") ||
    value.includes("government") ||
    value.includes("public")
  ) {
    return Landmark;
  }

  if (
    value.includes("industrial") ||
    value.includes("manufacturing") ||
    value.includes("b2b")
  ) {
    return Factory;
  }

  if (
    value.includes("workflow") ||
    value.includes("automation") ||
    value.includes("process")
  ) {
    return Workflow;
  }

  if (
    value.includes("business") ||
    value.includes("enterprise") ||
    value.includes("erp")
  ) {
    return BriefcaseBusiness;
  }

  return Layers3;
};

export const SolutionsIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          CORE_SOLUTIONS.map((solution) => solution.category).filter(
            (category): category is string =>
              Boolean(category?.trim()),
          ),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    ],
    [],
  );

  // URL is the source of truth, so filters survive refresh and navigation.
  const searchQuery = searchParams.get("q") ?? "";
  const requestedCategory = searchParams.get("category") ?? "All";

  const activeCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "All";

  const rawPage = Number(searchParams.get("page") ?? "1");
  const requestedPage =
    Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const normalizedSearch = normalize(searchQuery);

  const filteredSolutions = useMemo(() => {
    return CORE_SOLUTIONS.filter((solution) => {
      const matchesCategory =
        activeCategory === "All" ||
        solution.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      const searchableContent = [
        solution.title,
        solution.slug,
        solution.category,
        solution.overview,
        solution.targetAudience,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });
  }, [activeCategory, normalizedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSolutions.length / ITEMS_PER_PAGE),
  );

  const currentPage = Math.min(requestedPage, totalPages);

  // Clean up invalid query parameters and keep pagination in range.
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    let changed = false;

    const query = next.get("q");
    if (query !== null && !query.trim()) {
      next.delete("q");
      changed = true;
    }

    const category = next.get("category");
    if (category !== null && !categories.includes(category)) {
      next.delete("category");
      changed = true;
    }

    const page = next.get("page");
    if (page !== null) {
      const numericPage = Number(page);

      if (
        !Number.isInteger(numericPage) ||
        numericPage < 2 ||
        numericPage > totalPages
      ) {
        if (currentPage <= 1) {
          next.delete("page");
        } else {
          next.set("page", String(currentPage));
        }
        changed = true;
      }
    }

    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [
    searchParams,
    setSearchParams,
    categories,
    totalPages,
    currentPage,
  ]);

  const paginatedSolutions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredSolutions.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, filteredSolutions]);

  const updateParams = (
    updates: SearchUpdates,
    options: { replace?: boolean } = { replace: true },
  ) => {
    const next = new URLSearchParams(searchParams);

    if (updates.q !== undefined) {
      const value = updates.q.trim();
      if (value) next.set("q", value);
      else next.delete("q");
    }

    if (updates.category !== undefined) {
      if (updates.category === "All") {
        next.delete("category");
      } else {
        next.set("category", updates.category);
      }
    }

    if (updates.page !== undefined) {
      if (updates.page <= 1) {
        next.delete("page");
      } else {
        next.set("page", String(updates.page));
      }
    }

    setSearchParams(next, options);
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    updateParams(
      {
        q: event.target.value,
        page: 1,
      },
      { replace: true },
    );
  };

  const handleCategoryChange = (category: string) => {
    updateParams(
      {
        category,
        page: 1,
      },
      { replace: true },
    );
  };

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));

    updateParams({ page: safePage }, { replace: false });

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const clearSearch = () => {
    updateParams({ q: "", page: 1 }, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const getPageUrl = (page: number) => {
    const next = new URLSearchParams(searchParams);

    if (page <= 1) next.delete("page");
    else next.set("page", String(page));

    const query = next.toString();
    return query ? `/solutions?${query}` : "/solutions";
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || activeCategory !== "All";

  const solutionsSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/solutions#collection`,
      url: `${SITE_URL}/solutions`,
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
        "@id": `${SITE_URL}/solutions#solution-list`,
        name: "ADYANTA Technologies Solution Frameworks",
        numberOfItems: CORE_SOLUTIONS.length,
        itemListElement: CORE_SOLUTIONS.map((solution, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: solution.title,
          url: `${SITE_URL}/solutions/${solution.slug}`,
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
        canonicalPath="/solutions"
        type="website"
        ogImageAlt="Business and enterprise software solutions by ADYANTA Technologies"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(solutionsSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <BreadcrumbHero
          title="Business & Enterprise Solutions"
          subtitle="Explore solution frameworks designed around real business needs—from streamlining operations and connecting systems to digitizing workflows and supporting business growth."
          badge="Solutions for Business"
          breadcrumbs={[{ label: "Solutions" }]}
          bgImage={HERO_IMAGE}
        />

        {/* Intro and business value */}
        <section className="bg-background py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className={eyebrowClass}>Find the Right Approach</p>

                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  Solutions Built Around Your Business Requirements
                </h1>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Every organization has different workflows, users,
                  constraints and goals. Explore our solution frameworks
                  to identify a relevant starting point, understand the
                  intended audience and discuss an implementation approach
                  aligned with your requirements.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    className="min-h-11 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link to="/get-a-quote">
                      Discuss Your Requirements
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button asChild variant="outline" className="min-h-11">
                    <Link to="/services">Explore Services</Link>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                <article className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Start with the Business Need
                    </h2>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Find a framework that matches your use case and
                      target audience.
                    </p>
                  </div>
                </article>

                <article className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Layers3 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Plan the Right Solution
                    </h2>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Align functionality, integrations and technical
                      choices with project requirements.
                    </p>
                  </div>
                </article>

                <article className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <CheckCircle2
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Define Scope and Next Steps
                    </h2>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Discuss deliverables, priorities, timelines and
                      implementation options.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog and filters */}
        <section
          aria-labelledby="solutions-heading"
          className="border-y border-border/70 bg-muted/20 py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className={eyebrowClass}>Solution Catalog</p>
                <h2
                  id="solutions-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Explore Solution Frameworks
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Search by business need, solution name or audience, or
                  narrow the catalog by category.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground">
                <Layers3
                  className="h-4 w-4 text-amber-500"
                  aria-hidden="true"
                />
                {CORE_SOLUTIONS.length}{" "}
                {CORE_SOLUTIONS.length === 1
                  ? "solution framework"
                  : "solution frameworks"}
              </span>
            </div>

            <section
              aria-label="Search and filter solutions"
              className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <label
                    htmlFor="solution-search"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    What are you looking for?
                  </label>

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <Input
                      id="solution-search"
                      name="q"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      placeholder="Try workflow automation, government, B2B..."
                      className="h-12 pl-10 pr-10"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={clearSearch}
                        className={`absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground ${focusRing}`}
                        aria-label="Clear search"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Search across solution names, descriptions,
                    categories and target audiences.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="mb-2 flex items-center gap-2">
                    <SlidersHorizontal
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-foreground">
                      Solution Category
                    </span>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    aria-label="Filter by solution category"
                  >
                    {categories.map((category) => {
                      const active = category === activeCategory;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${focusRing} ${
                            active
                              ? "bg-amber-500 text-[#071A3D]"
                              : "border border-border bg-background text-muted-foreground hover:border-amber-500/50 hover:text-foreground"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    Filters are active. Refine your search or reset them
                    to see all solutions.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset all filters
                  </button>
                </div>
              )}
            </section>

            {/* Results summary */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {paginatedSolutions.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredSolutions.length}
                </strong>{" "}
                matching{" "}
                {filteredSolutions.length === 1
                  ? "solution"
                  : "solutions"}
                {activeCategory !== "All" && (
                  <>
                    {" "}in{" "}
                    <strong className="text-foreground">
                      {activeCategory}
                    </strong>
                  </>
                )}
                {searchQuery.trim() && (
                  <>
                    {" "}for{" "}
                    <strong className="break-words text-foreground">
                      “{searchQuery.trim()}”
                    </strong>
                  </>
                )}
                .
              </p>

              {filteredSolutions.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </p>
              )}
            </div>

            {/* Solution cards */}
            {paginatedSolutions.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {paginatedSolutions.map((solution) => {
                  const CategoryIcon = getCategoryIcon(
                    solution.category,
                  );

                  return (
                    <article
                      key={solution.id}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
                    >
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex max-w-[75%] items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-[11px] font-semibold text-foreground">
                            <CategoryIcon
                              className="h-3.5 w-3.5 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {solution.category}
                            </span>
                          </span>

                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400"
                            aria-hidden="true"
                          >
                            <Layers3 className="h-5 w-5" />
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                          <Link
                            to={`/solutions/${solution.slug}`}
                            className={`rounded-sm ${focusRing}`}
                          >
                            {solution.title}
                          </Link>
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                          {solution.overview}
                        </p>

                        <div className="mt-5 rounded-lg border border-border bg-muted/30 p-4">
                          <div className="flex items-center gap-2">
                            <Building2
                              className="h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />
                            <h4 className="text-xs font-bold text-foreground">
                              Designed For
                            </h4>
                          </div>

                          <p className="mt-2 text-xs leading-6 text-muted-foreground">
                            {solution.targetAudience ||
                              "Organizations evaluating a solution for their business requirements."}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>
                            Scope and capabilities can be tailored to
                            project requirements.
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-border bg-muted/20 p-4 sm:px-6">
                        <Link
                          to={`/solutions/${solution.slug}`}
                          className={`inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-lg border border-amber-500/70 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRing}`}
                        >
                          <span>Explore Solution</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Empty state */
              <div
                className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center sm:py-20"
                role="status"
                aria-live="polite"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  No matching solutions found
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-muted-foreground">
                  Try a broader search term or choose a different
                  category. You can also contact our team to discuss a
                  requirement that does not fit the listed frameworks.
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearFilters}
                  >
                    <RotateCcw
                      className="mr-2 h-4 w-4"
                      aria-hidden="true"
                    />
                    Clear Search and Filters
                  </Button>

                  <Button
                    asChild
                    className="bg-amber-500 text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link to="/contact">
                      Discuss Your Requirement
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Solution results pages"
                className="border-t border-border pt-7"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={currentPage <= 1}
                    onClick={() => goToPage(currentPage - 1)}
                    aria-label="Previous page"
                  >
                    <ChevronLeft
                      className="mr-1 h-4 w-4"
                      aria-hidden="true"
                    />
                    Previous
                  </Button>

                  <div className="flex flex-wrap justify-center gap-1.5">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1,
                    ).map((page) => {
                      const active = page === currentPage;

                      return (
                        <Button
                          key={page}
                          asChild
                          size="sm"
                          variant={active ? "default" : "outline"}
                          className={
                            active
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
                            aria-label={`Go to page ${page}`}
                            aria-current={active ? "page" : undefined}
                          >
                            {page}
                          </Link>
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={currentPage >= totalPages}
                    onClick={() => goToPage(currentPage + 1)}
                    aria-label="Next page"
                  >
                    Next
                    <ChevronRight
                      className="ml-1 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Button>
                </div>

                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Showing page {currentPage} of {totalPages}
                </p>
              </nav>
            )}
          </div>
        </section>

        {/* Business requirement section */}
        <section
          aria-labelledby="business-requirements-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className={eyebrowClass}>From Requirement to Solution</p>

                <h2
                  id="business-requirements-heading"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Not Sure Which Solution Fits Your Business?
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Start with the problem you need to solve. We can discuss
                  your current processes, user needs, system integrations,
                  constraints and expected outcomes before defining a
                  suitable technical approach.
                </p>

                <Button
                  asChild
                  className="mt-6 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600"
                >
                  <Link to="/get-a-quote">
                    Share Your Business Requirement
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <article className="rounded-xl border border-border bg-card p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-foreground">
                    Business Objectives
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Define the operational challenge, desired outcome and
                    how success will be evaluated.
                  </p>
                </article>

                <article className="rounded-xl border border-border bg-card p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Workflow className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-foreground">
                    Existing Workflows
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Identify manual steps, bottlenecks, approval paths
                    and opportunities for automation.
                  </p>
                </article>

                <article className="rounded-xl border border-border bg-card p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Layers3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-foreground">
                    Systems and Integrations
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Review current software, data flows, APIs and
                    integration dependencies.
                  </p>
                </article>

                <article className="rounded-xl border border-border bg-card p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-foreground">
                    Scope and Priorities
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Prioritize essential features, constraints,
                    implementation stages and future needs.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Related navigation */}
        <section className="border-t border-border/70 bg-muted/20 py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className={eyebrowClass}>Explore More</p>

              <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Services, Technology and Industry Expertise
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Explore related areas to understand how a business
                solution can connect with engineering services,
                technology choices and industry requirements.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Software Services",
                  description: "Development and implementation",
                  path: "/services",
                },
                {
                  title: "Technology",
                  description: "Platforms and engineering tools",
                  path: "/technology",
                },
                {
                  title: "Industries",
                  description: "Industry-specific requirements",
                  path: "/industries",
                },
                {
                  title: "Portfolio",
                  description: "Explore project examples",
                  path: "/portfolio",
                },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50 ${focusRing}`}
                >
                  <span>
                    <span className="block text-sm font-bold text-foreground">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </span>
                  </span>

                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          aria-labelledby="solutions-cta-heading"
          className="border-t border-border/70 bg-card py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Let’s Plan Your Next Step
            </span>

            <h2
              id="solutions-cta-heading"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Turn Your Business Requirement Into a Clear Plan
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell ADYANTA Technologies what you need to improve,
              automate, integrate or build. We can discuss a suitable
              solution direction and the next steps for defining scope.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="min-h-12 bg-amber-500 px-6 font-semibold text-[#071A3D] hover:bg-amber-600"
              >
                <Link to="/get-a-quote">
                  Request a Project Quote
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
                className="min-h-12 px-6"
              >
                <Link to="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SolutionsIndexPage;