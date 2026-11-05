import React, { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Server,
  Lock,
  Layers,
  Building2,
  Phone,
  Mail,
  Globe2,
  BriefcaseBusiness,
  ClipboardCheck,
  Users,
  Target,
  Sparkles,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { CORE_SOLUTIONS, COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const DEFAULT_PHONE = "+91 90047 63926";
const DEFAULT_EMAIL = "adyantatechnologiespvtltd@gmail.com";
const DEFAULT_ADDRESS =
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

const inputClassName = "mt-1.5 w-full";

const sectionEyebrowClassName =
  "text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

const focusRingClassName =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const solution = useMemo(
    () => CORE_SOLUTIONS.find((item) => item.slug === slug),
    [slug],
  );

  const [form, setForm] = useState<InquiryForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const companyPhone = COMPANY_INFO.phone || DEFAULT_PHONE;
  const companyEmail = COMPANY_INFO.email || DEFAULT_EMAIL;
  const companyAddress = COMPANY_INFO.location || DEFAULT_ADDRESS;

  const solutionUrl = solution
    ? `${SITE_URL}/solutions/${solution.slug}`
    : `${SITE_URL}/solutions`;

  const relatedSolutions = useMemo(() => {
    if (!solution) return [];

    return CORE_SOLUTIONS.filter(
      (item) =>
        item.slug !== solution.slug &&
        item.category === solution.category,
    ).slice(0, 3);
  }, [solution]);

  const solutionSchema = useMemo(() => {
    if (!solution) return undefined;

    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${solutionUrl}#service`,
      name: solution.title,
      serviceType: solution.title,
      description: solution.overview,
      url: solutionUrl,
      category: solution.category,

      provider: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
        telephone: companyPhone,
        email: companyEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mansarover Complex, Kamothe, Sector-34",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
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

      audience: {
        "@type": "Audience",
        audienceType: solution.targetAudience,
      },

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${solution.title} Functional Modules`,
        itemListElement: solution.modules.map((module) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: module,
          },
        })),
      },

      keywords: [
        solution.title,
        solution.category,
        solution.targetAudience,
        "enterprise software",
        "business automation",
        "digital transformation",
        "software architecture",
        "ADYANTA Technologies",
      ],
    };
  }, [solution, solutionUrl, companyPhone, companyEmail]);

  const updateForm = <K extends keyof InquiryForm>(
    field: K,
    value: InquiryForm[K],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleInquirySubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!solution || submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const requirement = form.requirement.trim();
    const digitCount = mobile.replace(/\D/g, "").length;

    if (!name || !email || !mobile) {
      toast.error("Please complete your name, email and mobile number.");
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter a name with at least 2 characters.");
      return;
    }

    if (name.length > 100) {
      toast.error("Your name must be 100 characters or fewer.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (email.length > 150) {
      toast.error("Your email address is too long.");
      return;
    }

    if (digitCount < 10 || digitCount > 15) {
      toast.error("Please enter a valid mobile number with 10–15 digits.");
      return;
    }

    if (requirement.length > 2000) {
      toast.error("Please keep your requirements within 2,000 characters.");
      return;
    }

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: solution.title,
        requirement:
          requirement ||
          `Consultation request for ${solution.title}.`,
        source: "Solution Enquiry",
        pageUrl: `/solutions/${solution.slug}`,
        status: "New",
        priority: "High",
      });

      setForm({ ...INITIAL_FORM });

      toast.success(
        `Your enquiry for ${solution.title} has been submitted.`,
      );
    } catch {
      toast.error(
        "We couldn't submit your enquiry. Please try again or contact our team directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  const phoneHref = `tel:${companyPhone.replace(/[^\d+]/g, "")}`;
  const emailHref = `mailto:${companyEmail}`;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title={`${solution.title} for Businesses`}
        description={`${solution.overview} Explore functional modules, business outcomes, deployment options and security considerations for ${solution.title} from ADYANTA Technologies. Discuss your business requirements with our team.`}
        canonicalPath={`/solutions/${solution.slug}`}
        type="service"
        ogImageAlt={`${solution.title} solution by ADYANTA Technologies`}
      />

      {solutionSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(solutionSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <main id="main-content">
        {/* Hero */}
        <BreadcrumbHero
          title={solution.title}
          subtitle={solution.overview}
          badge={solution.category}
          breadcrumbs={[
            {
              label: "Solutions",
              path: "/solutions",
            },
            {
              label: solution.title,
            },
          ]}
          bgImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop"
        />

        {/* Solution overview */}
        <section
          aria-labelledby="solution-overview-heading"
          className="bg-background py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Main content */}
              <div className="min-w-0 space-y-12 lg:col-span-8">
                <header className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                      <ShieldCheck
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      Enterprise Solution
                    </span>

                    <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
                      {solution.category}
                    </span>
                  </div>

                  <div>
                    <p className={`mb-2 ${sectionEyebrowClassName}`}>
                      Solution Overview
                    </p>

                    <h1
                      id="solution-overview-heading"
                      className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                      {solution.title}
                    </h1>

                    <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">
                      {solution.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-5 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-lg bg-muted/40 p-4">
                      <Globe2
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-foreground">
                          Solution Category
                        </p>
                        <p className="mt-1 break-words text-sm text-muted-foreground">
                          {solution.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-muted/40 p-4">
                      <Users
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-foreground">
                          Designed For
                        </p>
                        <p className="mt-1 break-words text-sm text-muted-foreground">
                          {solution.targetAudience}
                        </p>
                      </div>
                    </div>
                  </div>
                </header>

                {/* Business outcomes */}
                <section
                  aria-labelledby="business-impact-heading"
                  className="space-y-5"
                >
                  <div className="max-w-3xl">
                    <p className={sectionEyebrowClassName}>
                      Business Outcomes
                    </p>

                    <h2
                      id="business-impact-heading"
                      className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                    >
                      Business Priorities This Solution Can Address
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Review the business outcomes and operational
                      capabilities associated with this solution.
                      The final scope and results depend on your
                      workflows, implementation plan and requirements.
                    </p>
                  </div>

                  {solution.businessImpact.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {solution.businessImpact.map((impact, index) => (
                        <article
                          key={`${impact}-${index}`}
                          className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50 sm:p-5"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                            <CheckCircle2
                              className="h-4 w-4 text-amber-600 dark:text-amber-400"
                              aria-hidden="true"
                            />
                          </span>

                          <p className="pt-1 text-sm leading-6 text-foreground">
                            {impact}
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg border border-border p-4 text-sm text-muted-foreground">
                      Business outcomes can be defined during the
                      requirements consultation.
                    </p>
                  )}
                </section>

                {/* Functional modules */}
                <section
                  aria-labelledby="functional-modules-heading"
                  className="space-y-5"
                >
                  <div className="max-w-3xl">
                    <p className={sectionEyebrowClassName}>
                      Functional Scope
                    </p>

                    <h2
                      id="functional-modules-heading"
                      className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                    >
                      Functional Modules
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Explore the capabilities that may form part of
                      your implementation. Module selection and
                      configuration can be discussed against your
                      organization's actual requirements.
                    </p>
                  </div>

                  {solution.modules.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {solution.modules.map((module, index) => (
                        <div
                          key={`${module}-${index}`}
                          className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4 transition-colors hover:border-amber-500/50"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background">
                            <Layers
                              className="h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />
                          </span>

                          <span className="pt-1 text-sm font-medium leading-6 text-foreground">
                            {module}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg border border-border p-4 text-sm text-muted-foreground">
                      Functional modules will be scoped during the
                      solution discovery process.
                    </p>
                  )}
                </section>

                {/* Deployment and security */}
                <section
                  aria-labelledby="deployment-security-heading"
                  className="space-y-5"
                >
                  <div className="max-w-3xl">
                    <p className={sectionEyebrowClassName}>
                      Technical Considerations
                    </p>

                    <h2
                      id="deployment-security-heading"
                      className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                    >
                      Deployment & Security
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Review deployment options and security
                      considerations relevant to the solution.
                      Suitability depends on your infrastructure,
                      access requirements and applicable policies.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                          <Server
                            className="h-5 w-5 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </span>

                        <div>
                          <h3 className="font-display text-lg font-bold text-foreground">
                            Deployment Models
                          </h3>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Infrastructure and hosting considerations
                          </p>
                        </div>
                      </div>

                      {solution.deploymentModels.length > 0 ? (
                        <ul className="mt-5 space-y-3">
                          {solution.deploymentModels.map(
                            (deployment, index) => (
                              <li
                                key={`${deployment}-${index}`}
                                className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                              >
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-amber-500"
                                  aria-hidden="true"
                                />
                                <span>{deployment}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      ) : (
                        <p className="mt-5 text-sm leading-6 text-muted-foreground">
                          Deployment options can be evaluated during
                          technical discovery.
                        </p>
                      )}
                    </article>

                    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                          <Lock
                            className="h-5 w-5 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </span>

                        <div>
                          <h3 className="font-display text-lg font-bold text-foreground">
                            Security Standards
                          </h3>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Security and governance considerations
                          </p>
                        </div>
                      </div>

                      {solution.securityStandards.length > 0 ? (
                        <ul className="mt-5 space-y-3">
                          {solution.securityStandards.map(
                            (standard, index) => (
                              <li
                                key={`${standard}-${index}`}
                                className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                              >
                                <ShieldCheck
                                  className="mt-1 h-4 w-4 shrink-0 text-amber-500"
                                  aria-hidden="true"
                                />
                                <span>{standard}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      ) : (
                        <p className="mt-5 text-sm leading-6 text-muted-foreground">
                          Security controls and applicable standards
                          can be assessed during requirements analysis.
                        </p>
                      )}
                    </article>
                  </div>
                </section>

                {/* Audience and discovery */}
                <section
                  aria-labelledby="target-audience-heading"
                  className="overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-card to-card p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
                      <Target
                        className="h-5 w-5 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    </span>

                    <div className="min-w-0">
                      <p className={sectionEyebrowClassName}>
                        Intended Audience
                      </p>

                      <h2
                        id="target-audience-heading"
                        className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl"
                      >
                        Is This Solution Right for Your Organization?
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {solution.targetAudience}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        Share your current process, business priorities,
                        user groups and integration needs so the
                        potential scope can be evaluated.
                      </p>

                      <Button
                        asChild
                        className={`mt-5 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 ${focusRingClassName}`}
                      >
                        <a href="#solution-inquiry">
                          Discuss Your Requirements
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    </div>
                  </div>
                </section>
              </div>

              {/* Consultation sidebar */}
              <aside
                aria-label="Solution consultation and company contact"
                className="min-w-0 space-y-6 lg:col-span-4"
              >
                <div className="space-y-6 lg:sticky lg:top-28">
                  {/* Inquiry form */}
                  <section
                    id="solution-inquiry"
                    aria-labelledby="solution-inquiry-heading"
                    className="scroll-mt-28 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
                  >
                    <div className="border-b border-border/70 pb-5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                          <ClipboardCheck
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </span>

                        <span className={sectionEyebrowClassName}>
                          Solution Consultation
                        </span>
                      </div>

                      <h2
                        id="solution-inquiry-heading"
                        className="mt-4 font-display text-xl font-bold text-foreground"
                      >
                        Discuss Your Project
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Tell us a little about your requirements for{" "}
                        <strong className="font-semibold text-foreground">
                          {solution.title}
                        </strong>
                        .
                      </p>
                    </div>

                    <form
                      onSubmit={handleInquirySubmit}
                      className="mt-5 space-y-4"
                      noValidate
                    >
                      <div>
                        <label
                          htmlFor="solution-name"
                          className="text-sm font-semibold text-foreground"
                        >
                          Full Name <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="solution-name"
                          name="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={form.name}
                          onChange={(event) =>
                            updateForm("name", event.target.value)
                          }
                          autoComplete="name"
                          minLength={2}
                          maxLength={100}
                          required
                          disabled={submitting}
                          className={inputClassName}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="solution-email"
                          className="text-sm font-semibold text-foreground"
                        >
                          Business Email <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="solution-email"
                          name="email"
                          type="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(event) =>
                            updateForm("email", event.target.value)
                          }
                          autoComplete="email"
                          maxLength={150}
                          required
                          disabled={submitting}
                          className={inputClassName}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="solution-mobile"
                          className="text-sm font-semibold text-foreground"
                        >
                          Mobile Number <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="solution-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="+91 90000 00000"
                          value={form.mobile}
                          onChange={(event) =>
                            updateForm("mobile", event.target.value)
                          }
                          autoComplete="tel"
                          maxLength={20}
                          required
                          disabled={submitting}
                          className={inputClassName}
                        />

                        <p className="mt-1.5 text-xs text-muted-foreground">
                          Include your country code if applicable.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="solution-requirement"
                          className="text-sm font-semibold text-foreground"
                        >
                          Project Requirements
                        </label>

                        <Textarea
                          id="solution-requirement"
                          name="requirement"
                          rows={5}
                          placeholder="What are you looking to achieve? Mention workflows, users, integrations or technical constraints."
                          value={form.requirement}
                          onChange={(event) =>
                            updateForm("requirement", event.target.value)
                          }
                          maxLength={2000}
                          disabled={submitting}
                          className="mt-1.5 resize-y"
                        />

                        <p className="mt-1 text-right text-xs text-muted-foreground">
                          {form.requirement.length}/2000
                        </p>
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting}
                        className={`h-11 w-full bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60 ${focusRingClassName}`}
                      >
                        {submitting ? (
                          <>
                            <span
                              className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[#071A3D]/30 border-t-[#071A3D]"
                              aria-hidden="true"
                            />
                            Submitting Request...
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
                        Submitting this form records an enquiry for
                        follow-up. Final scope, timelines, deliverables
                        and commercial terms are subject to requirements
                        assessment.
                      </p>
                    </form>
                  </section>

                  {/* Contact details */}
                  <section
                    aria-labelledby="company-contact-heading"
                    className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                        <BriefcaseBusiness
                          className="h-5 w-5 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                      </span>

                      <div>
                        <p className={sectionEyebrowClassName}>
                          ADYANTA Technologies
                        </p>
                        <h2
                          id="company-contact-heading"
                          className="mt-1 font-display text-lg font-bold text-foreground"
                        >
                          Contact Our Team
                        </h2>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div className="flex items-start gap-3">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <p className="break-words text-sm leading-6 text-muted-foreground">
                          {companyAddress}
                        </p>
                      </div>

                      <a
                        href={phoneHref}
                        className={`flex items-start gap-3 rounded-sm text-sm text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusRingClassName}`}
                      >
                        <Phone
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span>{companyPhone}</span>
                      </a>

                      <a
                        href={emailHref}
                        className={`flex items-start gap-3 rounded-sm text-sm text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusRingClassName}`}
                      >
                        <Mail
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="break-all">{companyEmail}</span>
                      </a>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-2">
                      <Button
                        asChild
                        className={`w-full bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 ${focusRingClassName}`}
                      >
                        <Link to="/get-a-quote">
                          Get a Project Quote
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>

                      <Button
                        asChild
                        variant="outline"
                        className={`w-full border-amber-500 text-foreground hover:bg-amber-500 hover:text-[#071A3D] ${focusRingClassName}`}
                      >
                        <Link to="/contact">Contact ADYANTA</Link>
                      </Button>
                    </div>
                  </section>

                  {/* Consultation expectations */}
                  <section className="rounded-xl border border-border bg-muted/40 p-5">
                    <div className="flex items-start gap-3">
                      <Sparkles
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <div>
                        <h2 className="text-sm font-bold text-foreground">
                          Start with Your Business Needs
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          A useful first discussion can cover your
                          current challenges, expected outcomes,
                          integrations, security requirements and
                          implementation priorities.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related solutions */}
        {relatedSolutions.length > 0 && (
          <section
            aria-labelledby="related-solutions-heading"
            className="border-t border-border/70 bg-card py-14 sm:py-16"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-3xl">
                  <p className={sectionEyebrowClassName}>
                    Continue Exploring
                  </p>

                  <h2
                    id="related-solutions-heading"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                  >
                    More {solution.category} Solutions
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Explore other solutions in the same category to
                    compare functional scope and identify capabilities
                    relevant to your requirements.
                  </p>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className={`shrink-0 border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRingClassName}`}
                >
                  <Link to="/solutions">
                    View All Solutions
                    <ArrowRight
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedSolutions.map((relatedSolution) => (
                  <article
                    key={relatedSolution.id}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-5 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                        {relatedSolution.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <ShieldCheck
                          className="h-3.5 w-3.5 text-amber-500"
                          aria-hidden="true"
                        />
                        Solution
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      <Link
                        to={`/solutions/${relatedSolution.slug}`}
                        className={`rounded-sm ${focusRingClassName}`}
                      >
                        {relatedSolution.title}
                      </Link>
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {relatedSolution.overview}
                    </p>

                    <div className="mt-6 border-t border-border/70 pt-4">
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className={`w-full border-amber-500/70 hover:bg-amber-500 hover:text-[#071A3D] ${focusRingClassName}`}
                      >
                        <Link to={`/solutions/${relatedSolution.slug}`}>
                          Explore Solution
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Internal navigation */}
        <section
          aria-labelledby="solution-navigation-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <p className={sectionEyebrowClassName}>
                  Explore Our Capabilities
                </p>

                <h2
                  id="solution-navigation-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Discover More from ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our solutions, software services, technology
                  capabilities and industry-focused offerings to find
                  the right starting point for your project.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA website sections"
                className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/solutions"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border p-4 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/5 ${focusRingClassName}`}
                >
                  <span>All Solutions</span>
                  <Layers
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/services"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border p-4 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/5 ${focusRingClassName}`}
                >
                  <span>Software Services</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/technology"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border p-4 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/5 ${focusRingClassName}`}
                >
                  <span>Technology Ecosystem</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/industries"
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border p-4 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/5 ${focusRingClassName}`}
                >
                  <span>Industries We Serve</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </Link>
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/70 bg-card py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              Plan Your Next Project
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Let's Discuss Your Business Requirements
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell us about your workflows, business priorities,
              integrations and deployment environment. We can discuss
              the potential scope and technical considerations for
              your solution.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className={`bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 ${focusRingClassName}`}
              >
                <Link to="/get-a-quote">
                  Request a Project Quote
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className={`border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRingClassName}`}
              >
                <Link to="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SolutionDetailPage;