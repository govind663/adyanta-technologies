import React, { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  Calendar,
  User,
  Clock,
  ArrowRight,
  Share2,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Copy,
  Check,
  MessageCircle,
  Linkedin,
  Facebook,
  Send,
  X as XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { BLOG_ARTICLES } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const article = BLOG_ARTICLES.find(
    (item) => item.slug === slug,
  );

  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const relatedArticles = useMemo(() => {
    if (!article) {
      return [];
    }

    return BLOG_ARTICLES.filter(
      (item) => item.slug !== article.slug,
    )
      .sort((a, b) => {
        const aMatch = a.category === article.category ? 1 : 0;
        const bMatch = b.category === article.category ? 1 : 0;

        return bMatch - aMatch;
      })
      .slice(0, 3);
  }, [article]);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const articleUrl = `${SITE_URL}/insights/${article.slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const encodedText = encodeURIComponent(
    `${article.title} - ${article.excerpt}`,
  );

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
      `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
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
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard
      ) {
        await navigator.clipboard.writeText(articleUrl);
        setCopied(true);
        setShareOpen(false);

        window.setTimeout(() => {
          setCopied(false);
        }, 2200);
      }
    } catch {
      setCopied(false);
    }
  };

  const articleSchema = {
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${articleUrl}#webpage`,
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
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={`${article.title} | ADYANTA Insights`}
        description={article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
        type="article"
        schemaData={articleSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title={article.title}
          subtitle={`Published on ${article.publishedDate} by ${article.author} • ${article.readTime} read`}
          badge={article.category}
          breadcrumbs={[
            {
              label: "Insights",
              path: "/insights",
            },
            {
              label: article.title,
            },
          ]}
          bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
        />

        {/* ARTICLE */}
        <article
          itemScope
          itemType="https://schema.org/Article"
          className="bg-background"
        >
          {/* ARTICLE META */}
          <section
            aria-labelledby="article-meta-heading"
            className="border-b border-border/60 bg-card"
          >
            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
              <h2
                id="article-meta-heading"
                className="sr-only"
              >
                Article Information
              </h2>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>
                    Published:{" "}
                    <strong className="text-foreground">
                      {article.publishedDate}
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <User
                    className="h-4 w-4 text-amber-500"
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
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>
                    Reading time:{" "}
                    <strong className="text-foreground">
                      {article.readTime}
                    </strong>
                  </span>
                </div>

                {/* SHARE BUTTON */}
                <div className="relative ml-auto">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShareOpen((current) => !current)}
                    aria-label="Share this article on social media"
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
                        <Share2
                          className="mr-1.5 h-4 w-4"
                          aria-hidden="true"
                        />
                        Share Article
                      </>
                    )}
                  </Button>

                  {shareOpen && (
                    <div
                      className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-card p-3 shadow-xl"
                      role="menu"
                      aria-label="Social media sharing options"
                    >
                      <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Share on
                      </div>

                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={shareOnWhatsApp}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-600"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-600"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-700"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                          role="menuitem"
                        >
                          <XIcon
                            className="h-4 w-4 text-foreground"
                            aria-hidden="true"
                          />
                          X / Twitter
                        </button>

                        <button
                          type="button"
                          onClick={shareOnTelegram}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-sky-500/10 hover:text-sky-600"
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
              </div>
            </div>
          </section>

          {/* MAIN CONTENT */}
          <section
            aria-labelledby="article-content-heading"
            className="py-16"
          >
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <h2
                id="article-content-heading"
                className="sr-only"
              >
                {article.title} Article Content
              </h2>

              {/* EXCERPT */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5 text-sm italic leading-relaxed text-muted-foreground">
                <span itemProp="description">
                  "{article.excerpt}"
                </span>
              </div>

              {/* ARTICLE BODY */}
              <div
                itemProp="articleBody"
                className="prose prose-neutral mt-8 max-w-none space-y-5 text-sm leading-relaxed text-muted-foreground dark:prose-invert"
              >
                <p>
                  Modern digital systems increasingly support business
                  operations, citizen services and organizational
                  decision-making. For these applications, software
                  architecture needs to account for data integrity, user
                  workflows, security, maintainability and the operational
                  context in which the platform will be used.
                </p>

                <p>
                  ADYANTA Technologies approaches enterprise software
                  engineering by translating operational requirements into
                  structured application architecture. This includes defining
                  data models, business rules, access controls, API contracts,
                  user journeys and deployment requirements before expanding
                  the system into production-scale features.
                </p>

                <h3 className="pt-4 font-display text-xl font-bold text-foreground">
                  {article.title}
                </h3>

                <p>
                  The ideas discussed in this article are relevant to teams
                  evaluating custom software development, enterprise
                  applications, e-governance platforms, AI automation, cloud
                  infrastructure and digital transformation initiatives.
                </p>

                <h3 className="pt-4 font-display text-xl font-bold text-foreground">
                  Deterministic Software Architecture Principles
                </h3>

                <p>
                  Critical applications benefit from clearly defined state
                  transitions, validated inputs, explicit authorization rules,
                  reliable data relationships and observable application
                  behaviour. A strong architecture separates business logic
                  from presentation concerns while keeping the underlying data
                  model consistent and understandable.
                </p>

                <p>
                  At ADYANTA Technologies, software platforms can be built
                  using technologies such as Laravel and PHP for backend
                  development, React and TypeScript for modern interfaces,
                  SQL-based relational databases for structured business data,
                  APIs for system integration, and cloud or private
                  infrastructure based on deployment requirements.
                </p>

                <h3 className="pt-4 font-display text-xl font-bold text-foreground">
                  Security, Maintainability &amp; Data Responsibility
                </h3>

                <p>
                  Security should be considered throughout the software
                  lifecycle rather than added only after implementation.
                  Authentication, role-based access control, validation,
                  logging, secure configuration, dependency management and
                  controlled deployment practices can all contribute to a more
                  maintainable application.
                </p>

                <p>
                  Data ownership and application maintainability are also
                  important considerations for enterprise software. Clear
                  documentation, source-code management, database migration
                  practices and deployment procedures help organizations retain
                  greater visibility into their technology environment.
                </p>

                <h3 className="pt-4 font-display text-xl font-bold text-foreground">
                  Real-World Enterprise &amp; E-Governance Applications
                </h3>

                <p>
                  Software used for municipal or enterprise workflows often
                  needs to support multiple user roles, document processing,
                  approvals, reporting, notifications, dashboards and
                  audit-oriented records. These requirements make architecture,
                  workflow design and data modelling central to the success of
                  the project.
                </p>

                <p>
                  ADYANTA's published portfolio includes civic and enterprise
                  software projects that demonstrate the practical application
                  of web engineering, business workflow automation,
                  information systems and digital service delivery.
                </p>

                <h3 className="pt-4 font-display text-xl font-bold text-foreground">
                  Engineering for Long-Term Digital Transformation
                </h3>

                <p>
                  Digital transformation is not limited to replacing paper
                  forms with web pages. Successful transformation typically
                  involves understanding existing processes, eliminating
                  unnecessary manual steps, integrating systems, improving data
                  visibility and establishing a technical foundation that can
                  evolve with the organization.
                </p>

                <p>
                  This is where disciplined software engineering, automation,
                  cloud infrastructure, application security and data
                  integration can work together as part of a broader technology
                  strategy.
                </p>
              </div>

              {/* TAGS */}
              {article.tags?.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Topics:
                    </span>

                    {article.tags.map((tag) => (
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

              {/* AUTHOR AREA */}
              <section
                aria-labelledby="author-heading"
                className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  >
                    <User className="h-5 w-5" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      Written By
                    </span>

                    <h3
                      id="author-heading"
                      className="font-display text-lg font-bold text-foreground"
                      itemProp="author"
                    >
                      {article.author}
                    </h3>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Technical perspective published by{" "}
                      <strong className="text-foreground">
                        {COMPANY_NAME}
                      </strong>{" "}
                      as part of its engineering knowledge and insights
                      repository.
                    </p>
                  </div>
                </div>
              </section>

              {/* ARTICLE ACTIONS */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <Button asChild variant="outline" size="sm">
                  <Link to="/insights">
                    <ArrowLeft
                      className="mr-1.5 h-4 w-4"
                      aria-hidden="true"
                    />
                    Back to Insights
                  </Link>
                </Button>

                <div className="relative">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShareOpen((current) => !current)}
                    aria-label="Share this article on social media"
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
                        <Share2
                          className="mr-1.5 h-4 w-4"
                          aria-hidden="true"
                        />
                        Share Article
                      </>
                    )}
                  </Button>

                  {shareOpen && (
                    <div
                      className="absolute bottom-full right-0 z-50 mb-2 w-64 rounded-xl border border-border bg-card p-3 shadow-xl"
                      role="menu"
                      aria-label="Social media sharing options"
                    >
                      <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Share on
                      </div>

                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={shareOnWhatsApp}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-600"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-600"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-700"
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
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                          role="menuitem"
                        >
                          <XIcon
                            className="h-4 w-4 text-foreground"
                            aria-hidden="true"
                          />
                          X / Twitter
                        </button>

                        <button
                          type="button"
                          onClick={shareOnTelegram}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:bg-sky-500/10 hover:text-sky-600"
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
              </div>
            </div>
          </section>
        </article>

        {/* RELATED ARTICLES */}
        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="border-t border-border bg-muted/20 py-16"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8 max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <BookOpen
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Continue Reading</span>
                </div>

                <h2
                  id="related-articles-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Related Engineering Insights
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Explore more ADYANTA Technologies perspectives on software
                  engineering, enterprise architecture, AI, cloud, security
                  and digital transformation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedArticles.map((relatedArticle) => (
                  <article
                    key={relatedArticle.id}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded bg-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground/80">
                          {relatedArticle.category}
                        </span>

                        <span className="text-[11px] text-muted-foreground">
                          {relatedArticle.readTime}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/insights/${relatedArticle.slug}`}
                          aria-label={`Read ${relatedArticle.title}`}
                        >
                          {relatedArticle.title}
                        </Link>
                      </h3>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {relatedArticle.excerpt}
                      </p>

                      {relatedArticle.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {relatedArticle.tags
                            .slice(0, 3)
                            .map((tag) => (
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

                    <div className="mt-6 border-t border-border/60 pt-5">
                      <Link
                        to={`/insights/${relatedArticle.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                        aria-label={`Read related article: ${relatedArticle.title}`}
                      >
                        Read Article
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* RELATED COMPANY LINKS */}
        <section
          aria-labelledby="explore-heading"
          className="border-t border-border bg-background py-14"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
              <div className="mb-5 flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-5 w-5" />
                </div>

                <div>
                  <h2
                    id="explore-heading"
                    className="font-display text-2xl font-bold text-foreground"
                  >
                    Explore ADYANTA Technologies
                  </h2>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Learn more about our software engineering capabilities,
                    technology stack, industry solutions and published
                    projects.
                  </p>
                </div>
              </div>

              <nav
                aria-label="Related ADYANTA Technologies resources"
                className="flex flex-wrap gap-x-6 gap-y-3"
              >
                <Link
                  to="/services"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/technology"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Technology &amp; Architecture
                </Link>

                <Link
                  to="/industries"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Industry Solutions
                </Link>

                <Link
                  to="/portfolio"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/ai"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  AI &amp; Automation
                </Link>

                <Link
                  to="/cybersecurity"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cybersecurity
                </Link>

                <Link
                  to="/contact"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Contact ADYANTA
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};