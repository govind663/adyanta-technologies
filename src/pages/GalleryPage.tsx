import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Image as ImageIcon,
  ZoomIn,
  X,
  ExternalLink,
  Tag,
  ArrowRight,
  Filter,
  ShieldCheck,
  Search,
  Building2,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { INITIAL_GALLERY_ITEMS } from "@/data/galleryData";
import { GalleryItem } from "@/types/adyanta";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const CATEGORIES = [
  "All",
  "Technology",
  "Software",
  "AI",
  "Cloud",
  "Web",
  "Mobile",
  "ERP/CRM",
  "Healthcare",
  "Government",
  "Manufacturing",
  "Events",
  "Office/Team",
];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return INITIAL_GALLERY_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      if (!normalizedSearch) {
        return matchesCategory;
      }

      const searchableText = [
        item.title,
        item.caption,
        item.altText,
        item.category,
        ...(item.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        searchableText.includes(normalizedSearch)
      );
    });
  }, [activeCategory, normalizedSearch]);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  const gallerySchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/gallery#collection`,
    url: `${SITE_URL}/gallery`,
    name: "Media & Engineering Gallery | ADYANTA Technologies",
    description:
      "Explore ADYANTA Technologies visual media covering software engineering, AI, cloud infrastructure, web and mobile development, enterprise applications, e-governance, manufacturing technology and corporate technology.",
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${SITE_URL}/gallery#gallery-list`,
      name: "ADYANTA Technologies Media Gallery",
      numberOfItems: INITIAL_GALLERY_ITEMS.length,
      itemListElement: INITIAL_GALLERY_ITEMS.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${SITE_URL}/gallery#${item.id}`,
        item: {
          "@type": "ImageObject",
          name: item.title,
          description: item.caption,
          contentUrl: item.imageUrl,
          thumbnailUrl: item.imageUrl,
          caption: item.caption,
        },
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Media & Engineering Gallery | ADYANTA Technologies"
        description="Explore the ADYANTA Technologies media gallery featuring software engineering, AI, cloud infrastructure, web and mobile development, enterprise applications, e-governance, manufacturing technology and corporate visuals from Navi Mumbai."
        canonicalPath="/gallery"
        type="website"
        schemaData={gallerySchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Media & Engineering Gallery"
          subtitle="Explore visual insights into ADYANTA Technologies software engineering, enterprise platforms, AI solutions, cloud infrastructure, digital transformation and corporate technology."
          badge="Technology & Infrastructure Assets"
          breadcrumbs={[{ label: "Media Gallery" }]}
          bgImage="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1920&auto=format&fit=crop"
        />

        <section
          aria-labelledby="gallery-heading"
          className="py-12 md:py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            {/* INTRO */}
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ImageIcon
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Official Media Repository</span>
              </div>

              <h2
                id="gallery-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                ADYANTA Technologies Visual Gallery
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Browse visual assets related to ADYANTA Technologies
                software development, AI and automation, cloud engineering,
                enterprise applications, e-governance, mobile technology,
                manufacturing systems and corporate activities.
              </p>
            </div>

            {/* SEARCH + CATEGORY FILTER */}
            <div className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm">
              {/* Search */}
              <div className="w-full">
                <label
                  htmlFor="gallery-search"
                  className="mb-2 block text-xs font-semibold text-foreground"
                >
                  Search Gallery
                </label>

                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <Input
                    id="gallery-search"
                    name="gallery-search"
                    type="search"
                    inputMode="search"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search technology, AI, software, cloud, government..."
                    className="h-11 pl-9 pr-10 text-sm"
                    aria-label="Search gallery items"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                      aria-label="Clear gallery search"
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
                    Filter by Category
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
                  aria-label="Gallery categories"
                >
                  {CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                          isActive
                            ? "bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20"
                            : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        aria-pressed={isActive}
                        aria-label={`Show ${
                          category === "All"
                            ? "all gallery items"
                            : `${category} gallery items`
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* FILTER STATUS */}
            <div
              className="flex flex-wrap items-center justify-between gap-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-xs text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {filteredItems.length}
                </strong>{" "}
                {filteredItems.length === 1
                  ? "gallery asset"
                  : "gallery assets"}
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

            {/* GALLERY GRID */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-amber-500"
                    onClick={() => setSelectedItem(item)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setSelectedItem(item);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${item.title} gallery preview`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={item.imageUrl}
                        alt={item.altText}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                        <span className="flex items-center gap-1 text-xs font-semibold text-amber-300">
                          <ZoomIn
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Click to Expand</span>
                        </span>

                        <span className="rounded bg-amber-500/80 px-2 py-0.5 text-[10px] font-bold text-[#071A3D]">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between space-y-2 p-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            {item.category}
                          </span>

                          {item.featured && (
                            <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                              Featured Asset
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-base font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          {item.title}
                        </h3>

                        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                          {item.caption}
                        </p>
                      </div>

                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 border-t border-border/50 pt-3">
                          {item.tags.map((tag, index) => (
                            <span
                              key={`${item.id}-tag-${index}`}
                              className="inline-flex items-center gap-1 rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                            >
                              <Tag
                                className="h-2.5 w-2.5"
                                aria-hidden="true"
                              />
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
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
                  No Gallery Assets Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                  No gallery item matches your current search or selected
                  category. Try another keyword or reset the filters.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={clearFilters}
                >
                  Reset Gallery Filters
                </Button>
              </div>
            )}

            {/* SEO SUPPORTING CONTENT */}
            <div className="grid grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-3">
              <div className="space-y-2">
                <ShieldCheck
                  className="h-5 w-5 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="font-display text-base font-bold text-foreground">
                  Enterprise Software Engineering
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Explore visual assets connected with enterprise software,
                  business applications, custom development and digital
                  transformation projects.
                </p>
              </div>

              <div className="space-y-2">
                <Code2
                  className="h-5 w-5 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="font-display text-base font-bold text-foreground">
                  AI, Cloud &amp; Modern Technology
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Discover media related to AI solutions, automation, cloud
                  engineering, web development, mobile applications and
                  technology infrastructure.
                </p>
              </div>

              <div className="space-y-2">
                <Building2
                  className="h-5 w-5 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="font-display text-base font-bold text-foreground">
                  Navi Mumbai Technology Company
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {COMPANY_NAME} operates from Mansarover Complex, Kamothe,
                  Sector-34, Navi Mumbai, Maharashtra, India.
                </p>
              </div>
            </div>

            {/* LIGHTBOX MODAL */}
            {selectedItem && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
                onClick={() => setSelectedItem(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="gallery-modal-title"
                aria-describedby="gallery-modal-description"
              >
                <div
                  className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  {/* MODAL HEADER */}
                  <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/30 px-6 py-4">
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {selectedItem.category} Asset
                      </span>

                      <h2
                        id="gallery-modal-title"
                        className="truncate font-display text-lg font-bold text-foreground"
                      >
                        {selectedItem.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedItem(null)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                      aria-label="Close gallery preview"
                      title="Close preview"
                    >
                      <X
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* MODAL BODY */}
                  <div className="space-y-4 overflow-y-auto p-6">
                    <div className="flex max-h-[500px] items-center justify-center overflow-hidden rounded-xl bg-black">
                      <img
                        src={selectedItem.imageUrl}
                        alt={selectedItem.altText}
                        width={1200}
                        height={750}
                        decoding="async"
                        className="max-h-[500px] w-auto object-contain"
                      />
                    </div>

                    <div className="space-y-2">
                      <p
                        id="gallery-modal-description"
                        className="text-sm leading-relaxed text-foreground"
                      >
                        {selectedItem.caption}
                      </p>

                      <p className="text-xs italic text-muted-foreground">
                        Image description: {selectedItem.altText}
                      </p>
                    </div>

                    {selectedItem.tags &&
                      selectedItem.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3">
                          <span className="mr-1 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                            <Tag
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Associated Topics:
                          </span>

                          {selectedItem.tags.map((tag, index) => (
                            <span
                              key={`${selectedItem.id}-modal-tag-${index}`}
                              className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>

                  {/* MODAL FOOTER */}
                  <div className="flex flex-col gap-3 border-t border-border bg-muted/20 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-muted-foreground">
                      {COMPANY_NAME} Official Media Repository
                    </span>

                    <div className="flex items-center gap-3">
                      {selectedItem.imageUrl && (
                        <a
                          href={selectedItem.imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                          aria-label="Open full size gallery image"
                        >
                          <span>Open Image</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedItem(null)}
                      >
                        Close
                      </Button>

                      <Button
                        size="sm"
                        asChild
                        className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                      >
                        <Link
                          to="/contact"
                          aria-label="Discuss a technology project with ADYANTA Technologies"
                        >
                          Discuss Architecture
                          <ArrowRight
                            className="ml-1.5 h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};