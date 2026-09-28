import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Terminal,
  ArrowRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { CORE_SERVICES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

export const ServicesIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");

  const initialPage =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(CORE_SERVICES.map((service) => service.category)),
    );

    return ["all", ...uniqueCategories];
  }, []);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    return CORE_SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "all" ||
        service.category === selectedCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableContent = [
        service.title,
        service.category,
        service.shortDesc,
        service.overview,
        ...(service.technologies || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        searchableContent.includes(normalizedSearch)
      );
    });
  }, [normalizedSearch, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredServices.length / ITEMS_PER_PAGE),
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
  }, [currentPage, totalPages, setSearchParams]);

  const paginatedServices = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredServices.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredServices]);

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));

    setCurrentPage(safePage);

    setSearchParams(
      safePage === 1 ? {} : { page: String(safePage) },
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
    setSelectedCategory(category);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || selectedCategory !== "all";

  const getPageUrl = (page: number) =>
    page <= 1 ? "/services" : `/services?page=${page}`;

  const servicesSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "Enterprise Services & Software Engineering Solutions",
      description:
        "Explore ADYANTA Technologies' software engineering, enterprise application, AI, cloud, cybersecurity, mobile, web and digital transformation services.",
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
          url: `${SITE_URL}/services/${service.slug}`,
          name: service.title,
        })),
      },
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Enterprise Services & Software Engineering Solutions"
        description="Explore ADYANTA Technologies' complete software engineering service catalog including custom software, Laravel, React, enterprise applications, AI automation, cloud, DevOps, cybersecurity, mobile apps and digital transformation."
        canonicalPath="/services"
        schemaData={servicesSchema}
      />

      <BreadcrumbHero
        title="End-to-End Enterprise Services"
        subtitle="Precision software development, e-governance systems, and architectural consulting built for reliability, data sovereignty, and measurable business impact."
        badge={`${CORE_SERVICES.length} Core Engineering Disciplines`}
        breadcrumbs={[{ label: "Services" }]}
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Search & Filters */}
        <section
          aria-labelledby="services-filter-heading"
          className="border-b border-border/60 bg-card py-8"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  <div className="mr-1 flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Filter
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />
                    <span id="services-filter-heading">
                      Filter Services
                    </span>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Service categories"
                  >
                    {categories.map((category) => {
                      const isActive = selectedCategory === category;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() =>
                            handleCategoryChange(category)
                          }
                          aria-pressed={isActive}
                          className={`rounded-full px-3 py-1.5 text-xs capitalize transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                            isActive
                              ? "bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20"
                              : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {category === "all"
                            ? "All Services"
                            : category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative w-full md:w-80">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <Input
                    id="services-search"
                    name="services-search"
                    type="search"
                    placeholder="Search services or technology..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    aria-label="Search services or technology"
                    className="h-10 pl-9 pr-3 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p
                  className="text-xs text-muted-foreground"
                  role="status"
                  aria-live="polite"
                >
                  Showing{" "}
                  <span className="font-semibold text-foreground">
                    {filteredServices.length}
                  </span>{" "}
                  {filteredServices.length === 1
                    ? "service"
                    : "services"}
                  {selectedCategory !== "all" && (
                    <>
                      {" "}
                      in{" "}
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    <X
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section
          aria-labelledby="services-grid-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Engineering Capabilities
              </p>

              <h2
                id="services-grid-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Software Development & Digital Transformation Services
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                Explore software engineering services designed for
                enterprise applications, e-governance, automation,
                cloud, cybersecurity, AI and scalable digital
                platforms.
              </p>
            </div>

            {paginatedServices.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedServices.map((service) => (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="rounded bg-muted px-2.5 py-1 font-medium text-foreground/80">
                          {service.category}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Enterprise
                        </span>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                          <Terminal
                            className="h-4 w-4 text-amber-500"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={`/services/${service.slug}`}
                            className="focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                          >
                            {service.title}
                          </Link>
                        </h3>
                      </div>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {service.overview ||
                          service.shortDesc}
                      </p>

                      <div className="space-y-2 pt-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-foreground/90">
                          Core Technologies
                        </span>

                        <div className="flex flex-wrap gap-1.5">
                          {service.technologies
                            .slice(0, 5)
                            .map((technology) => (
                              <span
                                key={technology}
                                className="rounded bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                              >
                                {technology}
                              </span>
                            ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-border/50 pt-5">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      >
                        <span>Full Specifications</span>

                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div
                className="rounded-xl border border-dashed border-border bg-card p-10 text-center"
                role="status"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
                  <Search
                    className="h-5 w-5 text-amber-500"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  No services found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted-foreground">
                  No service matches the current search and category
                  filters. Try another keyword or clear the filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <X
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  Reset Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredServices.length > ITEMS_PER_PAGE && (
              <nav
                aria-label="Services pagination"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  aria-label="Go to previous services page"
                >
                  <ChevronLeft
                    className="mr-1 h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  Previous
                </Button>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((page) => {
                    const isActive = currentPage === page;

                    return (
                      <Button
                        key={page}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(page)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={`Go to services page ${page}`}
                        className={
                          isActive
                            ? "bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                            : "text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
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
                  disabled={currentPage === totalPages}
                  className="text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  aria-label="Go to next services page"
                >
                  Next
                  <ChevronRight
                    className="ml-1 h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Button>
              </nav>
            )}
          </div>
        </section>

        {/* SEO Supporting Content */}
        <section
          aria-labelledby="services-seo-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Enterprise Technology Partner
                </p>

                <h2
                  id="services-seo-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Custom Software Engineering for Enterprise,
                  Government & Growing Organizations
                </h2>

                <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
                  <p>
                    ADYANTA Technologies provides custom software
                    engineering and digital transformation services
                    for organizations that need secure, maintainable
                    and scalable technology platforms. Our service
                    capabilities cover modern web development,
                    enterprise applications, workflow automation,
                    AI-enabled systems, cloud engineering and
                    cybersecurity.
                  </p>

                  <p>
                    From Laravel and React applications to ERP, CRM,
                    HRMS, e-governance portals, mobile platforms,
                    API integrations and cloud infrastructure, service
                    architecture is aligned with the operational
                    requirements of each project.
                  </p>

                  <p>
                    Explore individual service pages to review the
                    engineering scope, technologies, business use
                    cases and implementation approach available
                    through ADYANTA Technologies.
                  </p>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Explore More Capabilities
                    </h3>
                  </div>

                  <nav
                    aria-label="Services related navigation"
                    className="mt-5 space-y-2"
                  >
                    <Link
                      to="/technology"
                      className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Technology Ecosystem
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/industries"
                      className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Industries We Serve
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/portfolio"
                      className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Verified Portfolio
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/get-a-quote"
                      className="inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                      Get a Project Quote
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </nav>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/60 bg-background py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Build Your Next Digital System
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Discuss your software requirements, enterprise workflow,
              AI automation, mobile application, cloud infrastructure
              or digital transformation project with ADYANTA
              Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Project
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-card px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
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