
import React, { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Globe2,
  Mail,
  Phone,
  Workflow,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { VERIFIED_PORTFOLIO, COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const DEFAULT_LOCATION =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

type InquiryForm = {
  name: string;
  email: string;
  mobile: string;
  requirement: string;
};

const INITIAL_FORM: InquiryForm = {
  name: "",
  email: "",
  mobile: "",
  requirement: "",
};

const cleanText = (value: string | undefined, fallback = "") =>
  value?.trim() || fallback;

const getSafeExternalUrl = (value?: string | null): string | null => {
  if (!value?.trim()) return null;

  try {
    const url = new URL(value.trim());

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
};

const getPageUrl = (slug: string) =>
  `${SITE_URL}/portfolio/${encodeURIComponent(slug)}`;

const SectionEyebrow: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
    {children}
  </p>
);

const TagList: React.FC<{
  items: string[];
  variant?: "default" | "mono";
}> = ({ items, variant = "default" }) => {
  if (!items.length) {
    return (
      <p className="text-xs leading-6 text-muted-foreground">
        Project details available on request.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={
            variant === "mono"
              ? "rounded-md border border-border bg-muted px-2.5 py-1.5 font-mono text-xs text-foreground/80"
              : "rounded-md border border-border bg-muted/60 px-2.5 py-1.5 text-xs text-foreground/80"
          }
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = useMemo(
    () => VERIFIED_PORTFOLIO.find((item) => item.slug === slug),
    [slug],
  );

  const [form, setForm] = useState<InquiryForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const projectUrl = project
    ? getPageUrl(project.slug)
    : `${SITE_URL}/portfolio`;

  const technologies = project?.technologies ?? [];
  const integrations = project?.integrations ?? [];
  const modules = project?.modules ?? [];

  const safeLiveUrl = getSafeExternalUrl(project?.liveUrl);

  const relatedProjects = useMemo(() => {
    if (!project) return [];

    return VERIFIED_PORTFOLIO.filter(
      (item) =>
        item.slug !== project.slug &&
        item.category === project.category,
    ).slice(0, 3);
  }, [project]);

  const portfolioSchema = useMemo(() => {
    if (!project) return undefined;

    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${projectUrl}#article`,
      headline: project.name,
      name: project.name,
      description: project.shortSummary,
      url: projectUrl,
      inLanguage: "en",
      articleSection: project.category,
      keywords: [
        project.name,
        project.category,
        ...technologies,
        ...integrations,
        "software development",
        "enterprise software",
        "ADYANTA Technologies",
      ],
      author: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${projectUrl}#webpage`,
        url: projectUrl,
      },
      about: {
        "@type": "Thing",
        name: project.name,
      },
      mentions: [...technologies, ...integrations].map((item) => ({
        "@type": "Thing",
        name: item,
      })),
    };
  }, [project, projectUrl, technologies, integrations]);

  const updateField = <K extends keyof InquiryForm>(
    field: K,
    value: InquiryForm[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleInquirySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submitting || !project) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const requirement = form.requirement.trim();

    if (!name || !email || !mobile) {
      toast.error("Please enter your name, email, and mobile number.");
      return;
    }

    if (name.length < 2 || name.length > 100) {
      toast.error("Please enter a name between 2 and 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const digits = mobile.replace(/\D/g, "");

    if (digits.length < 10 || digits.length > 15) {
      toast.error("Please enter a valid mobile number with country code.");
      return;
    }

    if (requirement.length > 2000) {
      toast.error("Please keep your requirements within 2,000 characters.");
      return;
    }

    setSubmitting(true);

    try {
      // Works with synchronous or Promise-returning implementations.
      // The storage service must throw/reject when persistence fails.
      await storageService.createLead({
        name,
        email,
        mobile,
        service: `Case Study Consultation (${project.name})`,
        requirement:
          requirement ||
          `Interested in a solution similar to ${project.name}.`,
        source: "Portfolio Enquiry",
        pageUrl: `/portfolio/${project.slug}`,
        status: "New",
        priority: "High",
      });

      setForm(INITIAL_FORM);

      toast.success(
        "Your inquiry has been submitted. Our team will contact you.",
      );
    } catch (error) {
      console.error("Portfolio inquiry submission failed:", error);

      toast.error(
        "We couldn't submit your inquiry. Please try again or contact us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const location = cleanText(COMPANY_INFO.location, DEFAULT_LOCATION);
  const phone = cleanText(COMPANY_INFO.phone);
  const email = cleanText(COMPANY_INFO.email);

  return (
    <div className="flex min-h-screen flex-col">
      <PageMeta
        title={`${project.name} | Portfolio Case Study | ADYANTA Technologies Pvt. Ltd.`}
        description={`${project.shortSummary} Explore the project context, objectives, solution approach, functional modules, technologies and integrations described by ADYANTA Technologies.`}
        canonicalPath={`/portfolio/${project.slug}`}
        type="article"
      />
      {portfolioSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <BreadcrumbHero
        title={project.name}
        subtitle={project.shortSummary}
        badge={project.category}
        breadcrumbs={[
          { label: "Portfolio", path: "/portfolio" },
          { label: project.name },
        ]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      <main id="main-content" className="flex-1">
        {/* Overview and project context */}
        <section
          aria-labelledby="case-study-heading"
          className="bg-background py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 space-y-12 lg:col-span-8">
                <header className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                      <Building2
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      Project Case Study
                    </span>

                    <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <SectionEyebrow>Project Overview</SectionEyebrow>

                    <h1
                      id="case-study-heading"
                      className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                      {project.name}
                    </h1>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                      {project.shortSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-3 border-y border-border/70 py-4 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Building2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs text-muted-foreground">Client</p>
                        <p className="mt-1 font-semibold text-foreground">
                          {project.client}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Globe2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Category
                        </p>
                        <p className="mt-1 font-semibold text-foreground">
                          {project.category}
                        </p>
                      </div>
                    </div>
                  </div>
                </header>

                {/* Challenge and objective */}
                <section
                  aria-labelledby="challenge-heading"
                  className="space-y-5"
                >
                  <div>
                    <SectionEyebrow>Project Context</SectionEyebrow>
                    <h2
                      id="challenge-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Challenge & Project Objective
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                        <Workflow
                          className="h-5 w-5 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-lg font-bold text-foreground">
                        Operational Challenge
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {project.businessProblem}
                      </p>
                    </article>

                    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                        <CheckCircle2
                          className="h-5 w-5 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-lg font-bold text-foreground">
                        Project Objective
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {project.projectObjective}
                      </p>
                    </article>
                  </div>
                </section>

                {/* Solution delivery */}
                <section
                  aria-labelledby="solution-heading"
                  className="space-y-4"
                >
                  <SectionEyebrow>Engineering Approach</SectionEyebrow>

                  <h2
                    id="solution-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Solution Architecture & Delivery
                  </h2>

                  <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                    <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
                      {project.solutionDelivered}
                    </p>
                  </div>
                </section>

                {/* Functional modules */}
                <section
                  aria-labelledby="modules-heading"
                  className="space-y-5"
                >
                  <div>
                    <SectionEyebrow>Functional Scope</SectionEyebrow>

                    <h2
                      id="modules-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Functional Modules
                    </h2>
                  </div>

                  {modules.length > 0 ? (
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {modules.map((module, index) => (
                        <li
                          key={`${module}-${index}`}
                          className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-6 text-foreground">
                            {module}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
                      Detailed module information is available on request.
                    </p>
                  )}
                </section>

                {/* Workflow */}
                <section
                  aria-labelledby="workflow-heading"
                  className="rounded-xl border border-border bg-card p-5 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                      <Workflow
                        className="h-5 w-5 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    </div>

                    <h2
                      id="workflow-heading"
                      className="font-display text-xl font-bold text-foreground sm:text-2xl"
                    >
                      Execution & Processing Workflow
                    </h2>
                  </div>

                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                    {project.workflow}
                  </p>
                </section>

                {/* Technology stack */}
                <section
                  aria-labelledby="technology-heading"
                  className="space-y-5"
                >
                  <div>
                    <SectionEyebrow>Engineering Stack</SectionEyebrow>

                    <h2
                      id="technology-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Technologies & Integrations
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <article className="min-w-0 rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                          <Cpu
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-display font-bold text-foreground">
                          Technologies
                        </h3>
                      </div>

                      <TagList items={technologies} variant="mono" />
                    </article>

                    <article className="min-w-0 rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                          <Workflow
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-display font-bold text-foreground">
                          Integrations
                        </h3>
                      </div>

                      <TagList items={integrations} />
                    </article>
                  </div>
                </section>

                {/* Project reference */}
                <section
                  aria-labelledby="project-reference-heading"
                  className="rounded-xl border border-border bg-muted/30 p-5 sm:p-6"
                >
                  <h2
                    id="project-reference-heading"
                    className="font-display text-lg font-bold text-foreground"
                  >
                    Project Reference & Confidentiality
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    The project information on this page is provided to
                    describe its stated scope and technical approach. Client
                    permissions, public references and production availability
                    should be confirmed before relying on them. Confidential
                    implementation details should only be shared with
                    appropriate authorization.
                  </p>

                  {safeLiveUrl && (
                    <a
                      href={safeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-500 px-4 py-2.5 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:text-amber-400"
                    >
                      Visit Project Website
                      <ExternalLink
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </section>
              </div>

              {/* Lead form and contact details */}
              <aside className="min-w-0 space-y-6 lg:col-span-4">
                <section
                  aria-labelledby="inquiry-heading"
                  className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
                >
                  <div className="border-b border-border/70 pb-4">
                    <SectionEyebrow>Discuss a Similar Project</SectionEyebrow>

                    <h2
                      id="inquiry-heading"
                      className="font-display text-xl font-bold text-foreground"
                    >
                      Request Project Scoping
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Tell us about your project. Our team can discuss the
                      scope, technical approach and next steps with you.
                    </p>
                  </div>

                  <form
                    onSubmit={handleInquirySubmit}
                    className="mt-5 space-y-4"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="portfolio-name"
                        className="mb-1.5 block text-sm font-semibold text-foreground"
                      >
                        Your name <span aria-hidden="true">*</span>
                      </label>

                      <Input
                        id="portfolio-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        minLength={2}
                        maxLength={100}
                        required
                        disabled={submitting}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="portfolio-email"
                        className="mb-1.5 block text-sm font-semibold text-foreground"
                      >
                        Work email <span aria-hidden="true">*</span>
                      </label>

                      <Input
                        id="portfolio-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        maxLength={150}
                        required
                        disabled={submitting}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="portfolio-mobile"
                        className="mb-1.5 block text-sm font-semibold text-foreground"
                      >
                        Mobile number <span aria-hidden="true">*</span>
                      </label>

                      <Input
                        id="portfolio-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 90000 00000"
                        value={form.mobile}
                        onChange={(event) =>
                          updateField("mobile", event.target.value)
                        }
                        maxLength={20}
                        required
                        disabled={submitting}
                      />

                      <p className="mt-1.5 text-xs text-muted-foreground">
                        Include your country code if you are outside India.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="portfolio-requirement"
                        className="mb-1.5 block text-sm font-semibold text-foreground"
                      >
                        Project requirements
                      </label>

                      <Textarea
                        id="portfolio-requirement"
                        name="requirement"
                        rows={4}
                        placeholder={`Tell us about your project or a solution similar to ${project.name}.`}
                        value={form.requirement}
                        onChange={(event) =>
                          updateField("requirement", event.target.value)
                        }
                        maxLength={2000}
                        disabled={submitting}
                      />

                      <p className="mt-1 text-right text-xs text-muted-foreground">
                        {form.requirement.length}/2000
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-11 w-full rounded-lg bg-amber-500 font-semibold text-[#071A3D] shadow-sm transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      {submitting ? (
                        <>
                          <span
                            className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[#071A3D]/30 border-t-[#071A3D]"
                            aria-hidden="true"
                          />
                          Submitting…
                        </>
                      ) : (
                        <>
                          Request a Consultation
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>

                    <p className="text-xs leading-5 text-muted-foreground">
                      By submitting, you ask ADYANTA Technologies to contact
                      you about this inquiry. Please do not include passwords,
                      confidential credentials or sensitive personal data.
                    </p>
                  </form>
                </section>

                <section
                  aria-labelledby="contact-heading"
                  className="rounded-xl border border-border bg-card p-5 sm:p-6"
                >
                  <SectionEyebrow>ADYANTA Technologies</SectionEyebrow>

                  <h2
                    id="contact-heading"
                    className="font-display text-xl font-bold text-foreground"
                  >
                    Contact Our Team
                  </h2>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <Building2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <p className="text-sm leading-6 text-muted-foreground">
                        {location}
                      </p>
                    </div>

                    {phone && (
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className="flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                      >
                        <Phone
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span>{phone}</span>
                      </a>
                    )}

                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="flex items-start gap-3 break-all text-sm text-muted-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                      >
                        <Mail
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span>{email}</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3">
                    <Link
                      to="/get-a-quote"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      Get a Project Quote
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      to="/contact"
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      Contact ADYANTA
                    </Link>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </section>

        {/* Related projects */}
        {relatedProjects.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="border-t border-border/70 bg-card py-12 sm:py-16"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 max-w-3xl">
                <SectionEyebrow>Explore Related Work</SectionEyebrow>

                <h2
                  id="related-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  More {project.category} Projects
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore other projects listed in this portfolio category.
                  Project scope and delivery details should be confirmed for
                  each engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((relatedProject) => (
                  <article
                    key={relatedProject.id}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-md sm:p-6"
                  >
                    <div className="flex-1">
                      <span className="inline-flex rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80">
                        {relatedProject.category}
                      </span>

                      <h3 className="mt-4 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/portfolio/${relatedProject.slug}`}
                          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        >
                          {relatedProject.name}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted-foreground">
                        {relatedProject.shortSummary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-border/70 pt-4">
                      <Link
                        to={`/portfolio/${relatedProject.slug}`}
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400"
                      >
                        View Project
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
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

        {/* Internal navigation */}
        <section
          aria-labelledby="capabilities-heading"
          className="bg-background py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <SectionEyebrow>Explore Our Capabilities</SectionEyebrow>

                <h2
                  id="capabilities-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Engineering Services for Your Next Project
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Explore ADYANTA Technologies' service areas, technology
                  capabilities and industry coverage to identify a potential
                  fit for your project requirements.
                </p>
              </div>

              <nav
                aria-label="Related website sections"
                className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  { label: "All Portfolio Projects", to: "/portfolio" },
                  { label: "Software Services", to: "/services" },
                  { label: "Technology Ecosystem", to: "/technology" },
                  { label: "Industries We Serve", to: "/industries" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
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
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/70 bg-card py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <SectionEyebrow>From Origin to Infinity</SectionEyebrow>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Have a Similar Project in Mind?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discuss your requirements for a web platform, enterprise
              workflow, industrial application, integration project or custom
              software solution. We can start by understanding the scope and
              identifying the appropriate next steps.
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
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PortfolioDetailPage;
