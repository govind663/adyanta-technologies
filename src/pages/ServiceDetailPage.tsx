import React, { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";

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
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import {
  CORE_SERVICES,
  VERIFIED_PORTFOLIO,
  COMPANY_INFO,
} from "@/data/mockData";

import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = CORE_SERVICES.find(
    (item) => item.slug === slug,
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const relatedPortfolio = useMemo(() => {
    if (!service) return [];

    const serviceTechnologies = new Set(
      (service.technologies || []).map((technology) =>
        technology.toLowerCase(),
      ),
    );

    const scoredProjects = VERIFIED_PORTFOLIO.map((project) => {
      const overlap = project.technologies.filter((technology) =>
        serviceTechnologies.has(technology.toLowerCase()),
      ).length;

      return {
        project,
        overlap,
      };
    });

    return scoredProjects
      .filter((item) => item.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap)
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
      description: service.overview,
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
        {
          "@type": "Place",
          name: "Worldwide",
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
        itemListElement: service.features.map(
          (feature, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: feature,
            },
          }),
        ),
      },
      keywords: [
        service.title,
        service.category,
        ...service.technologies,
        "software development",
        "enterprise software",
        "digital transformation",
        "ADYANTA Technologies",
      ],
    };
  }, [service]);

  const handleInquirySubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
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

    if (!service) return;

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: service.title,
        requirement:
          requirement ||
          `Inquiry specifically regarding ${service.title}.`,
        source: "Service Enquiry",
        pageUrl: `/services/${service.slug}`,
        status: "New",
        priority: "High",
      });

      setTimeout(() => {
        setSubmitting(false);

        toast.success(
          `Inquiry for ${service.title} submitted. Senior consultants will respond.`,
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

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title={`${service.title} Services | Enterprise Consulting`}
        description={`${service.shortDesc} Explore ADYANTA Technologies' ${service.title} capabilities, features, engineering process, deliverables, technologies, FAQs and project consultation options.`}
        canonicalPath={`/services/${service.slug}`}
        type="service"
        schemaData={serviceSchema}
      />

      {/* Service Hero */}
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
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Main Service Content */}
        <section
          aria-labelledby="service-overview-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Main Content */}
              <div className="space-y-12 lg:col-span-8">
                {/* Service Introduction */}
                <section
                  aria-labelledby="service-overview-heading"
                  className="space-y-4"
                >
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Enterprise Engineering Service
                  </p>

                  <h1
                    id="service-overview-heading"
                    className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    {service.title}
                  </h1>

                  <p className="max-w-4xl text-sm leading-7 text-muted-foreground">
                    {service.overview}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      {service.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      Enterprise Delivery
                    </span>
                  </div>
                </section>

                {/* Business Problems & Solution */}
                <section
                  aria-labelledby="business-challenges-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Business Context
                    </p>

                    <h2
                      id="business-challenges-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Business Challenges & ADYANTA Solution
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <article className="space-y-3 rounded-xl border border-destructive/20 bg-destructive/5 p-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-destructive">
                        <AlertCircle
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        <h3>Common Business Challenges</h3>
                      </div>

                      <ul className="space-y-2 text-xs text-muted-foreground">
                        {service.businessProblems.map(
                          (problem, index) => (
                            <li
                              key={`${problem}-${index}`}
                              className="flex items-start gap-2"
                            >
                              <span
                                className="font-bold text-destructive"
                                aria-hidden="true"
                              >
                                •
                              </span>

                              <span>{problem}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </article>

                    <article className="space-y-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                        <CheckCircle2
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        <h3>The ADYANTA Solution</h3>
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {service.solution}
                      </p>
                    </article>
                  </div>
                </section>

                {/* Technologies */}
                <section
                  aria-labelledby="technology-stack-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Engineering Stack
                    </p>

                    <h2
                      id="technology-stack-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Technologies Used for {service.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-card px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-amber-500/40"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Features & Benefits */}
                <section
                  aria-labelledby="features-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Functional Scope
                    </p>

                    <h2
                      id="features-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Architectural Capabilities & Features
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.features.map((feature, index) => (
                      <div
                        key={`${feature}-${index}`}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3.5 transition-all hover:border-amber-500/40 hover:shadow-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span className="text-xs font-medium text-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Engineering Process */}
                <section
                  aria-labelledby="delivery-process-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Engineering Delivery
                    </p>

                    <h2
                      id="delivery-process-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Our Engineering & Delivery Process
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {service.process.map((phase) => (
                      <article
                        key={phase.step}
                        className="rounded-lg border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-md"
                      >
                        <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                          PHASE {phase.step}
                        </span>

                        <h3 className="mt-2 font-display text-sm font-bold text-foreground">
                          {phase.title}
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {phase.desc}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>

                {/* Deliverables */}
                <section
                  aria-labelledby="deliverables-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Project Scope
                    </p>

                    <h2
                      id="deliverables-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Concrete Deliverables
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.deliverables.map(
                      (deliverable, index) => (
                        <div
                          key={`${deliverable}-${index}`}
                          className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/30 p-3.5"
                        >
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-xs font-medium text-foreground">
                            {deliverable}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </section>

                {/* FAQs */}
                <section
                  aria-labelledby="faq-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Service Questions
                    </p>

                    <h2
                      id="faq-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Frequently Asked Questions
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {service.faqs.map((faq, index) => (
                      <article
                        key={`${faq.question}-${index}`}
                        className="rounded-lg border border-border bg-card p-4 transition-all hover:border-amber-500/40"
                      >
                        <h3 className="flex items-start gap-2 text-sm font-bold text-foreground">
                          <HelpCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span>{faq.question}</span>
                        </h3>

                        <p className="mt-2 pl-6 text-xs leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  {/* Contextual Inquiry Form */}
                  <section
                    aria-labelledby="service-inquiry-heading"
                    className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-md"
                  >
                    <div className="space-y-1 border-b border-border/60 pb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Dedicated Inquiry
                      </span>

                      <h2
                        id="service-inquiry-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Consult on {service.title}
                      </h2>

                      <p className="text-xs leading-5 text-muted-foreground">
                        Connect directly with the ADYANTA Technologies
                        team to discuss requirements, architecture and
                        implementation planning.
                      </p>
                    </div>

                    <form
                      onSubmit={handleInquirySubmit}
                      className="space-y-3 text-xs"
                      noValidate
                    >
                      <div>
                        <label
                          htmlFor="service-name"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Full Name *
                        </label>

                        <Input
                          id="service-name"
                          name="name"
                          type="text"
                          placeholder="Your name"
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
                          htmlFor="service-email"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Corporate Email *
                        </label>

                        <Input
                          id="service-email"
                          name="email"
                          type="email"
                          placeholder="name@company.com"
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
                          htmlFor="service-mobile"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Mobile Number *
                        </label>

                        <Input
                          id="service-mobile"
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
                          htmlFor="service-requirement"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Project Details
                        </label>

                        <Textarea
                          id="service-requirement"
                          name="requirement"
                          rows={4}
                          placeholder={`Tell us about your requirements for ${service.title}...`}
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
                          : "Send Inquiry to Engineers"}
                      </Button>

                      <div className="pt-2 text-center">
                        <a
                          href={COMPANY_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                        >
                          <MessageSquare
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />

                          Chat on WhatsApp Now

                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <p className="text-[10px] leading-5 text-muted-foreground">
                        By submitting this form, you are requesting
                        consultation regarding {service.title}. Final
                        scope, timelines and commercial terms depend on
                        project requirements.
                      </p>
                    </form>
                  </section>

                  {/* Service Technology Summary */}
                  <section
                    aria-labelledby="service-stack-heading"
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Engineering Stack
                      </span>

                      <h2
                        id="service-stack-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Technologies & Delivery
                      </h2>
                    </div>

                    <div className="mt-5 space-y-3">
                      {service.technologies
                        .slice(0, 8)
                        .map((technology) => (
                          <div
                            key={technology}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <span className="font-mono text-xs text-muted-foreground">
                              {technology}
                            </span>
                          </div>
                        ))}
                    </div>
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
                        <MessageSquare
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

        {/* Related Portfolio */}
        {relatedPortfolio.length > 0 && (
          <section
            aria-labelledby="related-portfolio-heading"
            className="border-t border-border/60 bg-card py-14"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Relevant Experience
                </p>

                <h2
                  id="related-portfolio-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Related Production Case Studies
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Explore verified portfolio projects that use
                  technologies or engineering capabilities related to{" "}
                  {service.title}.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPortfolio.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded bg-muted px-2.5 py-1 text-[10px] font-medium text-foreground/80">
                          {project.category}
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
                          to={`/portfolio/${project.slug}`}
                          className="focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">
                        {project.shortSummary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies
                          .slice(0, 4)
                          .map((technology) => (
                            <span
                              key={technology}
                              className="rounded bg-muted px-2 py-1 font-mono text-[10px] text-muted-foreground"
                            >
                              {technology}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-border/60 pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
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

        {/* Internal SEO Navigation */}
        <section
          aria-labelledby="service-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="service-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies' Engineering Capabilities
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Discover related software services, technology
                  capabilities, industries, verified projects and
                  consultation options from ADYANTA Technologies.
                </p>
              </div>

              <nav
                aria-label="Service related navigation"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  All Services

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

                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Verified Portfolio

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
              Build With {service.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Share your business requirements with ADYANTA Technologies
              and discuss the right architecture, technology stack,
              delivery approach and implementation scope for your
              project.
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