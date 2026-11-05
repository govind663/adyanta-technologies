
import React, { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  // CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { CORE_SERVICES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

const PAGE_TITLE =
  "Business Software Development & IT Services";

const PAGE_DESCRIPTION =
  "Explore business-focused software development and IT services from ADYANTA Technologies: custom web applications, CRM, ERP, eCommerce, API integrations, workflow automation, Laravel development and ongoing technical support. Discuss your project with our team.";

const normalizeText = (value: string) =>
  value.trim().toLocaleLowerCase();

const parsePage = (value: string | null): number => {
  if (!value || !/^\d+$/.test(value)) return 1;

  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
};

const updateSearchParams = (
  current: URLSearchParams,
  updates: Record<string, string | null>,
) => {
  const next = new URLSearchParams(current);

  Object.entries(updates).forEach(([key, value]) => {
    if (value === null || value === "") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
  });

  return next;
};

const getServiceSearchText = (service: (typeof CORE_SERVICES)[number]) =>
  [
    service.title,
    service.category,
    service.shortDesc,
    service.overview,
    ...(service.technologies ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();

const ServiceIcon = () => (
  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-gradient-to-br from-amber-500/15 to-orange-500/5 text-amber-600 shadow-sm dark:text-amber-400">
    <svg
      viewBox="0 0 48 48"
      className="h-8 w-8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ADYANTA software services icon"
    >
      <path d="M24 5.5 39.5 14.25V32L24 41 8.5 32V14.25L24 5.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 19.5 11.5 24 16 28.5M32 19.5 36.5 24 32 28.5M27.5 17 20.5 31" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="3" fill="#F59E0B" />
    </svg>
  </div>
);

export const ServicesIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") ?? "";
  const requestedCategory = searchParams.get("category") ?? "all";
  const requestedPage = parsePage(searchParams.get("page"));

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        CORE_SERVICES.map((service) => service.category).filter(
          (category): category is string =>
            typeof category === "string" && category.trim().length > 0,
        ),
      ),
    ).sort((a, b) => a.localeCompare(b));

    return ["all", ...uniqueCategories];
  }, []);

  const selectedCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "all";

  const normalizedSearch = normalizeText(searchQuery);

  const filteredServices = useMemo(() => {
    return CORE_SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "all" ||
        service.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      return getServiceSearchText(service).includes(normalizedSearch);
    });
  }, [selectedCategory, normalizedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredServices.length / ITEMS_PER_PAGE),
  );

  const currentPage = Math.min(requestedPage, totalPages);

  /*
   * Normalize invalid query parameters and out-of-range pages.
   * Search, category and pagination remain shareable via the URL.
   */
  useEffect(() => {
    const needsNormalization =
      searchParams.get("page") !==
        (currentPage === 1 ? null : String(currentPage)) ||
      (requestedCategory !== "all" &&
        selectedCategory !== requestedCategory);

    if (!needsNormalization) return;

    const next = updateSearchParams(searchParams, {
      page: currentPage === 1 ? null : String(currentPage),
      category: selectedCategory === "all" ? null : selectedCategory,
    });

    setSearchParams(next, { replace: true });
  }, [
    currentPage,
    requestedCategory,
    selectedCategory,
    searchParams,
    setSearchParams,
  ]);

  const paginatedServices = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredServices.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredServices]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== "all";

  const updateFilters = (
    updates: Record<string, string | null>,
    replace = false,
  ) => {
    const next = updateSearchParams(searchParams, {
      ...updates,
      page: null,
    });

    setSearchParams(next, { replace });
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    updateFilters({
      q: event.target.value || null,
    });
  };

  const handleCategoryChange = (category: string) => {
    updateFilters({
      category: category === "all" ? null : category,
    });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));

    const next = updateSearchParams(searchParams, {
      page: safePage === 1 ? null : String(safePage),
    });

    setSearchParams(next);

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const servicesSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "Software Development & IT Consulting Services",
      description: PAGE_DESCRIPTION,
      inLanguage: "en",
      about: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: CORE_SERVICES.length,
        itemListElement: CORE_SERVICES.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: `${SITE_URL}/services/${service.slug}`,
        })),
      },
    }),
    [],
  );

  return (
    <div className="flex min-h-screen flex-col">
      <PageMeta
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonicalPath="/services"
        type="website"
        ogImageAlt="ADYANTA Technologies business software development and IT services"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema).replace(/</g, "\\u003c"),
        }}
      />

      <BreadcrumbHero
        title="Software Development & IT Services"
        subtitle="Practical software solutions for business growth — from websites and custom web applications to CRM, ERP, integrations and workflow automation. Tell us what your business needs to improve."
        badge={`${CORE_SERVICES.length} Service Categories & Offerings`}
        breadcrumbs={[{ label: "Services" }]}
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      />

      <main id="main-content" className="flex-1">
        {/* Search and filters */}
        <section
          aria-labelledby="services-filter-heading"
          className="border-b border-border/70 bg-card py-7 sm:py-9"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-5">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex items-center gap-2">
                    <Filter
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2
                      id="services-filter-heading"
                      className="text-sm font-bold text-foreground"
                    >
                      Find the Right Service
                    </h2>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Filter services by category"
                  >
                    {categories.map((category) => {
                      const active = selectedCategory === category;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          aria-pressed={active}
                          className={`min-h-9 rounded-full px-3.5 py-2 text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                            active
                              ? "bg-amber-500 font-bold text-[#071A3D]"
                              : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {category === "all" ? "All Services" : category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="w-full lg:max-w-sm">
                  <label
                    htmlFor="services-search"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Search services
                  </label>

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <Input
                      id="services-search"
                      name="q"
                      type="search"
                      placeholder="Try React, Laravel, cloud..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      maxLength={120}
                      className="h-11 pl-9 pr-10"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() =>
                          updateFilters({ q: null })
                        }
                        aria-label="Clear search"
                        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                <p
                  className="text-sm text-muted-foreground"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  Found{" "}
                  <span className="font-bold text-foreground">
                    {filteredServices.length}
                  </span>{" "}
                  {filteredServices.length === 1 ? "service" : "services"}
                  {selectedCategory !== "all" && (
                    <>
                      {" "}in{" "}
                      <span className="font-semibold text-foreground">
                        {selectedCategory}
                      </span>
                    </>
                  )}
                </p>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-sm font-semibold text-amber-700 hover:bg-amber-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Clear all filters
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Service listing */}
        <section
          aria-labelledby="services-grid-heading"
          className="bg-background py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Engineering Capabilities
              </p>

              <h2
                id="services-grid-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Software Solutions That Support Real Business Operations
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                Find a development partner for your next website, internal
                business system, customer portal or process automation
                initiative. Review each service to understand its scope,
                technologies and potential business applications.
              </p>
            </header>

            {paginatedServices.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginatedServices.map((service) => {
                  const technologies = service.technologies ?? [];
                  const description =
                    service.shortDesc || service.overview;

                  return (
                    <article
                      key={service.id}
                      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg sm:p-6"
                    >
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <ServiceIcon />

                          <span className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                            {service.category}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={`/services/${service.slug}`}
                            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                          >
                            {service.title}
                          </Link>
                        </h3>

                        <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted-foreground">
                          {description ||
                            "Explore this service to learn more about its scope and potential applications."}
                        </p>

                        {technologies.length > 0 && (
                          <div className="mt-5">
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground/80">
                              Technologies
                            </h4>

                            <div className="flex flex-wrap gap-1.5">
                              {technologies.slice(0, 5).map((technology) => (
                                <span
                                  key={technology}
                                  className="rounded-md border border-border/70 bg-muted/50 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                                >
                                  {technology}
                                </span>
                              ))}

                              {technologies.length > 5 && (
                                <span className="rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                                  +{technologies.length - 5} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-6 border-t border-border/70 pt-4">
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        >
                          Explore Service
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
              <div
                className="rounded-2xl border border-dashed border-border bg-card px-5 py-12 text-center sm:px-10"
                role="status"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
                  <Search
                    className="h-5 w-5 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  No matching services
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Try a different keyword or select another category to
                  discover available services.
                </p>

                <Button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600"
                >
                  <X className="mr-2 h-4 w-4" aria-hidden="true" />
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredServices.length > ITEMS_PER_PAGE && (
              <nav
                aria-label="Services pages"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
                  Previous
                </Button>

                <div className="flex flex-wrap justify-center gap-1.5">
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((page) => {
                    const active = currentPage === page;

                    return (
                      <Button
                        key={page}
                        type="button"
                        variant={active ? "default" : "outline"}
                        size="sm"
                        onClick={() => goToPage(page)}
                        aria-current={active ? "page" : undefined}
                        aria-label={`Page ${page}`}
                        className={
                          active
                            ? "bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                            : ""
                        }
                      >
                        {page}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  aria-label="Next page"
                >
                  Next
                  <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Button>
              </nav>
            )}

            {filteredServices.length > 0 && (
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Showing{" "}
                {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(
                  currentPage * ITEMS_PER_PAGE,
                  filteredServices.length,
                )}{" "}
                of {filteredServices.length} services
              </p>
            )}
          </div>
        </section>

        {/* Supporting service content */}
        <section
          aria-labelledby="service-capabilities-heading"
          className="border-t border-border/70 bg-card py-12 sm:py-16"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Technology Partner
              </p>

              <h2
                id="service-capabilities-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Software Engineering Aligned With Business Requirements
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
                <p>
                  ADYANTA Technologies helps businesses plan and build
                  practical digital systems — including customer-facing
                  websites, internal business applications, CRM and ERP
                  platforms, portals and custom workflow solutions.
                </p>

                <p>
                  Depending on your requirements, a project may include
                  Laravel and PHP development, React interfaces, API
                  integrations, reporting dashboards, process automation,
                  cloud deployment and ongoing application support.
                </p>

                <p>
                  We begin by understanding the business problem, users,
                  existing tools, required integrations, timeline and
                  budget. This discovery-led approach helps define a
                  realistic scope and clear deliverables before
                  implementation begins.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-background p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Explore ADYANTA
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Share your business challenge and receive a focused
                  discussion about scope, approach and next steps.
                </p>

                <nav
                  aria-label="Related ADYANTA pages"
                  className="mt-5 space-y-2"
                >
                  {[
                    { label: "Technology Ecosystem", to: "/technology" },
                    { label: "Industries We Serve", to: "/industries" },
                    { label: "Portfolio & Projects", to: "/portfolio" },
                    { label: "Request a Project Quote", to: "/get-a-quote" },
                    { label: "Talk to Our Team", to: "/contact" },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border px-3.5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      {item.label}
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/70 bg-background py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Have a Business Challenge to Solve?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell us what you want to build, improve or automate. ADYANTA
              Technologies can discuss the requirements, suitable
              technical approach, project scope and next steps with you.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                to="/get-a-quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Contact ADYANTA
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ServicesIndexPage;
