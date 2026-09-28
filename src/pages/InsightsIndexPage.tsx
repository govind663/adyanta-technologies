import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Clock,
  ArrowRight,
  Search,
  Filter,
  X,
  BookOpen,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { BLOG_ARTICLES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const InsightsIndexPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(BLOG_ARTICLES.map((article) => article.category)),
    );

    return ["All", ...uniqueCategories];
  }, []);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === "All" ||
        article.category === activeCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableContent = [
        article.title,
        article.category,
        article.excerpt,
        article.summary,
        ...(article.tags || []),
        article.publishedDate,
        article.readTime,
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

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  const articleSchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/insights#collection`,
    url: `${SITE_URL}/insights`,
    name: "ADYANTA Technologies Insights & Engineering Articles",
    description:
      "Technical perspectives, architectural deep-dives, software engineering insights, e-governance technology, cloud security, AI automation and enterprise software architecture from ADYANTA Technologies.",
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
        url: `${SITE_URL}/insights/${article.slug}`,
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Insights, Engineering Whitepapers & Technology Articles"
        description="Read ADYANTA Technologies engineering insights on custom software development, Laravel, React, e-governance, AI automation, cloud security, enterprise architecture, cybersecurity and digital transformation."
        canonicalPath="/insights"
        schemaData={articleSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Insights & Engineering Whitepapers"
          subtitle="Technical perspectives, architecture notes, software engineering insights, e-governance technology, cloud security, AI automation and enterprise development lessons from ADYANTA Technologies."
          badge="Technical Perspectives & Engineering Knowledge"
          breadcrumbs={[{ label: "Insights" }]}
          bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
        />

        <section
          aria-labelledby="insights-heading"
          className="bg-background py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            {/* INTRO */}
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <BookOpen
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>ADYANTA Engineering Knowledge Hub</span>
              </div>

              <h2
                id="insights-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Software Engineering Insights, Architecture &amp; Technology
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore practical engineering perspectives from ADYANTA
                Technologies covering custom software development, enterprise
                architecture, e-governance systems, AI and automation, cloud
                infrastructure, cybersecurity, performance and digital
                transformation.
              </p>
            </div>

            {/* SEARCH + CATEGORY FILTER */}
            <div className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
                {/* Search */}
                <div className="space-y-2">
                  <label
                    htmlFor="insights-search"
                    className="text-xs font-semibold text-foreground"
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
                      name="insights-search"
                      type="search"
                      inputMode="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={(event) =>
                        setSearchQuery(event.target.value)
                      }
                      placeholder="Search Laravel, React, AI, cloud, security..."
                      className="h-11 pl-9 pr-10 text-sm"
                      aria-label="Search engineering articles"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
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

                {/* Category */}
                <div className="space-y-2 lg:min-w-[260px]">
                  <span className="block text-xs font-semibold text-foreground">
                    Filter by Category
                  </span>

                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    <Filter
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    {categories.map((category) => {
                      const isActive =
                        activeCategory === category;

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() =>
                            setActiveCategory(category)
                          }
                          className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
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
            </div>

            {/* RESULTS STATUS */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-xs text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {filteredArticles.length}
                </strong>{" "}
                {filteredArticles.length === 1
                  ? "article"
                  : "articles"}
                {activeCategory !== "All"
                  ? ` in ${activeCategory}`
                  : ""}
                {searchQuery.trim()
                  ? ` matching "${searchQuery.trim()}"`
                  : ""}
                .
              </p>

              {(searchQuery || activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                >
                  Clear All Filters
                </button>
              )}
            </div>

            {/* ARTICLE GRID */}
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map((article) => {
                  const articleUrl = `/insights/${article.slug}`;

                  return (
                    <article
                      key={article.id}
                      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                          <span className="rounded bg-muted px-2.5 py-0.5 font-medium text-foreground/80">
                            {article.category}
                          </span>

                          <span className="flex shrink-0 items-center gap-1">
                            <Clock
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>{article.readTime}</span>
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            <Link
                              to={articleUrl}
                              className="rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                              aria-label={`Read ${article.title}`}
                            >
                              {article.title}
                            </Link>
                          </h3>

                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {article.excerpt}
                          </p>
                        </div>

                        {article.tags &&
                          article.tags.length > 0 && (
                            <div
                              className="flex flex-wrap gap-1 pt-2"
                              aria-label={`Topics covered in ${article.title}`}
                            >
                              {article.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-6 text-xs text-muted-foreground">
                        <time>{article.publishedDate}</time>

                        <Link
                          to={articleUrl}
                          className="inline-flex items-center gap-1 rounded-sm font-semibold text-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                          aria-label={`Read full article: ${article.title}`}
                        >
                          Read Article
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* EMPTY SEARCH STATE */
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
                  No Articles Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                  No engineering article matches your current search or
                  category filter. Try another keyword or reset the filters.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={clearFilters}
                >
                  Reset Article Filters
                </Button>
              </div>
            )}

            {/* SEO INTERNAL LINKS / TOPICS */}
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
                  Continue exploring ADYANTA Technologies software engineering
                  services, technical capabilities, industry solutions and
                  published project information.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA Technologies pages"
                className="mt-5 flex flex-wrap gap-x-5 gap-y-3"
              >
                <Link
                  to="/services"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/technology"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Technology Stack
                </Link>

                <Link
                  to="/industries"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Industry Solutions
                </Link>

                <Link
                  to="/portfolio"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/ai"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  AI &amp; Automation
                </Link>

                <Link
                  to="/cybersecurity"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cybersecurity
                </Link>

                <Link
                  to="/contact"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Contact ADYANTA
                </Link>
              </nav>
            </section>

            {/* BOTTOM COMPANY FOCUS */}
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Company
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    ADYANTA Technologies Pvt. Ltd.
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Software engineering and digital transformation company
                    based in Navi Mumbai.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Focus
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Enterprise Technology
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Custom software, e-governance, AI, automation, cloud,
                    cybersecurity and business applications.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Knowledge
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                    Engineering Insights
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Practical technical articles designed to explain
                    architecture, implementation patterns and technology
                    decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};