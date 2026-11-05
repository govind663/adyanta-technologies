
import React, { useMemo, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Clock,
  ArrowRight,
  Search,
  Filter,
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  FileText,
  SlidersHorizontal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { BLOG_ARTICLES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 9;

type SortOrder = "newest" | "oldest" | "title";

const PAGE_TITLE =
  "Insights & Engineering Articles | ADYANTA Technologies";

const PAGE_DESCRIPTION =
  "Explore software engineering insights, enterprise architecture, React, Laravel, e-governance, AI automation, cloud security, cybersecurity and digital transformation articles from ADYANTA Technologies.";

const getArticleUrl = (slug: string) =>
  `/insights/${slug}`;

const getArticleCanonicalUrl = (slug: string) =>
  `${SITE_URL}/insights/${slug}`;

const normalizeSearch = (value: string) =>
  value.trim().toLocaleLowerCase();

const parseDate = (value?: string) => {
  if (!value) return 0;

  const timestamp = Date.parse(value);

  return Number.isNaN(timestamp) ? 0 : timestamp;
};

export const InsightsIndexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  /*
   * URL is the source of truth for search, category, sorting and page.
   * This supports direct links, refresh and browser back/forward.
   */
  const searchQuery = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "All";
  const sortParam = searchParams.get("sort") ?? "newest";

  const requestedPage = Number(searchParams.get("page") ?? "1");

  const sortOrder: SortOrder =
    sortParam === "oldest" || sortParam === "title"
      ? sortParam
      : "newest";

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        BLOG_ARTICLES.map((article) => article.category)
          .filter((category): category is string => Boolean(category))
          .map((category) => category.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b));

    return ["All", ...uniqueCategories];
  }, []);

  const activeCategory = categories.includes(categoryParam)
    ? categoryParam
    : "All";

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: BLOG_ARTICLES.length,
    };

    BLOG_ARTICLES.forEach((article) => {
      const category = article.category?.trim();
      if (category) {
        counts[category] = (counts[category] ?? 0) + 1;
      }
    });

    return counts;
  }, []);

  const normalizedSearch = normalizeSearch(searchQuery);

  const filteredArticles = useMemo(() => {
    const results = BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === "All" ||
        article.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      const searchableContent = [
        article.title,
        article.category,
        article.excerpt,
        article.summary,
        ...(article.tags ?? []),
        article.publishedDate,
        article.readTime,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();

      return searchableContent.includes(normalizedSearch);
    });

    return [...results].sort((a, b) => {
      if (sortOrder === "title") {
        return a.title.localeCompare(b.title);
      }

      const dateDifference =
        parseDate(a.publishedDate) - parseDate(b.publishedDate);

      return sortOrder === "oldest"
        ? dateDifference
        : -dateDifference;
    });
  }, [activeCategory, normalizedSearch, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / ITEMS_PER_PAGE),
  );

  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, totalPages)
      : 1;

  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredArticles.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [filteredArticles, currentPage]);

  const startResult =
    filteredArticles.length === 0
      ? 0
      : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endResult = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredArticles.length,
  );

  /*
   * Clean invalid URL parameters without removing unrelated parameters.
   */
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    let changed = false;

    const category = next.get("category");

    if (category && !categories.includes(category)) {
      next.delete("category");
      changed = true;
    }

    const query = next.get("q");

    if (query !== null && !query.trim()) {
      next.delete("q");
      changed = true;
    }

    const rawSort = next.get("sort");

    if (rawSort && !["newest", "oldest", "title"].includes(rawSort)) {
      next.delete("sort");
      changed = true;
    }

    const rawPage = next.get("page");
    const parsedPage = rawPage === null ? 1 : Number(rawPage);

    const normalizedPage =
      Number.isInteger(parsedPage) && parsedPage > 0
        ? Math.min(parsedPage, totalPages)
        : 1;

    if (normalizedPage <= 1) {
      if (next.has("page")) {
        next.delete("page");
        changed = true;
      }
    } else if (String(normalizedPage) !== rawPage) {
      next.set("page", String(normalizedPage));
      changed = true;
    }

    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, categories, totalPages, setSearchParams]);

  const updateFilters = useCallback(
    (updates: {
      q?: string;
      category?: string;
      sort?: SortOrder;
    }) => {
      const next = new URLSearchParams(searchParams);

      if (updates.q !== undefined) {
        if (updates.q.trim()) {
          next.set("q", updates.q);
        } else {
          next.delete("q");
        }
      }

      if (updates.category !== undefined) {
        if (updates.category !== "All") {
          next.set("category", updates.category);
        } else {
          next.delete("category");
        }
      }

      if (updates.sort !== undefined) {
        if (updates.sort !== "newest") {
          next.set("sort", updates.sort);
        } else {
          next.delete("sort");
        }
      }

      // Any filter change resets pagination.
      next.delete("page");

      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const clearFilters = useCallback(() => {
    const next = new URLSearchParams(searchParams);

    next.delete("q");
    next.delete("category");
    next.delete("sort");
    next.delete("page");

    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const getPageUrl = useCallback(
    (page: number) => {
      const next = new URLSearchParams(searchParams);

      if (page <= 1) {
        next.delete("page");
      } else {
        next.set("page", String(page));
      }

      const query = next.toString();

      return query ? `/insights?${query}` : "/insights";
    },
    [searchParams],
  );

  const articleSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/insights#collection`,
      url: `${SITE_URL}/insights`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@type": "ItemList",
        "@id": `${SITE_URL}/insights#article-list`,
        name: "ADYANTA Technologies Engineering Articles",
        numberOfItems: BLOG_ARTICLES.length,
        itemListOrder:
          "https://schema.org/ItemListOrderDescending",
        itemListElement: BLOG_ARTICLES.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: getArticleCanonicalUrl(article.slug),
        })),
      },
    }),
    [],
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    activeCategory !== "All" ||
    sortOrder !== "newest";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title="Insights & Engineering Articles"
        description={PAGE_DESCRIPTION}
        canonicalPath="/insights"
        type="website"
        ogImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
        ogImageAlt="ADYANTA Technologies engineering insights and articles"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main-content">
        {/* HERO */}
        <BreadcrumbHero
          title="Insights & Engineering Whitepapers"
          subtitle="Technical perspectives, architecture notes, software engineering insights, e-governance technology, cloud security, AI automation and enterprise development lessons from ADYANTA Technologies."
          badge="Technical Perspectives & Engineering Knowledge"
          breadcrumbs={[{ label: "Insights" }]}
          bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
        />

        {/* CONTENT */}
        <section
          aria-labelledby="insights-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-9 px-4 sm:px-6">
            {/* INTRO */}
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <BookOpen
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>ADYANTA Engineering Knowledge Hub</span>
              </div>

              <h2
                id="insights-heading"
                className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl"
              >
                Software Engineering Insights, Architecture &amp; Technology
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore practical engineering perspectives from ADYANTA
                Technologies covering custom software development, enterprise
                architecture, e-governance systems, AI and automation, cloud
                infrastructure, cybersecurity, application performance and
                digital transformation.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
                  <FileText
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  <strong className="text-foreground">
                    {BLOG_ARTICLES.length}
                  </strong>
                  Published Articles
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
                  <Filter
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  <strong className="text-foreground">
                    {Math.max(categories.length - 1, 0)}
                  </strong>
                  Topics
                </div>
              </div>
            </div>

            {/* SEARCH AND FILTERS */}
            <div className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(260px,auto)] lg:items-end">
                <div className="min-w-0 space-y-2">
                  <label
                    htmlFor="insights-search"
                    className="text-sm font-semibold text-foreground"
                  >
                    Search Articles
                  </label>

                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <Input
                      id="insights-search"
                      name="q"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={(event) =>
                        updateFilters({ q: event.target.value })
                      }
                      placeholder="Search Laravel, React, AI, cloud, security..."
                      className="h-11 pl-9 pr-10 text-sm"
                      aria-label="Search engineering articles"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => updateFilters({ q: "" })}
                        className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        aria-label="Clear article search"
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

                <div className="min-w-0 space-y-2">
                  <label
                    htmlFor="insights-sort"
                    className="text-sm font-semibold text-foreground"
                  >
                    Sort Articles
                  </label>

                  <div className="relative">
                    <SlidersHorizontal
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <select
                      id="insights-sort"
                      name="sort"
                      value={sortOrder}
                      onChange={(event) =>
                        updateFilters({
                          sort: event.target.value as SortOrder,
                        })
                      }
                      className="h-11 w-full appearance-none rounded-md border border-input bg-background py-2 pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="title">Title: A to Z</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-5">
                <div className="flex items-center gap-2">
                  <Filter
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-foreground">
                    Filter by Category
                  </span>
                </div>

                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter articles by category"
                >
                  {categories.map((category) => {
                    const isActive = activeCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => updateFilters({ category })}
                        className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                          isActive
                            ? "bg-amber-500 text-[#071A3D] shadow-sm"
                            : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        aria-pressed={isActive}
                      >
                        <span>{category}</span>
                        <span
                          className={`ml-1 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                            isActive
                              ? "bg-[#071A3D]/10 text-[#071A3D]"
                              : "bg-muted text-muted-foreground"
                          }`}
                          aria-label={`${categoryCounts[category] ?? 0} articles`}
                        >
                          {categoryCounts[category] ?? 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RESULTS STATUS */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="space-y-1"
              >
                <p className="text-sm text-muted-foreground">
                  Showing{" "}
                  <strong className="text-foreground">
                    {startResult}–{endResult}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-foreground">
                    {filteredArticles.length}
                  </strong>{" "}
                  {filteredArticles.length === 1 ? "article" : "articles"}
                </p>

                {activeCategory !== "All" && (
                  <p className="text-xs text-muted-foreground">
                    Category:{" "}
                    <strong className="text-foreground">
                      {activeCategory}
                    </strong>
                  </p>
                )}
              </div>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="self-start sm:self-auto"
                >
                  <X className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                  Clear Filters
                </Button>
              )}
            </div>

            {/* ARTICLE GRID */}
            {paginatedArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedArticles.map((article) => {
                  const articleUrl = getArticleUrl(article.slug);

                  return (
                    <article
                      key={article.id}
                      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg sm:p-6"
                    >
                      <div className="flex-1 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="max-w-full rounded-md bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                            {article.category}
                          </span>

                          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {article.readTime}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            <Link
                              to={articleUrl}
                              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                            >
                              {article.title}
                            </Link>
                          </h3>

                          <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                            {article.excerpt || article.summary}
                          </p>
                        </div>

                        {article.tags && article.tags.length > 0 && (
                          <div
                            className="flex flex-wrap gap-1.5 pt-1"
                            aria-label="Article topics"
                          >
                            {article.tags.slice(0, 5).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                        <div className="min-w-0 space-y-1.5">
                          <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CalendarDays
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <time>{article.publishedDate}</time>
                          </div>
                          {article.author && (
                            <p className="truncate text-[11px] text-muted-foreground">
                              By <span className="font-medium text-foreground/80">{article.author}</span>
                            </p>
                          )}
                        </div>

                        <Link
                          to={articleUrl}
                          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-bold text-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:hover:text-amber-400"
                          aria-label={`Read full article: ${article.title}`}
                        >
                          Read Article
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* EMPTY STATE */
              <div
                className="rounded-2xl border border-border bg-card px-5 py-16 text-center shadow-sm sm:py-20"
                role="status"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">
                  No Articles Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  No article matches your current search or category. Try a
                  different keyword or clear the active filters.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={clearFilters}
                >
                  Reset Filters
                </Button>
              </div>
            )}

            {/* PAGINATION */}
            {filteredArticles.length > ITEMS_PER_PAGE && (
              <nav
                aria-label="Insights article pagination"
                className="flex flex-col items-center justify-between gap-4 border-t border-border pt-7 sm:flex-row"
              >
                <p className="text-xs text-muted-foreground">
                  Page{" "}
                  <strong className="text-foreground">
                    {currentPage}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-foreground">
                    {totalPages}
                  </strong>
                </p>

                <div className="flex items-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    disabled={currentPage <= 1}
                  >
                    <Link
                      to={getPageUrl(Math.max(1, currentPage - 1))}
                      aria-label="Go to previous page"
                      aria-disabled={currentPage <= 1}
                      tabIndex={currentPage <= 1 ? -1 : undefined}
                      onClick={(event) => {
                        if (currentPage <= 1) event.preventDefault();
                      }}
                    >
                      <ChevronLeft
                        className="mr-1 h-4 w-4"
                        aria-hidden="true"
                      />
                      Previous
                    </Link>
                  </Button>

                  <div className="hidden items-center gap-1 sm:flex">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1,
                    )
                      .filter(
                        (page) =>
                          page === 1 ||
                          page === totalPages ||
                          Math.abs(page - currentPage) <= 1,
                      )
                      .map((page, index, pages) => {
                        const previousPage = pages[index - 1];
                        const showEllipsis =
                          previousPage !== undefined &&
                          page - previousPage > 1;

                        return (
                          <React.Fragment key={page}>
                            {showEllipsis && (
                              <span
                                className="px-1 text-sm text-muted-foreground"
                                aria-hidden="true"
                              >
                                …
                              </span>
                            )}

                            <Button
                              asChild
                              size="sm"
                              variant={
                                page === currentPage ? "default" : "outline"
                              }
                              className={
                                page === currentPage
                                  ? "bg-amber-500 text-[#071A3D] hover:bg-amber-600"
                                  : ""
                              }
                            >
                              <Link
                                to={getPageUrl(page)}
                                aria-label={`Go to page ${page}`}
                                aria-current={
                                  page === currentPage ? "page" : undefined
                                }
                              >
                                {page}
                              </Link>
                            </Button>
                          </React.Fragment>
                        );
                      })}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    disabled={currentPage >= totalPages}
                  >
                    <Link
                      to={getPageUrl(
                        Math.min(totalPages, currentPage + 1),
                      )}
                      aria-label="Go to next page"
                      aria-disabled={currentPage >= totalPages}
                      tabIndex={
                        currentPage >= totalPages ? -1 : undefined
                      }
                      onClick={(event) => {
                        if (currentPage >= totalPages) {
                          event.preventDefault();
                        }
                      }}
                    >
                      Next
                      <ChevronRight
                        className="ml-1 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </nav>
            )}

            {/* RELATED LINKS */}
            <section
              aria-labelledby="related-topics-heading"
              className="border-t border-border pt-10"
            >
              <div className="space-y-3">
                <h2
                  id="related-topics-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore More ADYANTA Technology Topics
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Explore our services, technology capabilities, industry
                  solutions and published project information.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA Technologies pages"
                className="mt-5 flex flex-wrap gap-x-5 gap-y-3"
              >
                {[
                  { label: "Software Development Services", to: "/services" },
                  { label: "Technology Stack", to: "/technology" },
                  { label: "Industry Solutions", to: "/industries" },
                  { label: "Portfolio", to: "/portfolio" },
                  { label: "AI & Automation", to: "/ai" },
                  { label: "Cloud Engineering", to: "/cloud" },
                  { label: "Cybersecurity", to: "/cybersecurity" },
                  { label: "Contact ADYANTA", to: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </section>

            {/* COMPANY FOCUS */}
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Company
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    ADYANTA Technologies Pvt. Ltd.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Software engineering and digital transformation company
                    based in Navi Mumbai.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Technology
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Enterprise Engineering
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Custom software, e-governance, AI, automation, cloud,
                    cybersecurity and business applications.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Knowledge
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Practical Engineering Insights
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Technical articles covering architecture, implementation
                    patterns and software technology decisions.
                  </p>
                </div>
              </div>
            </div>

            {/* FINAL CTA */}
            <section
              aria-labelledby="insights-cta-heading"
              className="overflow-hidden rounded-2xl bg-[#071A3D] px-6 py-10 text-center text-white sm:px-10 sm:py-12"
            >
              <BookOpen
                className="mx-auto h-8 w-8 text-amber-400"
                aria-hidden="true"
              />

              <h2
                id="insights-cta-heading"
                className="mt-4 font-display text-2xl font-bold sm:text-3xl"
              >
                Have a Software Engineering Challenge?
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                Discuss your software requirements, system architecture,
                automation opportunities or digital transformation goals with
                the ADYANTA Technologies team.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                  asChild
                  className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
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
                  variant="outline"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/contact">Contact Our Team</Link>
                </Button>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
};

export default InsightsIndexPage;