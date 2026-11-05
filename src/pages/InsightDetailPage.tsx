
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Facebook,
  Linkedin,
  MessageCircle,
  Send,
  Share2,
  User,
  X as XIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { BLOG_ARTICLES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

type ArticleRecord = (typeof BLOG_ARTICLES)[number];

type ArticleSection = {
  heading?: string;
  title?: string;
  content?: string;
  body?: string;
};

type ArticleWithContent = ArticleRecord & {
  summary?: string;
  content?: string | string[];
  body?: string | string[];
  sections?: ArticleSection[];
};

const COMPANY_LINKS = [
  { label: "Software Development Services", path: "/services" },
  { label: "Technology & Architecture", path: "/technology" },
  { label: "Industry Solutions", path: "/industries" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "AI & Automation", path: "/ai" },
  { label: "Cybersecurity", path: "/cybersecurity" },
  { label: "Contact ADYANTA", path: "/contact" },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop";

const getArticleDate = (value: string): string | undefined => {
  if (!value) return undefined;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toISOString().slice(0, 10);
};

const getArticleBody = (
  article: ArticleWithContent,
): Array<{ heading?: string; content: string }> => {
  const result: Array<{ heading?: string; content: string }> = [];

  const addText = (value: string | string[] | undefined) => {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (typeof item === "string" && item.trim()) {
          result.push({ content: item.trim() });
        }
      });
      return;
    }

    if (typeof value === "string" && value.trim()) {
      value
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .forEach((paragraph) => result.push({ content: paragraph }));
    }
  };

  if (article.sections?.length) {
    article.sections.forEach((section) => {
      const content = section.content ?? section.body;

      if (typeof content === "string" && content.trim()) {
        result.push({
          heading: section.heading ?? section.title,
          content: content.trim(),
        });
      }
    });
  }

  if (result.length === 0) {
    addText(article.content ?? article.body);
  }

  return result;
};

