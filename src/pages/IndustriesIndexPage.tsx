import React, { useEffect, useMemo, useState } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { CORE_INDUSTRIES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

export const IndustriesIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");
  const initialPage =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(CORE_INDUSTRIES.map((industry) => industry.category)),
    );

    return ["All", ...uniqueCategories];
  }, []);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredIndustries = useMemo(() => {
    return CORE_INDUSTRIES.filter((industry) => {
      const matchesCategory =
        activeCategory === "All" ||
        industry.category === activeCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableContent = [
        industry.name,
        industry.category,
        industry.overview,
        ...(industry.opportunities || []),
        ...(industry.challenges || []),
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
    Math.ceil(filteredIndustries.length / ITEMS_PER_PAGE),
  );

  useEffect(() => {
    const safePage = Math.min(currentPage, totalPages);

    if (safePage !== currentPage) {
      setCurrentPage(safePage);
      setSearchParams(
        safePage === 1 ? {} : { page: String(safePage) },
        { replace: true },
      );
    }
  }, [
    currentPage,
    totalPages,
    setSearchParams,
  ]);

  const paginatedIndustries = useMemo(() => {
    const startIndex =
      (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredIndustries.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredIndustries]);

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

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const getPageUrl = (page: number) => {
    if (page <= 1) {
      return "/industries";
    }

    return `/industries?page=${page}`;
  };

  const industrySchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/industries#collection`,
    url: `${SITE_URL}/industries`,
    name: "Industry Practices & Domain Expertise | ADYANTA Technologies",
    description:
      "Explore ADYANTA Technologies industry-specific software engineering capabilities across government, manufacturing, healthcare, finance, logistics, retail, education, real estate and other business sectors.",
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
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Industry Practices & Domain-Specific Software Solutions"
        description="Explore ADYANTA Technologies industry-specific software solutions for government, manufacturing, healthcare, finance, logistics, retail, education, real estate, transportation and other business sectors."
        canonicalPath="/industries"
        schemaData={industrySchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Specialized Industry Practices"
          subtitle="Domain-specific software architectures engineered around industry workflows, operational processes, security requirements, integrations and digital transformation objectives."
          badge="21+ Industry Practice Verticals"
          breadcrumbs={[{ label: "Industries" }]}
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
        />

        {/* INTRO + SEARCH + FILTER */}
        <section
          aria-labelledby="industries-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Domain-Specific Engineering</span>
              </div>

              <h2
                id="industries-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Industry-Specific Software &amp; Digital Solutions
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                ADYANTA Technologies develops custom software platforms around
                the operational requirements of different industries, including
                government, manufacturing, healthcare, finance, logistics,
                retail, education, real estate and enterprise services.
              </p>
            </div>

            {/* SEARCH & FILTER */}
            <div className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="space-y-2">
                <label
                  htmlFor="industry-search"
                  className="text-xs font-semibold text-foreground"
                >
                  Search Industry Verticals
                </label>

                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                    placeholder="Search government, manufacturing, healthcare, ERP..."
                    className="h-11 pl-9 pr-10 text-sm"
                    aria-label="Search industry practices"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setCurrentPage(1);
                      }}
                      className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                      aria-label="Clear industry search"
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

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Filter
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-semibold text-foreground">
                    Filter by Industry Category
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
                  aria-label="Industry categories"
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
                        className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                          isActive
                            ? "bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20"
                            : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        aria-pressed={isActive}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RESULTS */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-xs text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {paginatedIndustries.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredIndustries.length}
                </strong>{" "}
                industry{" "}
                {filteredIndustries.length === 1
                  ? "vertical"
                  : "verticals"}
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

            {/* INDUSTRY GRID */}
            {paginatedIndustries.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {paginatedIndustries.map((industry) => (
                  <article
                    key={industry.id}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="rounded bg-muted px-2.5 py-1 font-medium text-foreground/80">
                          {industry.category}
                        </span>

                        <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Industry Expertise
                        </span>
                      </div>

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      >
                        <Building2 className="h-6 w-6" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={`/industries/${industry.slug}`}
                            aria-label={`Explore ${industry.name} software solutions`}
                          >
                            {industry.name}
                          </Link>
                        </h3>

                        <p className="line-clamp-4 text-xs leading-relaxed text-muted-foreground">
                          {industry.overview}
                        </p>
                      </div>

                      {industry.opportunities?.length > 0 && (
                        <div className="border-t border-border/50 pt-3">
                          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-foreground">
                            Key Opportunity
                          </span>

                          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {industry.opportunities[0]}
                          </p>
                        </div>
                      )}

                      {industry.challenges?.length > 0 && (
                        <div>
                          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-foreground">
                            Common Challenge
                          </span>

                          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {industry.challenges[0]}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 border-t border-border/50 pt-6">
                      <Button
                        asChild
                        variant="outline"
                        className="w-full justify-between"
                      >
                        <Link
                          to={`/industries/${industry.slug}`}
                          aria-label={`View ${industry.name} industry practice details`}
                        >
                          <span>
                            Industry Practice Details
                          </span>

                          <ArrowRight
                            className="h-4 w-4"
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
                className="rounded-2xl border border-border bg-card py-20 text-center shadow-sm"
                role="status"
                aria-live="polite"
              >
                <Search
                  className="mx-auto mb-4 h-10 w-10 text-muted-foreground/60"
                  aria-hidden="true"
                />

                <h3 className="font-display text-xl font-bold text-foreground">
                  No Industry Verticals Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                  No industry practice matches your current search or category
                  filter.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={clearFilters}
                >
                  Reset Industry Filters
                </Button>
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <nav
                aria-label="Industry practice pagination"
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
                        to={getPageUrl(currentPage - 1)}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage - 1);
                        }}
                        aria-label={`Go to industry page ${currentPage - 1}`}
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
                      { length: totalPages },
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
                            aria-label={`Go to industry page ${page}`}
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
                        to={getPageUrl(currentPage + 1)}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage + 1);
                        }}
                        aria-label={`Go to industry page ${currentPage + 1}`}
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
              aria-labelledby="industry-resources-heading"
              className="border-t border-border pt-10"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Explore ADYANTA
                </span>

                <h2
                  id="industry-resources-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Industry Software &amp; Technology Resources
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Explore related ADYANTA Technologies capabilities across
                  software development, technology architecture, digital
                  transformation, AI, cloud infrastructure and application
                  security.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA industry resources"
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
                  to="/portfolio"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/get-a-quote"
                  className="text-xs font-semibold text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Get a Quote
                </Link>
              </nav>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
};