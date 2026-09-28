import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { FAQ_ITEMS, COMPANY_INFO } from "@/data/mockData";

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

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

  const faqSchema = {
    "@type": "FAQPage",
    "@id": "https://adyanta.shivshaktiequipments.com/faq#faqpage",
    url: "https://adyanta.shivshaktiequipments.com/faq",
    name: "Frequently Asked Questions | ADYANTA Technologies",
    description:
      "Frequently asked questions about ADYANTA Technologies software development, enterprise applications, e-governance, AI automation, cybersecurity, digital transformation and business engagement.",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Frequently Asked Questions (FAQ) | ADYANTA Technologies"
        description="Find answers to common questions about ADYANTA Technologies' custom software development, Laravel and React applications, ERP, CRM, HRMS, e-governance, AI automation, cybersecurity, cloud engineering and digital transformation services."
        canonicalPath="/faq"
        type="website"
        schemaData={faqSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Frequently Asked Questions"
          subtitle="Transparent answers about ADYANTA Technologies software engineering services, development process, e-governance platforms, AI automation, security practices and client engagement."
          badge="Knowledge Repository"
          breadcrumbs={[{ label: "FAQ" }]}
          bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
        />

        {/* SEARCH + CATEGORY FILTER */}
        <section
          aria-labelledby="faq-search-heading"
          className="border-b border-border/60 bg-card py-8"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row">
            <div className="space-y-3">
              <h2
                id="faq-search-heading"
                className="sr-only"
              >
                Search Frequently Asked Questions
              </h2>

              <div
                className="flex flex-wrap gap-2"
                aria-label="FAQ categories"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                      aria-pressed={isActive}
                      aria-label={
                        category === "all"
                          ? "Show all frequently asked questions"
                          : `Show ${category} frequently asked questions`
                      }
                    >
                      {category === "all"
                        ? "All Questions"
                        : category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full md:w-72">
              <label
                htmlFor="faq-search"
                className="sr-only"
              >
                Search FAQ questions and answers
              </label>

              <Search
                className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />

              <Input
                id="faq-search"
                name="faq-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                placeholder="Search questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 pl-9 pr-3 text-xs"
                aria-label="Search frequently asked questions"
              />
            </div>
          </div>
        </section>

        {/* FAQ CONTENT */}
        <section
          aria-labelledby="faq-content-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6">
            <div className="mb-8 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <HelpCircle
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>ADYANTA Knowledge Base</span>
              </div>

              <h2
                id="faq-content-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Answers About ADYANTA Technologies
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Browse answers related to software development, enterprise
                applications, technology architecture, AI, cybersecurity,
                e-governance and our client engagement process.
              </p>

              <p
                className="text-xs text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                Showing{" "}
                <strong className="text-foreground">
                  {filteredFaqs.length}
                </strong>{" "}
                {filteredFaqs.length === 1 ? "question" : "questions"}
                {activeCategory !== "all"
                  ? ` in ${activeCategory}`
                  : ""}
                {search.trim() ? ` matching "${search.trim()}"` : ""}.
              </p>
            </div>

            {filteredFaqs.map((faq) => (
              <article
                key={faq.id}
                className="space-y-2.5 rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-amber-500/30 hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  <span>{faq.category}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  {faq.question}
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </article>
            ))}

            {filteredFaqs.length === 0 && (
              <div
                className="rounded-xl border border-border bg-card py-16 text-center text-sm text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                <HelpCircle
                  className="mx-auto mb-4 h-8 w-8 text-muted-foreground/60"
                  aria-hidden="true"
                />

                <h3 className="font-display text-lg font-bold text-foreground">
                  No Questions Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed">
                  No FAQ matched your current search or category filter. Try a
                  different keyword or contact the ADYANTA Technologies team
                  directly.
                </p>

                <div className="mt-5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("all");
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}

            {/* CONTACT CTA */}
            <div className="space-y-4 pt-8 text-center">
              <div className="mx-auto max-w-2xl space-y-2">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Need More Information?
                </h2>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Have a technical, commercial, enterprise software or
                  compliance question that is not covered in this FAQ? Contact
                  ADYANTA Technologies directly.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  asChild
                  className="bg-primary text-primary-foreground"
                >
                  <Link
                    to="/contact"
                    aria-label="Contact ADYANTA Technologies"
                  >
                    Contact Our Team
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button asChild variant="outline">
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask ADYANTA Technologies a question on WhatsApp"
                  >
                    <MessageSquare
                      className="mr-2 h-4 w-4"
                      aria-hidden="true"
                    />
                    Ask via WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {/* SEO INTERNAL LINKS */}
            <nav
              aria-label="Related ADYANTA Technologies pages"
              className="border-t border-border pt-8"
            >
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs">
                <Link
                  to="/services"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/industries"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Industry Solutions
                </Link>

                <Link
                  to="/technology"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Technology Stack
                </Link>

                <Link
                  to="/portfolio"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/insights"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Engineering Insights
                </Link>

                <Link
                  to="/about"
                  className="font-medium text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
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