export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  const article = BLOG_ARTICLES.find((item) => item.slug === slug);

  const relatedArticles = useMemo(() => {
    if (!article) return [];

    return BLOG_ARTICLES.filter((item) => item.slug !== article.slug)
      .sort((a, b) => {
        const aMatch = a.category === article.category ? 1 : 0;
        const bMatch = b.category === article.category ? 1 : 0;

        if (aMatch !== bMatch) return bMatch - aMatch;

        const aDate = getArticleDate(a.publishedDate)?.valueOf() ?? "";
        const bDate = getArticleDate(b.publishedDate)?.valueOf() ?? "";

        return String(bDate).localeCompare(String(aDate));
      })
      .slice(0, 3);
  }, [article]);

  useEffect(() => {
    if (!shareOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        shareMenuRef.current &&
        !shareMenuRef.current.contains(event.target as Node)
      ) {
        setShareOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShareOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [shareOpen]);

  useEffect(() => {
    if (!copied) return;

    const timeoutId = window.setTimeout(() => setCopied(false), 2200);

    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const currentArticle = article as ArticleWithContent;
  const articleUrl = `${SITE_URL}/insights/${article.slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const encodedText = encodeURIComponent(
    `${article.title} - ${article.excerpt}`,
  );

  const articleBody = getArticleBody(currentArticle);
  const publishedDate = getArticleDate(article.publishedDate);
  const tags = article.tags ?? [];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    ...(tags.length > 0 ? { keywords: tags.join(", ") } : {}),
    ...(publishedDate
      ? {
          datePublished: publishedDate,
        }
      : {}),
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      url: SITE_URL,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: COMPANY_NAME,
      url: SITE_URL,
    },
  };

  const openShareWindow = (url: string) => {
    window.open(
      url,
      "_blank",
      "noopener,noreferrer,width=700,height=650",
    );
    setShareOpen(false);
  };

  const shareOnWhatsApp = () => {
    openShareWindow(
      `https://wa.me/?text=${encodeURIComponent(
        `${article.title} ${articleUrl}`,
      )}`,
    );
  };

  const shareOnFacebook = () => {
    openShareWindow(
      `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    );
  };

  const shareOnLinkedIn = () => {
    openShareWindow(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    );
  };

  const shareOnX = () => {
    openShareWindow(
      `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    );
  };

  const shareOnTelegram = () => {
    openShareWindow(
      `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    );
  };

  const copyArticleLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(articleUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = articleUrl;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();

        const successful = document.execCommand("copy");
        document.body.removeChild(textArea);

        if (!successful) {
          throw new Error("Copy command was unsuccessful");
        }
      }

      setCopied(true);
      setShareOpen(false);
    } catch {
      setCopied(false);
    }
  };

  const ShareMenu = () => (
    <div className="relative" ref={shareMenuRef}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setShareOpen((current) => !current)}
        aria-label="Share this article"
        aria-expanded={shareOpen}
        aria-haspopup="menu"
      >
        {copied ? (
          <>
            <Check
              className="mr-1.5 h-4 w-4 text-emerald-500"
              aria-hidden="true"
            />
            Link Copied
          </>
        ) : (
          <>
            <Share2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Share Article
          </>
        )}
      </Button>

      {shareOpen && (
        <div
          className="absolute bottom-full right-0 z-50 mb-2 w-64 rounded-xl border border-border bg-card p-3 shadow-xl sm:top-full sm:bottom-auto sm:mt-2 sm:mb-0"
          role="menu"
          aria-label="Article sharing options"
        >
          <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Share this article
          </p>

          <div className="space-y-1">
            <button
              type="button"
              onClick={shareOnWhatsApp}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              role="menuitem"
            >
              <MessageCircle
                className="h-4 w-4 text-emerald-500"
                aria-hidden="true"
              />
              WhatsApp
            </button>

            <button
              type="button"
              onClick={shareOnFacebook}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              role="menuitem"
            >
              <Facebook
                className="h-4 w-4 text-blue-600"
                aria-hidden="true"
              />
              Facebook
            </button>

            <button
              type="button"
              onClick={shareOnLinkedIn}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              role="menuitem"
            >
              <Linkedin
                className="h-4 w-4 text-blue-700"
                aria-hidden="true"
              />
              LinkedIn
            </button>

            <button
              type="button"
              onClick={shareOnX}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              role="menuitem"
            >
              <XIcon className="h-4 w-4" aria-hidden="true" />
              X / Twitter
            </button>

            <button
              type="button"
              onClick={shareOnTelegram}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-sky-500/10 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              role="menuitem"
            >
              <Send
                className="h-4 w-4 text-sky-500"
                aria-hidden="true"
              />
              Telegram
            </button>

            <div className="my-2 border-t border-border" />

            <button
              type="button"
              onClick={copyArticleLink}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted"
              role="menuitem"
            >
              {copied ? (
                <Check
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
              ) : (
                <Copy
                  className="h-4 w-4 text-amber-500"
                  aria-hidden="true"
                />
              )}
              {copied ? "Link Copied" : "Copy Article Link"}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title={`${article.title} | ADYANTA Insights | ${COMPANY_NAME}`}
        description={article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
        type="article"
        author={article.author}
        publishedTime={publishedDate}
        ogImage={HERO_IMAGE}
        ogImageAlt={`${article.title} - ADYANTA Technologies Insights`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex-1">
        <BreadcrumbHero
          title={article.title}
          subtitle={`Published on ${article.publishedDate} by ${article.author} • ${article.readTime} read`}
          badge={article.category}
          breadcrumbs={[
            { label: "Insights", path: "/insights" },
            { label: article.title },
          ]}
          bgImage={HERO_IMAGE}
        />

        <article
          itemScope
          itemType="https://schema.org/Article"
          className="bg-background"
        >
          <meta itemProp="headline" content={article.title} />
          <meta itemProp="url" content={articleUrl} />
          <meta itemProp="author" content={article.author} />
          <meta itemProp="publisher" content={COMPANY_NAME} />
          <meta itemProp="articleSection" content={article.category} />

          {publishedDate && (
            <meta itemProp="datePublished" content={publishedDate} />
          )}

          <section
            aria-labelledby="article-meta-heading"
            className="border-b border-border/60 bg-card"
          >
            <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
              <h2 id="article-meta-heading" className="sr-only">
                Article Information
              </h2>

              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <span>
                      Published:{" "}
                      {publishedDate ? (
                        <time
                          dateTime={publishedDate}
                          itemProp="datePublished"
                          className="font-semibold text-foreground"
                        >
                          {article.publishedDate}
                        </time>
                      ) : (
                        <strong className="text-foreground">
                          {article.publishedDate}
                        </strong>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <User
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <span>
                      Author:{" "}
                      <strong className="text-foreground">
                        {article.author}
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <span>
                      Reading time:{" "}
                      <strong className="text-foreground">
                        {article.readTime}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="sm:ml-auto">
                  <ShareMenu />
                </div>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="article-content-heading"
            className="py-12 sm:py-16"
          >
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <h2 id="article-content-heading" className="sr-only">
                Article Content
              </h2>

              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 sm:p-6">
                <p
                  itemProp="description"
                  className="text-sm leading-7 text-muted-foreground sm:text-base"
                >
                  {article.excerpt}
                </p>
              </div>

              {articleBody.length > 0 ? (
                <div
                  itemProp="articleBody"
                  className="prose prose-neutral mt-8 max-w-none prose-headings:scroll-mt-24 prose-headings:font-display prose-headings:tracking-tight prose-p:leading-8 prose-a:font-semibold prose-a:text-amber-700 prose-a:underline-offset-4 dark:prose-invert dark:prose-a:text-amber-400"
                >
                  {articleBody.map((section, index) => (
                    <section
                      key={`${section.heading ?? "paragraph"}-${index}`}
                      className="mb-7"
                    >
                      {section.heading && (
                        <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                          {section.heading}
                        </h2>
                      )}

                      <p className="whitespace-pre-line text-sm leading-8 text-muted-foreground sm:text-base">
                        {section.content}
                      </p>
                    </section>
                  ))}
                </div>
              ) : (
                <div className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <BookOpen
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        About this insight
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {currentArticle.summary?.trim() ||
                          "This article is part of ADYANTA Technologies' engineering insights collection. The article summary is shown above. Full article content can be added to the article record to publish the complete technical discussion here."}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {tags.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Topics:
                    </span>

                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <section
                aria-labelledby="author-heading"
                className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  >
                    <User className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      Written By
                    </span>

                    <h3
                      id="author-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      {article.author}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Technical insights published by{" "}
                      <strong className="text-foreground">
                        {COMPANY_NAME}
                      </strong>
                      .
                    </p>
                  </div>
                </div>
              </section>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                <Button asChild variant="outline" size="sm">
                  <Link to="/insights">
                    <ArrowLeft
                      className="mr-1.5 h-4 w-4"
                      aria-hidden="true"
                    />
                    Back to Insights
                  </Link>
                </Button>

                <ShareMenu />
              </div>
            </div>
          </section>
        </article>

        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="border-t border-border bg-muted/20 py-12 sm:py-16"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8 max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Continue Reading</span>
                </div>

                <h2
                  id="related-articles-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Related Engineering Insights
                </h2>

                <p className="text-sm leading-7 text-muted-foreground">
                  Explore more perspectives on software engineering,
                  enterprise architecture, automation, security and digital
                  transformation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((relatedArticle) => (
                  <article
                    key={relatedArticle.id}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground/80">
                        {relatedArticle.category}
                      </span>

                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {relatedArticle.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      <Link
                        to={`/insights/${relatedArticle.slug}`}
                        className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        {relatedArticle.title}
                      </Link>
                    </h3>

                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {relatedArticle.excerpt}
                    </p>

                    {relatedArticle.tags?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {relatedArticle.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-muted px-2 py-1 text-[10px] text-muted-foreground"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 border-t border-border/60 pt-4">
                      <Link
                        to={`/insights/${relatedArticle.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                      >
                        Read Article
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button asChild variant="outline">
                  <Link to="/insights">
                    View All Insights
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        )}

        <section
          aria-labelledby="explore-heading"
          className="border-t border-border bg-background py-12 sm:py-14"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 sm:p-8">
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h2
                    id="explore-heading"
                    className="font-display text-xl font-bold text-foreground sm:text-2xl"
                  >
                    Explore ADYANTA Technologies
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Learn about our software engineering capabilities,
                    technology stack, industry solutions and projects.
                  </p>
                </div>
              </div>

              <nav
                aria-label="Related ADYANTA Technologies resources"
                className="mt-6 flex flex-wrap gap-x-5 gap-y-3"
              >
                {COMPANY_LINKS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-sm font-semibold text-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-amber-500/15 pt-6">
                <Button asChild>
                  <Link to="/contact">
                    Discuss Your Project
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button asChild variant="outline">
                  <Link to="/get-a-quote">Request a Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default InsightDetailPage;
