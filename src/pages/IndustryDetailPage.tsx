import React, { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Building2,
  ExternalLink,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ChevronRight,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import {
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  COMPANY_INFO,
} from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

interface IndustryForm {
  name: string;
  email: string;
  mobile: string;
  requirement: string;
}

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const industry = CORE_INDUSTRIES.find(
    (item) => item.slug === slug,
  );

  const [form, setForm] = useState<IndustryForm>({
    name: "",
    email: "",
    mobile: "",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const linkedProjects = useMemo(
    () =>
      VERIFIED_PORTFOLIO.filter((project) =>
        industry.verifiedCaseStudies.includes(project.slug),
      ),
    [industry],
  );

  const relatedIndustries = useMemo(() => {
    return CORE_INDUSTRIES.filter(
      (item) =>
        item.slug !== industry.slug &&
        item.category === industry.category,
    ).slice(0, 3);
  }, [industry]);

  const handleFormChange = <K extends keyof IndustryForm>(
    field: K,
    value: IndustryForm[K],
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (mobile.replace(/\D/g, "").length < 7) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    setSubmitting(true);

    storageService.createLead({
      name,
      email,
      mobile,
      industry: industry.name,
      requirement:
        requirement ||
        `Inquiry for ${industry.name} industry practice.`,
      source: "Industry Enquiry",
      pageUrl: `/industries/${industry.slug}`,
      status: "New",
      priority: "High",
    });

    setTimeout(() => {
      setSubmitting(false);

      toast.success(
        `Inquiry for ${industry.name} has been submitted successfully.`,
      );

      setForm({
        name: "",
        email: "",
        mobile: "",
        requirement: "",
      });
    }, 400);
  };

  const industryUrl = `${SITE_URL}/industries/${industry.slug}`;

  const industrySchema = {
    "@type": "Service",
    "@id": `${industryUrl}#service`,
    name: `${industry.name} Software Solutions`,
    url: industryUrl,
    description: industry.overview,
    serviceType: `${industry.name} Industry Software Solutions`,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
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
    category: industry.category,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${industry.name} Technology Capabilities`,
      itemListElement: industry.opportunities
        .slice(0, 6)
        .map((opportunity, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: opportunity,
          },
        })),
    },
  };

  const pageSchema = {
    "@type": "WebPage",
    "@id": `${industryUrl}#webpage`,
    url: industryUrl,
    name: `${industry.name} Software Solutions | ADYANTA Technologies`,
    description: industry.overview,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@id": `${industryUrl}#service`,
    },
  };

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [industrySchema, pageSchema],
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={`${industry.name} Software Solutions | Industry Practice`}
        description={`${industry.overview} ADYANTA Technologies provides custom software, automation, enterprise applications and digital transformation solutions for the ${industry.name} sector.`}
        canonicalPath={`/industries/${industry.slug}`}
        schemaData={combinedSchema}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title={industry.name}
          subtitle={`${industry.overview} Explore ADYANTA Technologies industry-specific software architecture, digital transformation opportunities and related project capabilities.`}
          badge={industry.category}
          breadcrumbs={[
            {
              label: "Industries",
              path: "/industries",
            },
            {
              label: industry.name,
            },
          ]}
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
        />

        {/* INTRO */}
        <section
          aria-labelledby="industry-overview-heading"
          className="bg-background py-14 md:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Building2
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>{industry.category}</span>
                </div>

                <h2
                  id="industry-overview-heading"
                  className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl"
                >
                  {industry.name} Industry Software &amp; Digital
                  Transformation
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {industry.overview}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button
                    asChild
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label={`Request a quote for ${industry.name} software solutions`}
                    >
                      Discuss This Industry
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button asChild variant="outline">
                    <Link
                      to="/portfolio"
                      aria-label="Explore ADYANTA Technologies portfolio"
                    >
                      Explore Portfolio
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Layers className="h-5 w-5" />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                        Industry Focus
                      </span>

                      <h3 className="font-display text-lg font-bold text-foreground">
                        {industry.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border/60 pt-4 text-xs">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">
                        Sector
                      </span>
                      <strong className="text-right text-foreground">
                        {industry.category}
                      </strong>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">
                        Case Studies
                      </span>
                      <strong className="text-right text-foreground">
                        {linkedProjects.length}
                      </strong>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">
                        Delivery
                      </span>
                      <strong className="text-right text-foreground">
                        India &amp; International
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHALLENGES + OPPORTUNITIES */}
        <section
          aria-labelledby="industry-challenges-heading"
          className="border-y border-border bg-muted/30 py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Industry Analysis
              </span>

              <h2
                id="industry-challenges-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Industry Challenges &amp; Digital Opportunities
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Understanding operational bottlenecks helps determine where
                software, automation, integration and data visibility can add
                value within the {industry.name} sector.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* CHALLENGES */}
              <div className="space-y-4 rounded-xl border border-destructive/20 bg-destructive/5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-destructive">
                  <AlertTriangle
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h3>Sector Bottlenecks</h3>
                </div>

                <ul className="space-y-3">
                  {industry.challenges.map((challenge, index) => (
                    <li
                      key={`${industry.slug}-challenge-${index}`}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <span
                        className="mt-0.5 font-bold text-destructive"
                        aria-hidden="true"
                      >
                        •
                      </span>

                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* OPPORTUNITIES */}
              <div className="space-y-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h3>Digital Transformation Pathways</h3>
                </div>

                <ul className="space-y-3">
                  {industry.opportunities.map(
                    (opportunity, index) => (
                      <li
                        key={`${industry.slug}-opportunity-${index}`}
                        className="flex items-start gap-2 text-xs text-muted-foreground"
                      >
                        <span
                          className="mt-0.5 font-bold text-emerald-600"
                          aria-hidden="true"
                        >
                          •
                        </span>

                        <span>{opportunity}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section
          aria-labelledby="workflow-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                  aria-hidden="true"
                >
                  <Layers className="h-5 w-5" />
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Process Architecture
                  </span>

                  <h2
                    id="workflow-heading"
                    className="font-display text-2xl font-bold text-foreground"
                  >
                    Typical {industry.name} Operational Workflow
                  </h2>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {industry.workflowExample}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED CASE STUDIES */}
        {linkedProjects.length > 0 && (
          <section
            aria-labelledby="case-studies-heading"
            className="border-y border-border bg-muted/20 py-16"
          >
            <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <ShieldCheck
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Published Portfolio References</span>
                </div>

                <h2
                  id="case-studies-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Software Projects in the {industry.name} Vertical
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Explore projects from the published ADYANTA portfolio that
                  are associated with this industry practice.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {linkedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-md"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          {project.client}
                        </span>

                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Published
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          aria-label={`Read ${project.name} case study`}
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {project.shortSummary}
                      </p>

                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies
                            .slice(0, 4)
                            .map((technology) => (
                              <span
                                key={technology}
                                className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                              >
                                {technology}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-5">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                        aria-label={`View ${project.name} portfolio details`}
                      >
                        View Case Study
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                          aria-label={`Visit ${project.name} live website`}
                        >
                          Live Website
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* INQUIRY + COMPANY */}
        <section
          aria-labelledby="industry-inquiry-heading"
          className="bg-background py-16 md:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* FORM */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8">
                  <div className="mb-6 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      Industry Engagement
                    </span>

                    <h2
                      id="industry-inquiry-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Discuss Your {industry.name} Software Requirement
                    </h2>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Share your business requirement, RFP, workflow or
                      technology challenge with the ADYANTA Technologies team.
                    </p>
                  </div>

                  <form
                    onSubmit={handleInquirySubmit}
                    className="space-y-4"
                    aria-label={`Inquiry form for ${industry.name} software solutions`}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="industry-name"
                          className="text-xs font-semibold text-foreground"
                        >
                          Your Name *
                        </label>

                        <Input
                          id="industry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Full name"
                          value={form.name}
                          onChange={(event) =>
                            handleFormChange(
                              "name",
                              event.target.value,
                            )
                          }
                          minLength={2}
                          maxLength={100}
                          required
                          aria-required="true"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="industry-email"
                          className="text-xs font-semibold text-foreground"
                        >
                          Corporate Email *
                        </label>

                        <Input
                          id="industry-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="name@company.com"
                          value={form.email}
                          onChange={(event) =>
                            handleFormChange(
                              "email",
                              event.target.value,
                            )
                          }
                          maxLength={150}
                          required
                          aria-required="true"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="industry-mobile"
                        className="text-xs font-semibold text-foreground"
                      >
                        Mobile / WhatsApp *
                      </label>

                      <Input
                        id="industry-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 90000 00000"
                        value={form.mobile}
                        onChange={(event) =>
                          handleFormChange(
                            "mobile",
                            event.target.value,
                          )
                        }
                        minLength={7}
                        maxLength={20}
                        required
                        aria-required="true"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="industry-requirement"
                        className="text-xs font-semibold text-foreground"
                      >
                        Scope / RFP / Requirements
                      </label>

                      <Textarea
                        id="industry-requirement"
                        name="requirement"
                        rows={5}
                        maxLength={3000}
                        placeholder={`Describe your ${industry.name} software requirement...`}
                        value={form.requirement}
                        onChange={(event) =>
                          handleFormChange(
                            "requirement",
                            event.target.value,
                          )
                        }
                      />

                      <p className="text-[11px] text-muted-foreground">
                        {form.requirement.length}/3000 characters
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-11 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                    >
                      {submitting
                        ? "Submitting Inquiry..."
                        : "Submit Industry Inquiry"}

                      {!submitting && (
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      )}
                    </Button>
                  </form>
                </div>
              </div>

              {/* COMPANY SIDEBAR */}
              <aside
                aria-label="ADYANTA Technologies company information"
                className="space-y-5 lg:col-span-5"
              >
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="space-y-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                      <Building2
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      ADYANTA Technologies
                    </span>

                    <h3 className="font-display text-2xl font-bold text-foreground">
                      Enterprise Software Engineering
                    </h3>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Custom software, enterprise platforms, e-governance,
                      AI automation, cloud engineering, cybersecurity, mobile
                      applications and digital transformation.
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border pt-5 text-xs">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <address className="not-italic leading-relaxed text-muted-foreground">
                        {COMPANY_ADDRESS}
                      </address>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <a
                        href="tel:+919004763926"
                        className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="break-all text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-muted-foreground">
                        {COMPANY_INFO.hours}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-600"
                  aria-label={`Contact ADYANTA Technologies about ${industry.name} via WhatsApp`}
                >
                  <MessageSquare
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Discuss on WhatsApp
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* RELATED INDUSTRIES */}
        {relatedIndustries.length > 0 && (
          <section
            aria-labelledby="related-industries-heading"
            className="border-t border-border bg-muted/20 py-14"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Related Industry Practices
                </span>

                <h2
                  id="related-industries-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Explore Related Industry Solutions
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Explore additional industry-specific software capabilities
                  available from ADYANTA Technologies.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {relatedIndustries.map((relatedIndustry) => (
                  <article
                    key={relatedIndustry.id}
                    className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-md"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {relatedIndustry.category}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      <Link
                        to={`/industries/${relatedIndustry.slug}`}
                        aria-label={`Explore ${relatedIndustry.name} industry solutions`}
                      >
                        {relatedIndustry.name}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {relatedIndustry.overview}
                    </p>

                    <Link
                      to={`/industries/${relatedIndustry.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      aria-label={`View ${relatedIndustry.name} industry practice`}
                    >
                      View Industry Practice
                      <ChevronRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FINAL CTA */}
        <section
          aria-labelledby="industry-final-cta-heading"
          className="border-t border-amber-500/20 bg-[#071A3D] py-16 text-white"
        >
          <div className="mx-auto max-w-5xl space-y-6 px-4 text-center sm:px-6">
            <ShieldCheck
              className="mx-auto h-8 w-8 text-amber-400"
              aria-hidden="true"
            />

            <h2
              id="industry-final-cta-heading"
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Build the Right {industry.name} Technology Platform
            </h2>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300">
              Discuss your workflows, integrations, automation goals and
              digital transformation requirements with ADYANTA Technologies.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button
                asChild
                className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
              >
                <Link
                  to="/get-a-quote"
                  aria-label={`Get a quote for ${industry.name} software development`}
                >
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
                className="border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                <Link
                  to="/contact"
                  aria-label="Contact ADYANTA Technologies"
                >
                  Contact ADYANTA
                </Link>
              </Button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
                aria-label={`Chat with ADYANTA Technologies about ${industry.name} on WhatsApp`}
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};