import React, { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Server,
  Lock,
  Layers,
  Building2,
  Phone,
  Mail,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import {
  CORE_SOLUTIONS,
  COMPANY_INFO,
} from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const solution = CORE_SOLUTIONS.find(
    (item) => item.slug === slug,
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  const solutionUrl = `${SITE_URL}/solutions/${solution.slug}`;

  const relatedSolutions = useMemo(() => {
    return CORE_SOLUTIONS.filter(
      (item) =>
        item.slug !== solution.slug &&
        item.category === solution.category,
    ).slice(0, 3);
  }, [solution.category, solution.slug]);

  const solutionSchema = useMemo(
    () => ({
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
        telephone: "+91 90047 63926",
        email: "adyantatechnologiespvtltd@gmail.com",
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

      audience: {
        "@type": "Audience",
        audienceType: solution.targetAudience,
      },

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${solution.title} Capabilities`,
        itemListElement: solution.modules.map(
          (module) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: module,
            },
          }),
        ),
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
    }),
    [solution, solutionUrl],
  );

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

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: solution.title,
        requirement:
          requirement ||
          `Solution consultation for ${solution.title}.`,
        source: "Solution Enquiry",
        pageUrl: `/solutions/${solution.slug}`,
        status: "New",
        priority: "High",
      });

      setTimeout(() => {
        setSubmitting(false);

        toast.success(
          `Consultation request for ${solution.title} submitted.`,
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
        "Unable to submit your request right now. Please try again.",
      );
    }
  };

  const companyPhone = COMPANY_INFO.phone || "+91 90047 63926";
  const companyEmail =
    COMPANY_INFO.email ||
    "adyantatechnologiespvtltd@gmail.com";

  const companyAddress =
    COMPANY_INFO.location ||
    "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={`${solution.title} | Enterprise Architecture Solution`}
        description={`${solution.overview} Explore business impact, functional modules, deployment models and security standards for ${solution.title} from ADYANTA Technologies.`}
        canonicalPath={`/solutions/${solution.slug}`}
        schemaData={solutionSchema}
      />

      <main>
        {/* HERO */}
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

        {/* MAIN CONTENT */}
        <section
          aria-labelledby="solution-overview-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* CONTENT */}
              <div className="space-y-10 lg:col-span-8">
                {/* INTRO */}
                <header className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <ShieldCheck
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Enterprise Solution
                    </span>

                    <span className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                      {solution.category}
                    </span>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                      Solution Architecture
                    </p>

                    <h1
                      id="solution-overview-heading"
                      className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                    >
                      {solution.title}
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {solution.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Globe2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />

                      <span>
                        <strong className="text-foreground">
                          Category:
                        </strong>{" "}
                        {solution.category}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <Building2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />

                      <span>
                        <strong className="text-foreground">
                          Target Audience:
                        </strong>{" "}
                        {solution.targetAudience}
                      </span>
                    </span>
                  </div>
                </header>

                {/* BUSINESS IMPACT */}
                <section
                  aria-labelledby="business-impact-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Business Outcomes
                    </p>

                    <h2
                      id="business-impact-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Measurable Business Impact
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Explore the operational outcomes and business
                      capabilities addressed through this solution
                      architecture.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {solution.businessImpact.map(
                      (impact, index) => (
                        <article
                          key={`${impact}-${index}`}
                          className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-xs font-medium leading-relaxed text-foreground">
                            {impact}
                          </span>
                        </article>
                      ),
                    )}
                  </div>
                </section>

                {/* FUNCTIONAL MODULES */}
                <section
                  aria-labelledby="functional-modules-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Functional Scope
                    </p>

                    <h2
                      id="functional-modules-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Delivered Functional Modules
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Core modules can be configured around the
                      organization's operational workflows and
                      project requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {solution.modules.map(
                      (module, index) => (
                        <div
                          key={`${module}-${index}`}
                          className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/30 p-3.5"
                        >
                          <Layers
                            className="h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-xs font-medium text-foreground">
                            {module}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </section>

                {/* DEPLOYMENT & SECURITY */}
                <section
                  aria-labelledby="deployment-security-heading"
                  className="space-y-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Technical Architecture
                    </p>

                    <h2
                      id="deployment-security-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Deployment & Security Framework
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Deployment */}
                    <article className="space-y-4 rounded-xl border border-border bg-card p-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <Server
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />

                        <h3>Deployment Models</h3>
                      </div>

                      <ul className="space-y-2 text-xs text-muted-foreground">
                        {solution.deploymentModels.map(
                          (deployment, index) => (
                            <li
                              key={`${deployment}-${index}`}
                              className="flex items-start gap-2"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                                aria-hidden="true"
                              />

                              <span>{deployment}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </article>

                    {/* Security */}
                    <article className="space-y-4 rounded-xl border border-border bg-card p-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <Lock
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />

                        <h3>Security Standards</h3>
                      </div>

                      <ul className="space-y-2 text-xs text-muted-foreground">
                        {solution.securityStandards.map(
                          (standard, index) => (
                            <li
                              key={`${standard}-${index}`}
                              className="flex items-start gap-2"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                                aria-hidden="true"
                              />

                              <span>{standard}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </article>
                  </div>
                </section>

                {/* TARGET AUDIENCE */}
                <section
                  aria-labelledby="target-audience-heading"
                  className="rounded-xl border border-border bg-muted/30 p-6"
                >
                  <div className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <div>
                      <h2
                        id="target-audience-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Designed For
                      </h2>

                      <p className="mt-2 text-xs leading-6 text-muted-foreground">
                        {solution.targetAudience}
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              {/* SIDEBAR */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  {/* INQUIRY FORM */}
                  <section
                    aria-labelledby="solution-inquiry-heading"
                    className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-md"
                  >
                    <div className="space-y-1 border-b border-border/60 pb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Solution Demonstration
                      </span>

                      <h2
                        id="solution-inquiry-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Request Solution Brief
                      </h2>

                      <p className="text-xs leading-5 text-muted-foreground">
                        Discuss {solution.title} with the ADYANTA
                        Technologies systems team and share your
                        organization-specific requirements.
                      </p>
                    </div>

                    <form
                      onSubmit={handleInquirySubmit}
                      className="space-y-3 text-xs"
                      noValidate
                    >
                      <div>
                        <label
                          htmlFor="solution-name"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Your Name *
                        </label>

                        <Input
                          id="solution-name"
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
                          htmlFor="solution-email"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Email *
                        </label>

                        <Input
                          id="solution-email"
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
                          htmlFor="solution-mobile"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Mobile Number *
                        </label>

                        <Input
                          id="solution-mobile"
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
                          htmlFor="solution-requirement"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Requirements
                        </label>

                        <Textarea
                          id="solution-requirement"
                          name="requirement"
                          rows={4}
                          placeholder="Specify your entity type, jurisdiction, users, modules or enterprise scope..."
                          value={form.requirement}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              requirement:
                                event.target.value,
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
                          : "Request Technical Demo"}
                      </Button>

                      <p className="text-[10px] leading-5 text-muted-foreground">
                        Final solution scope, implementation planning,
                        timelines and commercial terms depend on the
                        actual business and technical requirements.
                      </p>
                    </form>
                  </section>

                  {/* COMPANY CONTACT */}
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
                          {companyAddress}
                        </span>
                      </div>

                      <a
                        href={`tel:${companyPhone.replace(
                          /\s+/g,
                          "",
                        )}`}
                        className="flex items-center gap-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span>{companyPhone}</span>
                      </a>

                      <a
                        href={`mailto:${companyEmail}`}
                        className="flex items-start gap-3 break-all text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                      >
                        <Mail
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span>{companyEmail}</span>
                      </a>
                    </div>

                    <div className="mt-5 flex flex-col gap-2">
                      <Button
                        asChild
                        className="bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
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
                        className="border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                      >
                        <Link to="/contact">
                          Contact ADYANTA
                        </Link>
                      </Button>
                    </div>
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* RELATED SOLUTIONS */}
        {relatedSolutions.length > 0 && (
          <section
            aria-labelledby="related-solutions-heading"
            className="border-t border-border/60 bg-card py-14"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Related Solutions
                </p>

                <h2
                  id="related-solutions-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  More {solution.category} Solutions
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Explore related solution frameworks that may support
                  adjacent business, operational or technology
                  requirements.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedSolutions.map(
                  (relatedSolution) => (
                    <article
                      key={relatedSolution.id}
                      className="group flex flex-col justify-between rounded-xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded bg-muted px-2.5 py-1 text-[10px] font-medium text-foreground/80">
                            {relatedSolution.category}
                          </span>

                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />

                            Enterprise
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={`/solutions/${relatedSolution.slug}`}
                            className="focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                          >
                            {relatedSolution.title}
                          </Link>
                        </h3>

                        <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">
                          {relatedSolution.overview}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-border/60 pt-4">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          <Link
                            to={`/solutions/${relatedSolution.slug}`}
                          >
                            Explore Solution

                            <ArrowRight
                              className="ml-1 h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </div>
                    </article>
                  ),
                )}
              </div>
            </div>
          </section>
        )}

        {/* INTERNAL SEO NAVIGATION */}
        <section
          aria-labelledby="solution-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="solution-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore software development services, technology
                  competencies, industry solutions and verified project
                  experience from ADYANTA Technologies.
                </p>
              </div>

              <nav
                aria-label="Solution related navigation"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Button
                  asChild
                  variant="outline"
                  className="h-auto justify-between border-amber-500 px-4 py-3 text-left text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  <Link to="/solutions">
                    All Solutions

                    <ArrowRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-auto justify-between border-amber-500 px-4 py-3 text-left text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  <Link to="/services">
                    Software Services

                    <ArrowRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-auto justify-between border-amber-500 px-4 py-3 text-left text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  <Link to="/technology">
                    Technology Ecosystem

                    <ArrowRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-auto justify-between border-amber-500 px-4 py-3 text-left text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  <Link to="/industries">
                    Industries We Serve

                    <ArrowRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </nav>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-border/60 bg-card py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Architect Your Next Enterprise Solution
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Discuss your operational workflows, technology
              requirements, integrations and deployment environment with
              ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                <Link to="/get-a-quote">
                  Get a Quote

                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
              >
                <Link to="/contact">
                  Contact ADYANTA
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};