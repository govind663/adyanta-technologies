import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ShieldCheck,
  ArrowRight,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { VERIFIED_PORTFOLIO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

export const PortfolioIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");

  const initialPage =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const [currentPage, setCurrentPage] =
    useState(initialPage);

  const [searchQuery, setSearchQuery] = useState("");

  const [activeCategory, setActiveCategory] =
    useState("All");

  const categories = useMemo(
    () => [
      "All",
      "Government & Municipal",
      "Industrial & Engineering",
      "Real Estate & Infrastructure",
      "Corporate",
    ],
    [],
  );

  const normalizedSearch = searchQuery
    .trim()
    .toLowerCase();

  const filteredPortfolio = useMemo(() => {
    return VERIFIED_PORTFOLIO.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableContent = [
        item.name,
        item.client,
        item.category,
        item.shortSummary,
        ...(item.technologies || []),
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
      filteredPortfolio.length / ITEMS_PER_PAGE,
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

  const paginatedPortfolio = useMemo(() => {
    const startIndex =
      (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredPortfolio.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredPortfolio]);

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
      return "/portfolio";
    }

    return `/portfolio?page=${page}`;
  };

  const portfolioSchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/portfolio#collection`,
    url: `${SITE_URL}/portfolio`,
    name: "Portfolio & Case Studies | ADYANTA Technologies",
    description:
      "Explore ADYANTA Technologies verified software engineering portfolio including e-governance portals, municipal systems, enterprise applications, industrial platforms, web applications and digital transformation projects.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${SITE_URL}/portfolio#portfolio-list`,
      name: "ADYANTA Technologies Verified Portfolio",
      numberOfItems: VERIFIED_PORTFOLIO.length,
      itemListElement: VERIFIED_PORTFOLIO.map(
        (item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: `${SITE_URL}/portfolio/${item.slug}`,
        }),
      ),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Portfolio & Case Studies | Verified Software Projects"
        description="Explore ADYANTA Technologies verified portfolio of software engineering projects including e-governance portals, municipal systems, enterprise applications, industrial platforms, web applications and digital transformation solutions."
        canonicalPath="/portfolio"
        schemaData={portfolioSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Real Work. Verifiable Systems. Zero Fabrication."
          subtitle="Explore verified production systems engineered or maintained by ADYANTA Technologies across e-governance, municipal technology, industrial engineering, enterprise applications and digital transformation."
          badge={`${VERIFIED_PORTFOLIO.length} Verified Production Deployments`}
          breadcrumbs={[{ label: "Portfolio" }]}
          bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
        />

        {/* INTRO + SEARCH + FILTER */}
        <section
          aria-labelledby="portfolio-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                <span>Verified Software Engineering</span>
              </div>

              <h1
                id="portfolio-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Software Projects, Platforms &amp; Digital Systems
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore ADYANTA Technologies portfolio projects across
                government and municipal systems, industrial platforms,
                enterprise applications, web solutions and digital
                transformation initiatives.
              </p>
            </div>

            {/* SEARCH + FILTER */}
            <section
              aria-labelledby="portfolio-filter-heading"
              className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <h2
                id="portfolio-filter-heading"
                className="sr-only"
              >
                Search and filter portfolio projects
              </h2>

              {/* SEARCH */}
              <div className="space-y-2">
                <label
                  htmlFor="portfolio-search"
                  className="text-xs font-semibold text-foreground"
                >
                  Search Portfolio Projects
                </label>

                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <Input
                    id="portfolio-search"
                    name="portfolio-search"
                    type="search"
                    inputMode="search"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search project, client, technology..."
                    className="h-11 pl-9 pr-10 text-sm"
                    aria-label="Search portfolio projects"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                      aria-label="Clear portfolio search"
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

              {/* CATEGORY */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Filter
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-semibold text-foreground">
                    Filter by Portfolio Category
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
                  aria-label="Portfolio categories"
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
                  {paginatedPortfolio.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {filteredPortfolio.length}
                </strong>{" "}
                portfolio{" "}
                {filteredPortfolio.length === 1
                  ? "project"
                  : "projects"}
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

            {/* PORTFOLIO GRID */}
            {paginatedPortfolio.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {paginatedPortfolio.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      {/* CATEGORY + VERIFIED */}
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80">
                          {item.category}
                        </span>

                        <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />

                          Verified
                        </span>
                      </div>

                      {/* ICON */}
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      >
                        <ShieldCheck className="h-6 w-6" />
                      </div>

                      {/* TITLE */}
                      <div className="space-y-2">
                        <h2 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={`/portfolio/${item.slug}`}
                            aria-label={`Explore ${item.name} case study`}
                          >
                            {item.name}
                          </Link>
                        </h2>

                        {/* CLIENT */}
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold text-foreground">
                            Client:
                          </span>{" "}
                          {item.client}
                        </p>

                        {/* SUMMARY */}
                        <p className="line-clamp-4 text-xs leading-relaxed text-muted-foreground">
                          {item.shortSummary}
                        </p>
                      </div>

                      {/* TECHNOLOGIES */}
                      {item.technologies?.length > 0 && (
                        <div className="border-t border-border/50 pt-3">
                          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-foreground">
                            Technology Stack
                          </span>

                          <div className="flex flex-wrap gap-1">
                            {item.technologies
                              .slice(0, 6)
                              .map((technology) => (
                                <span
                                  key={technology}
                                  className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                                >
                                  {technology}
                                </span>
                              ))}
                          </div>

                          {item.technologies.length > 6 && (
                            <span className="mt-2 inline-block text-[10px] font-medium text-muted-foreground">
                              +
                              {item.technologies.length - 6}{" "}
                              more technologies
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-6 border-t border-border/50 pt-6">
                      <div className="flex flex-col gap-2">
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live production system for ${item.name}`}
                            className="inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                          >
                            <span>Live Production</span>

                            <ExternalLink
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        <Button
                          asChild
                          variant="outline"
                          className="w-full justify-between border-amber-500 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          <Link
                            to={`/portfolio/${item.slug}`}
                            aria-label={`View ${item.name} case study`}
                          >
                            <span>View Case Study</span>

                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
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

                <h2 className="font-display text-xl font-bold text-foreground">
                  No Portfolio Projects Found
                </h2>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                  No verified portfolio project matches your current
                  search or category filter.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5 border-amber-500 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                  onClick={clearFilters}
                >
                  Reset Portfolio Filters
                </Button>
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <nav
                aria-label="Portfolio pagination"
                className="border-t border-border pt-8"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {currentPage > 1 ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-amber-500 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      <Link
                        to={getPageUrl(
                          currentPage - 1,
                        )}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage - 1);
                        }}
                        aria-label={`Go to portfolio page ${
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
                      className="border-amber-500 text-xs font-semibold text-amber-600 opacity-40 dark:text-amber-400"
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
                          variant="outline"
                          className={
                            isCurrent
                              ? "border-amber-500 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                              : "border-border text-xs font-semibold text-foreground hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                          }
                        >
                          <Link
                            to={getPageUrl(page)}
                            onClick={(event) => {
                              event.preventDefault();
                              goToPage(page);
                            }}
                            aria-label={`Go to portfolio page ${page}`}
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
                      className="border-amber-500 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      <Link
                        to={getPageUrl(
                          currentPage + 1,
                        )}
                        onClick={(event) => {
                          event.preventDefault();
                          goToPage(currentPage + 1);
                        }}
                        aria-label={`Go to portfolio page ${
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
                      className="border-amber-500 text-xs font-semibold text-amber-600 opacity-40 dark:text-amber-400"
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

            {/* SEO CONTENT */}
            <section
              aria-labelledby="portfolio-seo-heading"
              className="border-t border-border pt-10"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Engineering Experience
                </span>

                <h2
                  id="portfolio-seo-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  ADYANTA Technologies Software Engineering Portfolio
                </h2>

                <div className="max-w-4xl space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    ADYANTA Technologies Pvt. Ltd. develops and maintains
                    custom software platforms for organizations that require
                    structured digital workflows, enterprise applications,
                    business automation and modern web infrastructure.
                  </p>

                  <p>
                    Our portfolio includes software engineering across
                    Laravel and PHP, React applications, e-governance
                    platforms, municipal systems, enterprise applications,
                    API integrations, cloud infrastructure, cybersecurity
                    and digital transformation projects.
                  </p>

                  <p>
                    Public production systems are linked where appropriate,
                    while internal or sensitive projects are presented with
                    limited implementation details to avoid exposing
                    confidential operational information.
                  </p>
                </div>
              </div>
            </section>

            {/* INTERNAL LINKS */}
            <section
              aria-labelledby="portfolio-resources-heading"
              className="border-t border-border pt-10"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Explore ADYANTA
                </span>

                <h2
                  id="portfolio-resources-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Software Services, Technology & Industry Solutions
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Explore related ADYANTA Technologies capabilities across
                  software development, enterprise systems, technology
                  architecture, industry-specific solutions and digital
                  transformation.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA Technologies resources"
                className="mt-5 flex flex-wrap gap-3"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center rounded-md border border-amber-500 bg-card px-3.5 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/technology"
                  className="inline-flex items-center rounded-md border border-amber-500 bg-card px-3.5 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Technology Ecosystem
                </Link>

                <Link
                  to="/industries"
                  className="inline-flex items-center rounded-md border border-amber-500 bg-card px-3.5 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Industry Solutions
                </Link>

                <Link
                  to="/solutions"
                  className="inline-flex items-center rounded-md border border-amber-500 bg-card px-3.5 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Enterprise Solutions
                </Link>

                <Link
                  to="/insights"
                  className="inline-flex items-center rounded-md border border-amber-500 bg-card px-3.5 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Engineering Insights
                </Link>

                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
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