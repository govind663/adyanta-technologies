
import React, { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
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
import PageMeta from "@/components/common/PageMeta";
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

const PHONE_LINK = "tel:+919004763926";

interface IndustryForm {
  name: string;
  email: string;
  mobile: string;
  requirement: string;
}

const INITIAL_FORM: IndustryForm = {
  name: "",
  email: "",
  mobile: "",
  requirement: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeText = (value: string) => value.trim();

const getIndustryUrl = (slug: string) =>
  `${SITE_URL}/industries/${slug}`;

const serializeJsonLd = (value: unknown): string =>
  JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    const replacements: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029",
    };

    return replacements[character] ?? character;
  });

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const industry = useMemo(
    () => CORE_INDUSTRIES.find((item) => item.slug === slug),
    [slug],
  );

  const [form, setForm] = useState<IndustryForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  /*
   * Keep hooks above the conditional return so that hook ordering
   * remains consistent when the route slug changes.
   */
  const linkedProjects = useMemo(() => {
    if (!industry) return [];

    const caseStudySlugs = industry.verifiedCaseStudies ?? [];

    return VERIFIED_PORTFOLIO.filter((project) =>
      caseStudySlugs.includes(project.slug),
    );
  }, [industry]);

  const relatedIndustries = useMemo(() => {
    if (!industry) return [];

    return CORE_INDUSTRIES.filter(
      (item) =>
        item.slug !== industry.slug &&
        item.category === industry.category,
    ).slice(0, 3);
  }, [industry]);

  const challenges = industry?.challenges ?? [];
  const opportunities = industry?.opportunities ?? [];

  const handleFormChange = <K extends keyof IndustryForm>(
    field: K,
    value: IndustryForm[K],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleInquirySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!industry || submitting) return;

    const name = normalizeText(form.name);
    const email = normalizeText(form.email).toLowerCase();
    const mobile = normalizeText(form.mobile);
    const requirement = normalizeText(form.requirement);

    if (!name || !email || !mobile) {
      toast.error("Please enter your name, email, and mobile number.");
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (name.length > 100) {
      toast.error("Name must be 100 characters or fewer.");
      return;
    }

    if (email.length > 150 || !EMAIL_REGEX.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (mobile.length > 20 || mobile.replace(/\D/g, "").length < 7) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    if (requirement.length > 3000) {
      toast.error("Requirements must be 3000 characters or fewer.");
      return;
    }

    setSubmitting(true);

    try {
      await storageService.createLead({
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

      toast.success(
        `Your ${industry.name} inquiry has been submitted successfully.`,
      );

      setForm({ ...INITIAL_FORM });
    } catch (error) {
      console.error("Industry inquiry submission failed:", error);

      toast.error(
        "We couldn't submit your inquiry. Please try again or contact our team directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const industryUrl = getIndustryUrl(industry.slug);

  const pageTitle = `${industry.name} Software Solutions | ADYANTA Technologies`;

  const pageDescription =
    `${industry.overview} ADYANTA Technologies delivers custom software, ` +
    `enterprise applications, automation and digital transformation solutions ` +
    `for the ${industry.name} sector.`;

  const industrySchema = {
    "@type": "Service",
    "@id": `${industryUrl}#service`,
    name: `${industry.name} Software Solutions`,
    url: industryUrl,
    description: industry.overview,
    serviceType: `${industry.name} Industry Software Solutions`,
    category: industry.category,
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
        "@type": "AdministrativeArea",
        name: "Maharashtra",
      },
      {
        "@type": "City",
        name: "Navi Mumbai",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${industry.name} Technology Capabilities`,
      itemListElement: opportunities.slice(0, 6).map(
        (opportunity, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: opportunity,
          },
        }),
      ),
    },
  };

  const pageSchema = {
    "@type": "WebPage",
    "@id": `${industryUrl}#webpage`,
    url: industryUrl,
    name: pageTitle,
    description: pageDescription,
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
      <PageMeta
        title={`${industry.name} Software Solutions`}
        description={pageDescription}
        canonicalPath={`/industries/${industry.slug}`}
        type="service"
        ogImageAlt={`${industry.name} industry software solutions by ADYANTA Technologies`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(combinedSchema),
        }}
      />

      <main id="main-content">
        {/* HERO */}
        <BreadcrumbHero
          title={industry.name}
          subtitle={`${industry.overview} Explore industry-specific software, operational improvements, integration opportunities and digital transformation capabilities from ADYANTA Technologies.`}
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

        {/* INDUSTRY OVERVIEW */}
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

                <p className="text-sm leading-relaxed text-muted-foreground">
                  From process digitization and enterprise integrations to
                  automation and data visibility, technology initiatives
                  should be aligned with your operational priorities,
                  existing systems and business goals.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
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

              <aside
                aria-label={`${industry.name} industry summary`}
                className="lg:col-span-4"
              >
                <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Layers className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                        Industry Focus
                      </span>

                      <h3 className="font-display text-lg font-bold text-foreground">
                        {industry.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-border/60 pt-4 text-xs">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">Sector</span>
                      <strong className="max-w-[65%] text-right text-foreground">
                        {industry.category}
                      </strong>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">
                        Published Case Studies
                      </span>
                      <strong className="text-right text-foreground">
                        {linkedProjects.length}
                      </strong>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">
                        Opportunities
                      </span>
                      <strong className="text-right text-foreground">
                        {opportunities.length}
                      </strong>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-muted-foreground">Delivery</span>
                      <strong className="text-right text-foreground">
                        India &amp; International
                      </strong>
                    </div>
                  </div>

                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center gap-2 border-t border-border/60 pt-4 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Discuss your requirements
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CHALLENGES AND OPPORTUNITIES */}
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

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Understanding operational bottlenecks helps identify where
                software, automation, integration and better data visibility
                may improve outcomes in the {industry.name} sector.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* CHALLENGES */}
              <article className="space-y-4 rounded-xl border border-destructive/20 bg-destructive/5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-destructive">
                  <AlertTriangle
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h3>Sector Bottlenecks</h3>
                </div>

                {challenges.length > 0 ? (
                  <ul className="space-y-3">
                    {challenges.map((challenge, index) => (
                      <li
                        key={`${industry.slug}-challenge-${index}`}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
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
                ) : (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Industry challenges depend on your current workflows,
                    technology landscape and business objectives. Contact our
                    team to discuss your specific requirements.
                  </p>
                )}
              </article>

              {/* OPPORTUNITIES */}
              <article className="space-y-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h3>Digital Transformation Pathways</h3>
                </div>

                {opportunities.length > 0 ? (
                  <ul className="space-y-3">
                    {opportunities.map((opportunity, index) => (
                      <li
                        key={`${industry.slug}-opportunity-${index}`}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-0.5 font-bold text-emerald-600"
                          aria-hidden="true"
                        >
                          •
                        </span>
                        <span>{opportunity}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Potential initiatives can be identified through a review
                    of existing processes, integrations, reporting needs and
                    automation opportunities.
                  </p>
                )}
              </article>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
              <div className="max-w-2xl space-y-1">
                <h3 className="font-semibold text-foreground">
                  Have a specific industry challenge?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Share your process, integration or software requirements
                  with our team.
                </p>
              </div>

              <Button
                asChild
                className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
              >
                <Link to="/get-a-quote">
                  Discuss a Solution
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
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

                <div className="min-w-0 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Process Architecture
                  </span>

                  <h2
                    id="workflow-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Typical {industry.name} Operational Workflow
                  </h2>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {industry.workflowExample ||
                      `A suitable workflow for ${industry.name} begins with understanding business requirements, mapping existing processes, identifying integration needs and defining measurable delivery goals. The final workflow should reflect your organization's actual operating model.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PUBLISHED CASE STUDIES */}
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
                  Explore published ADYANTA portfolio projects associated
                  with this industry practice.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {linkedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-md"
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          {project.client}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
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

                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.shortSummary}
                      </p>

                      {(project.technologies?.length ?? 0) > 0 && (
                        <div
                          className="flex flex-wrap gap-1.5 pt-1"
                          aria-label="Technologies used"
                        >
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
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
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
                          aria-label={`Visit ${project.name} live website in a new tab`}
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

        {/* INDUSTRY INQUIRY AND COMPANY INFORMATION */}
        <section
          aria-labelledby="industry-inquiry-heading"
          className="bg-background py-16 md:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* INQUIRY FORM */}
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

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Share your business requirement, RFP, workflow or
                      technology challenge with the ADYANTA Technologies team.
                      You can leave the message brief and our team can discuss
                      the relevant details with you.
                    </p>
                  </div>

                  <form
                    onSubmit={handleInquirySubmit}
                    className="space-y-5"
                    aria-label={`Inquiry form for ${industry.name} software solutions`}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="industry-name"
                          className="text-sm font-semibold text-foreground"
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
                            handleFormChange("name", event.target.value)
                          }
                          minLength={2}
                          maxLength={100}
                          required
                          disabled={submitting}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="industry-email"
                          className="text-sm font-semibold text-foreground"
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
                            handleFormChange("email", event.target.value)
                          }
                          maxLength={150}
                          required
                          disabled={submitting}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="industry-mobile"
                        className="text-sm font-semibold text-foreground"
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
                          handleFormChange("mobile", event.target.value)
                        }
                        minLength={7}
                        maxLength={20}
                        required
                        disabled={submitting}
                      />

                      <p className="text-xs text-muted-foreground">
                        Include your country code if you are contacting us
                        from outside India.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="industry-requirement"
                        className="text-sm font-semibold text-foreground"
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
                        disabled={submitting}
                        aria-describedby="industry-requirement-count"
                      />

                      <p
                        id="industry-requirement-count"
                        className="text-xs text-muted-foreground"
                        aria-live="polite"
                      >
                        {form.requirement.length}/3000 characters
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-11 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                    >
                      {submitting ? (
                        <>
                          <span
                            className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[#071A3D]/30 border-t-[#071A3D]"
                            aria-hidden="true"
                          />
                          Submitting Inquiry...
                        </>
                      ) : (
                        <>
                          Submit Industry Inquiry
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      By submitting this form, you are requesting that our
                      team contact you regarding your inquiry. Please do not
                      include passwords or other sensitive credentials.
                    </p>
                  </form>
                </div>
              </div>

              {/* COMPANY SIDEBAR */}
              <aside
                aria-label="ADYANTA Technologies company information"
                className="space-y-5 lg:col-span-5"
              >
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
                  <div className="space-y-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Building2 className="h-5 w-5" />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      ADYANTA Technologies
                    </span>

                    <h3 className="font-display text-2xl font-bold text-foreground">
                      Enterprise Software Engineering
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Custom software, enterprise platforms, e-governance,
                      AI automation, cloud engineering, cybersecurity, mobile
                      applications and digital transformation.
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <address className="not-italic leading-relaxed text-muted-foreground">
                        {COMPANY_ADDRESS}
                      </address>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <a
                        href={PHONE_LINK}
                        className="break-words text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="break-all text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="leading-relaxed text-muted-foreground">
                        {COMPANY_INFO.hours}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/contact">
                        Contact Our Team
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  aria-label={`Contact ADYANTA Technologies about ${industry.name} via WhatsApp in a new tab`}
                >
                  <MessageSquare
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Discuss on WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedIndustries.map((relatedIndustry) => (
                  <article
                    key={relatedIndustry.id}
                    className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-md"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {relatedIndustry.category}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      <Link to={`/industries/${relatedIndustry.slug}`}>
                        {relatedIndustry.name}
                      </Link>
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                      {relatedIndustry.overview}
                    </p>

                    <Link
                      to={`/industries/${relatedIndustry.slug}`}
                      className="mt-4 inline-flex items-center gap-1 self-start text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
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

              <div className="mt-7 text-center">
                <Button asChild variant="outline">
                  <Link to="/industries">
                    View All Industries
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

        {/* FINAL CTA */}
        <section
          aria-labelledby="industry-final-cta-heading"
          className="border-t border-amber-500/20 bg-[#071A3D] py-16 text-white md:py-20"
        >
          <div className="mx-auto max-w-5xl space-y-6 px-4 text-center sm:px-6">
            <ShieldCheck
              className="mx-auto h-8 w-8 text-amber-400"
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Let's Build Together
            </span>

            <h2
              id="industry-final-cta-heading"
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Build the Right {industry.name} Technology Platform
            </h2>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Discuss your workflows, integrations, automation goals and
              digital transformation requirements with ADYANTA Technologies.
              Let's identify a practical approach aligned with your business
              objectives.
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
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/contact">Contact ADYANTA</Link>
              </Button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
                aria-label={`Chat with ADYANTA Technologies about ${industry.name} on WhatsApp`}
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                WhatsApp
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default IndustryDetailPage;