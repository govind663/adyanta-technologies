import React, { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";

import {
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Workflow,
  CheckCircle2,
  Building2,
  Cpu,
  Globe2,
  Phone,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { VERIFIED_PORTFOLIO, COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";

import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = VERIFIED_PORTFOLIO.find(
    (item) => item.slug === slug,
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const projectUrl = project
    ? `${SITE_URL}/portfolio/${project.slug}`
    : `${SITE_URL}/portfolio`;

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
      headline: `${project.name} | Verified Case Study`,
      name: `${project.name} | Verified Case Study`,
      description: project.shortSummary,
      url: projectUrl,
      articleSection: project.category,
      keywords: [
        project.name,
        project.category,
        ...project.technologies,
        ...project.integrations,
        "software development",
        "enterprise software",
        "digital transformation",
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
      provider: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      areaServed: [
        {
          "@type": "Country",
          name: "India",
        },
        {
          "@type": "State",
          name: "Maharashtra",
        },
        {
          "@type": "City",
          name: "Navi Mumbai",
        },
        {
          "@type": "Place",
          name: "Worldwide",
        },
      ],
      hasPart: [
        {
          "@type": "TechArticle",
          name: "Solution Architecture & Delivery",
          description: project.solutionDelivered,
          url: projectUrl,
        },
      ],
      mentions: [
        ...project.technologies.map((technology) => ({
          "@type": "Thing",
          name: technology,
        })),
        ...project.integrations.map((integration) => ({
          "@type": "Thing",
          name: integration,
        })),
      ],
    };
  }, [project, projectUrl]);

  const handleInquirySubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const requirement = form.requirement.trim();

    if (!name || !email || !mobile) {
      toast.error(
        "Please enter your name, email, and mobile number.",
      );
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (mobile.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    if (!project) return;

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: `Case Study Consultation (${project.name})`,
        requirement:
          requirement ||
          `Inquiring about a similar solution to ${project.name}.`,
        source: "Portfolio Enquiry",
        pageUrl: `/portfolio/${project.slug}`,
        status: "New",
        priority: "High",
      });

      setTimeout(() => {
        setSubmitting(false);

        toast.success(
          `Inquiry regarding ${project.name} received. Our technical team will reach out.`,
        );

        setForm({
          name: "",
          email: "",
          mobile: "",
          requirement: "",
        });
      }, 400);
    } catch {
      setSubmitting(false);

      toast.error(
        "Unable to submit your inquiry right now. Please try again.",
      );
    }
  };

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title={`${project.name} | Verified Software Case Study`}
        description={`${project.shortSummary} Explore the operational challenge, project objective, solution architecture, modules, workflow, technology stack and integrations delivered by ADYANTA Technologies.`}
        canonicalPath={`/portfolio/${project.slug}`}
        type="article"
        schemaData={portfolioSchema}
      />

      <BreadcrumbHero
        title={project.name}
        subtitle={`Client Entity: ${project.client}. ${project.shortSummary}`}
        badge={`${project.category} • Verified Deployment`}
        breadcrumbs={[
          {
            label: "Portfolio",
            path: "/portfolio",
          },
          {
            label: project.name,
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Project Overview */}
        <section
          aria-labelledby="case-study-overview-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-12 lg:col-span-8">
                {/* Intro */}
                <header className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      Verified Portfolio Project
                    </span>

                    <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                      Case Study
                    </p>

                    <h1
                      id="case-study-overview-heading"
                      className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                    >
                      {project.name}
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {project.shortSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Building2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-foreground">
                          Client:
                        </strong>{" "}
                        {project.client}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <Globe2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-foreground">
                          Category:
                        </strong>{" "}
                        {project.category}
                      </span>
                    </span>
                  </div>
                </header>

                {/* Problem & Objective */}
                <section
                  aria-labelledby="challenge-objective-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Project Context
                    </p>

                    <h2
                      id="challenge-objective-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Operational Challenge & Project Objective
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <article className="space-y-2 rounded-xl border border-border bg-card p-6">
                      <h3 className="font-display text-base font-bold text-foreground">
                        Operational Challenge
                      </h3>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {project.businessProblem}
                      </p>
                    </article>

                    <article className="space-y-2 rounded-xl border border-border bg-card p-6">
                      <h3 className="font-display text-base font-bold text-foreground">
                        Project Objective
                      </h3>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {project.projectObjective}
                      </p>
                    </article>
                  </div>
                </section>

                {/* Solution */}
                <section
                  aria-labelledby="solution-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Engineering Delivery
                    </p>

                    <h2
                      id="solution-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Solution Architecture & Delivery
                    </h2>
                  </div>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {project.solutionDelivered}
                  </p>
                </section>

                {/* Modules */}
                <section
                  aria-labelledby="modules-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Functional Scope
                    </p>

                    <h2
                      id="modules-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Delivered Functional Modules
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.modules.map((module, index) => (
                      <div
                        key={`${module}-${index}`}
                        className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/30 p-3.5"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span className="text-xs font-medium text-foreground">
                          {module}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Workflow */}
                <section
                  aria-labelledby="workflow-heading"
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Workflow
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2 id="workflow-heading">
                      Execution & Processing Workflow
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {project.workflow}
                  </p>
                </section>

                {/* Technologies & Integrations */}
                <section
                  aria-labelledby="technology-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Engineering Stack
                    </p>

                    <h2
                      id="technology-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Technologies & System Integrations
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <article className="space-y-4 rounded-xl border border-border bg-card p-6">
                      <div className="flex items-center gap-2">
                        <Cpu
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />

                        <h3 className="text-sm font-bold text-foreground">
                          Technologies Employed
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded bg-muted px-2.5 py-1 font-mono text-xs text-foreground/80"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </article>

                    <article className="space-y-4 rounded-xl border border-border bg-card p-6">
                      <div className="flex items-center gap-2">
                        <Workflow
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />

                        <h3 className="text-sm font-bold text-foreground">
                          System Integrations
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.integrations.map((integration) => (
                          <span
                            key={integration}
                            className="rounded bg-muted px-2.5 py-1 text-xs text-foreground/80"
                          >
                            {integration}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </section>

                {/* Verification */}
                <section
                  aria-labelledby="verification-heading"
                  className="rounded-xl border border-border bg-muted/30 p-6"
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />

                    <div>
                      <h2
                        id="verification-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Verification & Transparency
                      </h2>

                      <p className="mt-2 text-xs leading-6 text-muted-foreground">
                        This project is included in ADYANTA Technologies'
                        verified portfolio. Public production links are shown
                        where available. Internal or sensitive systems are
                        described without exposing confidential operational
                        information.
                      </p>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 rounded-md border border-amber-500 px-4 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          Open Live Production System
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  {/* Enquiry Form */}
                  <section
                    aria-labelledby="inquiry-heading"
                    className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-md"
                  >
                    <div className="space-y-1 border-b border-border/60 pb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Inquire About Similar Work
                      </span>

                      <h2
                        id="inquiry-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Discuss Architecture
                      </h2>

                      <p className="text-xs leading-5 text-muted-foreground">
                        Planning a similar platform, portal or enterprise
                        system? Share your requirements with the ADYANTA
                        Technologies team.
                      </p>
                    </div>

                    <form
                      onSubmit={handleInquirySubmit}
                      className="space-y-3 text-xs"
                      noValidate
                    >
                      <div>
                        <label
                          htmlFor="portfolio-name"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Your Name *
                        </label>

                        <Input
                          id="portfolio-name"
                          name="name"
                          type="text"
                          placeholder="Name"
                          value={form.name}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              name: event.target.value,
                            })
                          }
                          autoComplete="name"
                          minLength={2}
                          maxLength={100}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="portfolio-email"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Email *
                        </label>

                        <Input
                          id="portfolio-email"
                          name="email"
                          type="email"
                          placeholder="name@organization.com"
                          value={form.email}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              email: event.target.value,
                            })
                          }
                          autoComplete="email"
                          maxLength={150}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="portfolio-mobile"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Mobile Number *
                        </label>

                        <Input
                          id="portfolio-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="+91 90000 00000"
                          value={form.mobile}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              mobile: event.target.value,
                            })
                          }
                          autoComplete="tel"
                          minLength={10}
                          maxLength={20}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="portfolio-requirement"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Project Requirements
                        </label>

                        <Textarea
                          id="portfolio-requirement"
                          name="requirement"
                          rows={4}
                          placeholder={`Tell us about your requirements similar to ${project.name}...`}
                          value={form.requirement}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              requirement: event.target.value,
                            })
                          }
                          maxLength={2000}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting}
                        className="h-10 w-full rounded-md bg-amber-500 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      >
                        {submitting
                          ? "Submitting..."
                          : "Request Project Scoping"}
                      </Button>

                      <p className="text-[10px] leading-5 text-muted-foreground">
                        By submitting this form, you are requesting project
                        consultation from ADYANTA Technologies. Final scope,
                        timelines and commercial terms depend on project
                        requirements.
                      </p>
                    </form>
                  </section>

                  {/* Company Contact */}
                  <section
                    aria-labelledby="company-contact-heading"
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        ADYANTA Technologies
                      </span>

                      <h2
                        id="company-contact-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Technology Consulting
                      </h2>
                    </div>

                    <div className="mt-5 space-y-4 text-xs">
                      <div className="flex items-start gap-3">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span className="leading-5 text-muted-foreground">
                          {COMPANY_INFO.location ||
                            "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India"}
                        </span>
                      </div>

                      <a
                        href={`tel:${COMPANY_INFO.phone?.replace(
                          /\s+/g,
                          "",
                        )}`}
                        className="flex items-center gap-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span>{COMPANY_INFO.phone}</span>
                      </a>

                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="flex items-start gap-3 break-all text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                      >
                        <Mail
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span>{COMPANY_INFO.email}</span>
                      </a>
                    </div>

                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      >
                        Get a Project Quote

                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-card px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                      >
                        Contact ADYANTA
                      </Link>
                    </div>
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedProjects.length > 0 && (
          <section
            aria-labelledby="related-case-studies-heading"
            className="border-t border-border/60 bg-card py-14"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Related Portfolio
                </p>

                <h2
                  id="related-case-studies-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  More {project.category} Case Studies
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Explore related production systems and case studies from the
                  same portfolio category.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((relatedProject) => (
                  <article
                    key={relatedProject.id}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded bg-muted px-2.5 py-1 text-[10px] font-medium text-foreground/80">
                          {relatedProject.category}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Verified
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/portfolio/${relatedProject.slug}`}
                          className="focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                        >
                          {relatedProject.name}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">
                        {relatedProject.shortSummary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-border/60 pt-4">
                      <Link
                        to={`/portfolio/${relatedProject.slug}`}
                        className="inline-flex items-center rounded-md border border-amber-500 px-3 py-2 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                      >
                        View Case Study

                        <ArrowRight
                          className="ml-1 h-3.5 w-3.5"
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

        {/* Internal SEO Links */}
        <section
          aria-labelledby="portfolio-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="portfolio-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies' Engineering Capabilities
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Learn more about the technologies, services and industries
                  supported by ADYANTA Technologies for custom software
                  engineering and digital transformation projects.
                </p>
              </div>

              <nav
                aria-label="Portfolio related navigation"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  All Case Studies

                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Software Services

                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/technology"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Technology Ecosystem

                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/industries"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Industries We Serve

                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/60 bg-card py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Build a Similar Digital System
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Whether you need an e-governance platform, enterprise workflow,
              industrial application, AI-enabled system, web platform or
              digital transformation solution, ADYANTA Technologies can scope
              the engineering requirements around your organization.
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
                className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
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