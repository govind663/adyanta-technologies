import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  ArrowRight,
  MessageSquare,
  ChevronDown,
  X,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { FAQ_ITEMS, COMPANY_INFO } from "@/data/mockData";

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const FAQ_TITLE = "Frequently Asked Questions (FAQ)";
const FAQ_DESCRIPTION =
  "Find answers to common questions about ADYANTA Technologies' custom software development, Laravel and React applications, ERP, CRM, HRMS, e-governance, AI automation, cybersecurity, cloud engineering and digital transformation services.";

/** Escape HTML-sensitive characters before inserting JSON-LD into a script. */
const serializeJsonLd = (value: Record<string, unknown>): string =>
  JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    const replacements: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029",
    };

    return replacements[character];
  });

export const FaqPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const faqs = FAQ_ITEMS as FaqItem[];

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(faqs.map((faq) => faq.category)))],
    [faqs],
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesSearch =
        !normalizedSearch ||
        faq.question.toLowerCase().includes(normalizedSearch) ||
        faq.answer.toLowerCase().includes(normalizedSearch) ||
        faq.category.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        activeCategory === "all" || faq.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [faqs, normalizedSearch, activeCategory]);

  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE_URL}/faq#faqpage`,
      url: `${SITE_URL}/faq`,
      name: `${FAQ_TITLE} | ADYANTA Technologies`,
      description: FAQ_DESCRIPTION,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    }),
    [faqs],
  );

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Page-level SEO metadata */}
      <PageMeta
        title={FAQ_TITLE}
        description={FAQ_DESCRIPTION}
        canonicalPath="/faq"
        type="website"
        ogImage="/assets/images/logo-dark.png"
        ogImageAlt="ADYANTA Technologies - From Origin to Infinity"
      />

      {/* FAQ structured data: kept separate because PageMeta does not accept schemaData. */}
      <script
        id="adyanta-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      <BreadcrumbHero
        title="Frequently Asked Questions"
        subtitle="Transparent answers about ADYANTA Technologies software engineering services, development process, e-governance platforms, AI automation, security practices and client engagement."
        badge="Knowledge Repository"
        breadcrumbs={[{ label: "FAQ" }]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Search and category filters */}
        <section
          aria-labelledby="faq-search-heading"
          className="relative overflow-hidden border-b border-border/70 bg-card"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-500/[0.04] via-transparent to-blue-500/[0.04]" aria-hidden="true" />

          <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Browse the Knowledge Base</span>
                </div>
                <h2 id="faq-search-heading" className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  How can we help you?
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Search by keyword or select a category to find relevant answers.
                </p>
              </div>

              <div className="relative w-full lg:max-w-sm">
                <label htmlFor="faq-search" className="sr-only">
                  Search FAQ questions and answers
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="faq-search"
                  name="faq-search"
                  type="search"
                  inputMode="search"
                  autoComplete="off"
                  placeholder="Search questions and answers..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-11 rounded-xl border-border bg-background pl-10 pr-10 text-sm shadow-sm focus-visible:ring-amber-500"
                  aria-label="Search frequently asked questions"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear FAQ search"
                    className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" aria-label="FAQ categories">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                const categoryCount =
                  category === "all"
                    ? faqs.length
                    : faqs.filter((faq) => faq.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold capitalize transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                      isActive
                        ? "border-[#0B2A5B] bg-[#0B2A5B] text-white shadow-sm dark:border-amber-400 dark:bg-amber-400 dark:text-[#071A3D]"
                        : "border-border bg-background text-muted-foreground hover:border-amber-500/50 hover:text-foreground"
                    }`}
                    aria-pressed={isActive}
                    aria-label={
                      category === "all"
                        ? "Show all frequently asked questions"
                        : `Show ${category} frequently asked questions`
                    }
                  >
                    <span>{category === "all" ? "All Questions" : category}</span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${isActive ? "bg-white/15 text-white dark:bg-[#071A3D]/10 dark:text-[#071A3D]" : "bg-muted text-muted-foreground"}`}>
                      {categoryCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ content */}
        <section
          aria-labelledby="faq-content-heading"
          className="relative bg-background py-14 sm:py-20"
        >
          <div className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-amber-500/[0.04] blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/[0.04] blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
            <header className="mb-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ADYANTA Knowledge Base</span>
              </div>

              <h2
                id="faq-content-heading"
                className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl"
              >
                Answers About <span className="text-amber-600 dark:text-amber-400">ADYANTA Technologies</span>
              </h2>

              <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                Browse answers related to software development, enterprise applications,
                technology architecture, AI, cybersecurity, e-governance and our client
                engagement process.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
                <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
                  Showing <strong className="font-bold text-foreground">{filteredFaqs.length}</strong>{" "}
                  {filteredFaqs.length === 1 ? "question" : "questions"}
                  {activeCategory !== "all" ? ` in ${activeCategory}` : ""}
                  {search.trim() ? ` matching “${search.trim()}”` : ""}.
                </p>

                {(search || activeCategory !== "all") && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 transition-colors hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Clear filters
                  </button>
                )}
              </div>
            </header>

            {filteredFaqs.length > 0 ? (
              <div className="space-y-3">
                {filteredFaqs.map((faq, index) => (
                  <details
                    key={faq.id}
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 open:border-amber-500/40 open:shadow-md open:shadow-amber-500/[0.04] hover:border-amber-500/30"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500 sm:px-6">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                          {faq.category}
                        </span>
                        <span className="block font-display text-sm font-bold leading-6 text-foreground sm:text-base">
                          {faq.question}
                        </span>
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground transition-all duration-300 group-open:rotate-180 group-open:border-amber-500/40 group-open:bg-amber-500/10 group-open:text-amber-700 dark:group-open:text-amber-400">
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>

                    <div className="mx-5 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent sm:mx-6" />

                    <div className="pb-5 pl-[4.75rem] pr-5 pt-4 sm:pb-6 sm:pl-[5.25rem] sm:pr-6">
                      <p className="max-w-3xl whitespace-pre-line text-sm leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <div
                className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center"
                role="status"
                aria-live="polite"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <HelpCircle className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  No Questions Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  No FAQ matched your current search or category filter. Try a different
                  keyword or contact the ADYANTA Technologies team directly.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-6 border-border hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <X className="mr-2 h-4 w-4" aria-hidden="true" />
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Contact CTA */}
            <section className="relative mt-14 overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#071A3D] p-6 text-white shadow-xl sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" aria-hidden="true" />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Still Have Questions?</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Need More Information?
                  </h2>

                  <p className="text-sm leading-7 text-slate-300">
                    Have a technical, commercial, enterprise software or compliance
                    question that is not covered here? Contact ADYANTA Technologies
                    directly and share your requirements with our team.
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:min-w-48">
                  <Button asChild className="h-11 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-400">
                    <Link to="/contact" aria-label="Contact ADYANTA Technologies">
                      Contact Our Team
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="h-11 border-white/25 bg-white/5 font-semibold text-white hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-300"
                  >
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Ask ADYANTA Technologies a question on WhatsApp"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                      Ask via WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </section>

            {/* Related internal links */}
            <nav aria-label="Related ADYANTA Technologies pages" className="border-t border-border pt-8">
              <p className="mb-4 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Explore More
              </p>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs">
                <Link to="/services" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  Software Development Services
                </Link>
                <Link to="/industries" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  Industry Solutions
                </Link>
                <Link to="/technology" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  Technology Stack
                </Link>
                <Link to="/portfolio" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  Verified Portfolio
                </Link>
                <Link to="/insights" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  Engineering Insights
                </Link>
                <Link to="/about" className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                  About ADYANTA
                </Link>
              </div>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
};

export default FaqPage;
