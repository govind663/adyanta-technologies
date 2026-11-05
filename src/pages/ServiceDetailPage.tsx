import React, { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Phone,
  MessageSquare,
  ShieldCheck,
  ExternalLink,
  Building2,
  LoaderCircle,
  Code2,
  Layers3,
  ClipboardCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import {
  CORE_SERVICES,
  VERIFIED_PORTFOLIO,
  COMPANY_INFO,
} from "@/data/mockData";

import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const SERVICE_HERO_IMAGE =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop";

const INITIAL_FORM = {
  name: "",
  email: "",
  mobile: "",
  requirement: "",
};

const inputClassName =
  "mt-1 w-full";

const eyebrowClassName =
  "mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

const sectionHeadingClassName =
  "font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl";

const focusClassName =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const normalizeText = (value: string) =>
  value.trim().toLowerCase();

const getDigits = (value: string) =>
  value.replace(/\D/g, "");

const ServiceCapabilityMark = () => (
  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent text-amber-600 shadow-sm dark:text-amber-400">
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ADYANTA service capability icon"
    >
      <path d="M24 5.5 39.5 14.25V32L24 41 8.5 32V14.25L24 5.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 19.5 11.5 24 16 28.5M32 19.5 36.5 24 32 28.5M27.5 17 20.5 31" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="3" fill="#F59E0B" />
    </svg>
  </div>
);

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = CORE_SERVICES.find(
    (item) => item.slug === slug,
  );

  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const technologies = service?.technologies ?? [];
  const features = service?.features ?? [];
  const businessProblems = service?.businessProblems ?? [];
  const process = service?.process ?? [];
  const deliverables = service?.deliverables ?? [];
  const faqs = service?.faqs ?? [];

  const updateForm = (
    field: keyof typeof INITIAL_FORM,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const relatedPortfolio = useMemo(() => {
    if (!service) return [];

    const serviceTechnologies = new Set(
      (service.technologies ?? []).map(normalizeText),
    );

    if (serviceTechnologies.size === 0) return [];

    return VERIFIED_PORTFOLIO
      .map((project) => {
        const projectTechnologies = project.technologies ?? [];

        const overlap = projectTechnologies.filter(
          (technology) =>
            serviceTechnologies.has(normalizeText(technology)),
        ).length;

        return { project, overlap };
      })
      .filter((item) => item.overlap > 0)
      .sort(
        (a, b) =>
          b.overlap - a.overlap ||
          a.project.name.localeCompare(b.project.name),
      )
      .slice(0, 3)
      .map((item) => item.project);
  }, [service]);

  const serviceSchema = useMemo(() => {
    if (!service) return undefined;

    const serviceUrl = `${SITE_URL}/services/${service.slug}`;

    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${serviceUrl}#service`,
      name: service.title,
      description: service.shortDesc || service.overview,
      url: serviceUrl,
      serviceType: service.category,
      provider: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
        telephone: COMPANY_INFO.phone,
        email: COMPANY_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Mansarover Complex, Kamothe, Sector-34",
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
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${serviceUrl}#webpage`,
        url: serviceUrl,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.title} Capabilities`,
        itemListElement: features.map((feature, index) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: feature,
          },
          position: index + 1,
        })),
      },
      keywords: [
        service.title,
        service.category,
        ...technologies,
        "software development",
        "enterprise software",
        "digital transformation",
        "ADYANTA Technologies",
      ],
    };
  }, [service, features, technologies]);

  const handleInquirySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!service || submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const requirement = form.requirement.trim();
    const mobileDigits = getDigits(mobile);

    if (!name || !email || !mobile) {
      toast.error(
        "Please enter your name, email address and mobile number.",
      );
      return;
    }

    if (name.length < 2 || name.length > 100) {
      toast.error("Please enter a name between 2 and 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (email.length > 150) {
      toast.error("Please use an email address under 150 characters.");
      return;
    }

    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      toast.error(
        "Please enter a valid mobile number, including your country code if needed.",
      );
      return;
    }

    if (requirement.length > 2000) {
      toast.error(
        "Project details must be 2,000 characters or fewer.",
      );
      return;
    }

    setSubmitting(true);

    try {
      await storageService.createLead({
        name,
        email,
        mobile,
        service: service.title,
        requirement:
          requirement ||
          `Inquiry regarding ${service.title}.`,
        source: "Service Enquiry",
        pageUrl: `/services/${service.slug}`,
        status: "New",
        priority: "High",
      });

      setForm({ ...INITIAL_FORM });

      toast.success(
        "Your inquiry has been submitted successfully.",
      );
    } catch (error) {
      console.error("Service inquiry submission failed:", error);

      toast.error(
        "We couldn't submit your inquiry. Please try again or contact us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const whatsappUrl = COMPANY_INFO.whatsappUrl;
  const companyLocation =
    COMPANY_INFO.location ||
    "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

  const phoneHref = COMPANY_INFO.phone
    ? `tel:${COMPANY_INFO.phone.replace(/[^\d+]/g, "")}`
    : undefined;

  const emailHref = COMPANY_INFO.email
    ? `mailto:${COMPANY_INFO.email}`
    : undefined;

  return (
    <div className="flex min-h-screen flex-col">
      <PageMeta
        title={`${service.title} for Businesses`}
        description={`${service.shortDesc || service.overview} ADYANTA Technologies helps businesses plan and deliver ${service.title.toLowerCase()} solutions with clear scope, suitable technologies and project-focused support. Discuss your requirements.`}
        canonicalPath={`/services/${service.slug}`}
        type="service"
        ogImageAlt={`${service.title} services by ADYANTA Technologies`}
      />
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <BreadcrumbHero
        title={service.title}
        subtitle={service.overview}
        badge={service.category}
        breadcrumbs={[
          {
            label: "Services",
            path: "/services",
          },
          {
            label: service.title,
          },
        ]}
        bgImage={SERVICE_HERO_IMAGE}
      />

      <main id="main-content" className="flex-1">
        {/* Service overview */}
        <section
          aria-labelledby="service-overview-heading"
          className="bg-background py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 space-y-12 lg:col-span-8">
                {/* Introduction */}
                <section
                  aria-labelledby="service-overview-heading"
                  className="scroll-mt-24 space-y-5"
                >
                  <div className="flex items-start gap-4">
                    <ServiceCapabilityMark />
                    <div className="min-w-0">
                    <p className={eyebrowClassName}>
                      Business-Focused Service
                    </p>

                    <h1
                      id="service-overview-heading"
                      className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                      {service.title}
                    </h1>
                    </div>
                  </div>

                  <p className="max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                    {service.overview}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {service.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-emerald-600"
                        aria-hidden="true"
                      />
                      Structured Delivery Approach
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                      <Code2
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          Engineering
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          Technology aligned to your requirements.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                      <Layers3
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          Architecture
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          A solution shaped around your use case.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                      <ClipboardCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          Delivery
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          Defined scope and deliverables.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Challenges and solution */}
                <section
                  aria-labelledby="business-challenges-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className={eyebrowClassName}>
                      Business Context
                    </p>

                    <h2
                      id="business-challenges-heading"
                      className={sectionHeadingClassName}
                    >
                      Business Challenges & Our Approach
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      Understand the challenges this service can
                      address and how the proposed solution can be
                      aligned with your business requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <article className="rounded-xl border border-destructive/20 bg-destructive/[0.04] p-5 sm:p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <AlertCircle
                          className="h-5 w-5 shrink-0 text-destructive"
                          aria-hidden="true"
                        />

                        <h3 className="text-sm font-bold text-foreground">
                          Common Business Challenges
                        </h3>
                      </div>

                      {businessProblems.length > 0 ? (
                        <ul className="space-y-3">
                          {businessProblems.map((problem, index) => (
                            <li
                              key={`${problem}-${index}`}
                              className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                            >
                              <span
                                className="mt-0.5 font-bold text-destructive"
                                aria-hidden="true"
                              >
                                •
                              </span>
                              <span>{problem}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm leading-6 text-muted-foreground">
                          Challenges are assessed during requirement
                          discovery and project planning.
                        </p>
                      )}
                    </article>

                    <article className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5 sm:p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />

                        <h3 className="text-sm font-bold text-foreground">
                          Our Solution
                        </h3>
                      </div>

                      <p className="text-sm leading-7 text-muted-foreground">
                        {service.solution ||
                          "We work with your team to understand requirements, evaluate suitable technologies and define an implementation approach."}
                      </p>

                      <Link
                        to="/get-a-quote"
                        className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 ${focusClassName}`}
                      >
                        Discuss your requirements
                        <ArrowRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </article>
                  </div>
                </section>

                {/* Technology stack */}
                <section
                  aria-labelledby="technology-stack-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className={eyebrowClassName}>
                      Engineering Stack
                    </p>

                    <h2
                      id="technology-stack-heading"
                      className={sectionHeadingClassName}
                    >
                      Technologies for {service.title}
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      Technology choices should reflect functional
                      needs, integrations, maintainability, security
                      requirements and the existing technical
                      environment.
                    </p>
                  </div>

                  {technologies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-border bg-card px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-amber-500/50"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
                      The technology stack will be recommended after
                      reviewing your project requirements.
                    </p>
                  )}

                  <Link
                    to="/technology"
                    className={`inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 ${focusClassName}`}
                  >
                    Explore our technology ecosystem
                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </section>

                {/* Features */}
                <section
                  aria-labelledby="features-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className={eyebrowClassName}>
                      Functional Scope
                    </p>

                    <h2
                      id="features-heading"
                      className={sectionHeadingClassName}
                    >
                      Capabilities & Features
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      The following capabilities describe potential
                      areas of work. Final functionality depends on
                      the agreed project scope.
                    </p>
                  </div>

                  {features.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {features.map((feature, index) => (
                        <article
                          key={`${feature}-${index}`}
                          className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-amber-500/50"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-6 text-foreground">
                            {feature}
                          </span>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Capabilities are defined during project discovery.
                    </p>
                  )}
                </section>

                {/* Delivery process */}
                <section
                  aria-labelledby="delivery-process-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className={eyebrowClassName}>
                      Engineering Delivery
                    </p>

                    <h2
                      id="delivery-process-heading"
                      className={sectionHeadingClassName}
                    >
                      Our Delivery Process
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      A structured approach helps establish
                      requirements, validate decisions and align
                      implementation with the agreed scope.
                    </p>
                  </div>

                  {process.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {process.map((phase, index) => (
                        <article
                          key={`${phase.step}-${phase.title}`}
                          className="relative rounded-xl border border-border bg-card p-5 transition-all hover:border-amber-500/50 hover:shadow-sm"
                        >
                          <span className="inline-flex rounded-md bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                            PHASE {phase.step ?? index + 1}
                          </span>

                          <h3 className="mt-3 text-base font-bold text-foreground">
                            {phase.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {phase.desc}
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      The delivery process will be agreed during
                      project planning.
                    </p>
                  )}
                </section>

                {/* Deliverables */}
                <section
                  aria-labelledby="deliverables-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className={eyebrowClassName}>
                      Project Scope
                    </p>

                    <h2
                      id="deliverables-heading"
                      className={sectionHeadingClassName}
                    >
                      Potential Project Deliverables
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      Deliverables are confirmed according to the
                      approved requirements, responsibilities and
                      implementation plan.
                    </p>
                  </div>

                  {deliverables.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {deliverables.map((deliverable, index) => (
                        <div
                          key={`${deliverable}-${index}`}
                          className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4"
                        >
                          <ShieldCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-6 text-foreground">
                            {deliverable}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Project deliverables will be agreed during
                      discovery and scope definition.
                    </p>
                  )}
                </section>

                {/* FAQs */}
                {faqs.length > 0 && (
                  <section
                    aria-labelledby="faq-heading"
                    className="space-y-5"
                  >
                    <div>
                      <p className={eyebrowClassName}>
                        Service Questions
                      </p>

                      <h2
                        id="faq-heading"
                        className={sectionHeadingClassName}
                      >
                        Frequently Asked Questions
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        Review common questions about {service.title}.
                        For project-specific guidance, contact our team.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {faqs.map((faq, index) => (
                        <article
                          key={`${faq.question}-${index}`}
                          className="rounded-xl border border-border bg-card p-4 sm:p-5"
                        >
                          <h3 className="flex items-start gap-2.5 text-sm font-bold leading-6 text-foreground">
                            <HelpCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />
                            <span>{faq.question}</span>
                          </h3>

                          <p className="mt-3 pl-7 text-sm leading-7 text-muted-foreground">
                            {faq.answer}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Sidebar */}
              <aside
                aria-label="Service inquiry and company contact"
                className="min-w-0 lg:col-span-4"
              >
                <div className="space-y-5 lg:sticky lg:top-24">
                  {/* Inquiry form */}
                  <section
                    aria-labelledby="service-inquiry-heading"
                    className="scroll-mt-24 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6"
                  >
                    <div className="border-b border-border pb-4">
                      <p className={eyebrowClassName}>
                        Project Consultation
                      </p>

                      <h2
                        id="service-inquiry-heading"
                        className="font-display text-xl font-bold text-foreground"
                      >
                        Discuss {service.title}
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Share your business goal, current challenge and
                        expected outcome. Our team can review the details
                        and discuss a suitable next step.
                      </p>
                    </div>

                    <form
                      onSubmit={handleInquirySubmit}
                      className="mt-5 space-y-4"
                      noValidate
                      aria-busy={submitting}
                    >
                      <div>
                        <label
                          htmlFor="service-name"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Full Name <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="service-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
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
                          htmlFor="service-email"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Email Address{" "}
                          <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="service-email"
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
                          htmlFor="service-mobile"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Mobile Number{" "}
                          <span aria-hidden="true">*</span>
                        </label>

                        <Input
                          id="service-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="+91 90000 00000"
                          value={form.mobile}
                          onChange={(event) =>
                            updateForm("mobile", event.target.value)
                          }
                          autoComplete="tel"
                          maxLength={25}
                          required
                          disabled={submitting}
                          className={inputClassName}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="service-requirement"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Project Requirements
                        </label>

                        <Textarea
                          id="service-requirement"
                          name="requirement"
                          rows={5}
                          placeholder={`Describe your requirements for ${service.title}...`}
                          value={form.requirement}
                          onChange={(event) =>
                            updateForm(
                              "requirement",
                              event.target.value,
                            )
                          }
                          maxLength={2000}
                          disabled={submitting}
                          className="mt-1 w-full resize-y"
                        />

                        <p className="mt-1 text-right text-[11px] text-muted-foreground">
                          {form.requirement.length}/2000
                        </p>
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting}
                        className={`h-11 w-full rounded-md bg-amber-500 text-sm font-semibold text-[#071A3D] hover:bg-amber-600 ${focusClassName}`}
                      >
                        {submitting ? (
                          <>
                            <LoaderCircle
                              className="mr-2 h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            Submitting Inquiry...
                          </>
                        ) : (
                          <>
                            Discuss This Service
                            <ArrowRight
                              className="ml-2 h-4 w-4"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </Button>

                      <p className="text-xs leading-5 text-muted-foreground">
                        By submitting this form, you request contact
                        regarding {service.title}. Project scope,
                        timelines and commercial terms are subject to
                        further discussion.
                      </p>

                      {whatsappUrl && (
                        <div className="border-t border-border pt-4 text-center">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 ${focusClassName}`}
                          >
                            <MessageSquare
                              className="h-4 w-4"
                              aria-hidden="true"
                            />

                            Chat on WhatsApp

                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </form>
                  </section>

                  {/* Technology summary */}
                  <section
                    aria-labelledby="service-stack-heading"
                    className="rounded-xl border border-border bg-card p-5 sm:p-6"
                  >
                    <p className={eyebrowClassName}>
                      Technology Overview
                    </p>

                    <h2
                      id="service-stack-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      Technology Stack
                    </h2>

                    {technologies.length > 0 ? (
                      <ul className="mt-4 space-y-3">
                        {technologies.slice(0, 8).map((technology) => (
                          <li
                            key={technology}
                            className="flex items-start gap-2.5"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <span className="break-words font-mono text-xs text-muted-foreground">
                              {technology}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        The recommended stack will depend on your
                        project requirements.
                      </p>
                    )}

                    <Link
                      to="/technology"
                      className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 ${focusClassName}`}
                    >
                      Explore technologies
                      <ArrowRight
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </section>

                  {/* Company contact */}
                  <section
                    aria-labelledby="company-contact-heading"
                    className="rounded-xl border border-border bg-card p-5 sm:p-6"
                  >
                    <p className={eyebrowClassName}>
                      ADYANTA Technologies
                    </p>

                    <h2
                      id="company-contact-heading"
                      className="font-display text-lg font-bold text-foreground"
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
                          {companyLocation}
                        </p>
                      </div>

                      {phoneHref && COMPANY_INFO.phone && (
                        <a
                          href={phoneHref}
                          className={`flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusClassName}`}
                        >
                          <Phone
                            className="h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span>{COMPANY_INFO.phone}</span>
                        </a>
                      )}

                      {emailHref && COMPANY_INFO.email && (
                        <a
                          href={emailHref}
                          className={`flex items-start gap-3 break-all text-sm text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusClassName}`}
                        >
                          <MessageSquare
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span>{COMPANY_INFO.email}</span>
                        </a>
                      )}
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-3">
                      <Link
                        to="/get-a-quote"
                        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 ${focusClassName}`}
                      >
                        Get a Project Quote
                        <ArrowRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to="/contact"
                        className={`inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:text-amber-700 dark:hover:text-amber-400 ${focusClassName}`}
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

        {/* Related portfolio */}
        {relatedPortfolio.length > 0 && (
          <section
            aria-labelledby="related-portfolio-heading"
            className="border-t border-border/60 bg-card py-14 sm:py-16"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 max-w-3xl">
                <p className={eyebrowClassName}>
                  Related Experience
                </p>

                <h2
                  id="related-portfolio-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Related Portfolio Projects
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore portfolio entries that share technologies
                  with {service.title}. Technology overlap alone does
                  not necessarily mean a project delivered this exact
                  service.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedPortfolio.map((project) => (
                  <article
                    key={project.id}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-md sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                        {project.category}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        Portfolio project
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className={focusClassName}
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {project.shortSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(project.technologies ?? [])
                        .slice(0, 4)
                        .map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                    </div>

                    <div className="mt-5 border-t border-border pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className={`inline-flex items-center gap-2 text-sm font-semibold text-amber-700 transition-colors hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 ${focusClassName}`}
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

              <div className="mt-7">
                <Link
                  to="/portfolio"
                  className={`inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-700 dark:hover:text-amber-400 ${focusClassName}`}
                >
                  Explore all portfolio projects
                  <ArrowRight
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Internal navigation */}
        <section
          aria-labelledby="service-navigation-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <p className={eyebrowClassName}>
                  Explore More
                </p>

                <h2
                  id="service-navigation-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Explore Our Engineering Capabilities
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Learn about our service offerings, technology
                  ecosystem, industry focus and project consultation
                  options.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA pages"
                className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  {
                    label: "All Services",
                    description: "Explore service offerings",
                    path: "/services",
                  },
                  {
                    label: "Technology Ecosystem",
                    description: "Explore technologies",
                    path: "/technology",
                  },
                  {
                    label: "Industries We Serve",
                    description: "Explore industry use cases",
                    path: "/industries",
                  },
                  {
                    label: "Portfolio",
                    description: "Browse project entries",
                    path: "/portfolio",
                  },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex min-h-24 items-center justify-between gap-3 rounded-lg border border-border bg-background p-4 transition-all hover:border-amber-500/50 hover:bg-amber-500/[0.04] ${focusClassName}`}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {item.label}
                      </span>

                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </span>
                    </span>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          aria-labelledby="service-final-cta-heading"
          className="border-t border-border/60 bg-card py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className={eyebrowClassName}>
              From Origin to Infinity
            </p>

            <h2
              id="service-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Let’s Discuss Your {service.title} Project
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell us what your business needs to build, improve or
              automate. Discuss requirements, project scope, suitable
              technologies and a practical delivery approach with ADYANTA.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 sm:w-auto ${focusClassName}`}
              >
                Start Your Project
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className={`inline-flex min-h-12 w-full items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:text-amber-700 dark:hover:text-amber-400 sm:w-auto ${focusClassName}`}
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