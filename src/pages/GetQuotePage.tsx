import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Send,
  Layers,
  Clock,
  DollarSign,
  UserCheck,
  MapPin,
  Mail,
  Phone,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";
const COMPANY_PHONE = "+91 90047 63926";
const COMPANY_EMAIL = "adyantatechnologiespvtltd@gmail.com";

interface QuoteData {
  category: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  mobile: string;
  company: string;
  location: string;
  scopeDetails: string;
}

export const GetQuotePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [quoteData, setQuoteData] = useState<QuoteData>({
    category: "E-Governance & Citizen Portal",
    timeline: "1 to 3 Months",
    budget: "Not sure / Need guidance",
    name: "",
    email: "",
    mobile: "",
    company: "",
    location: "",
    scopeDetails: "",
  });

  const categories = [
    {
      title: "E-Governance & Citizen Portal",
      desc: "Municipal permits, certificates, licenses, citizen services and public-sector workflows.",
      icon: Building2,
    },
    {
      title: "Custom Web Platform & Laravel",
      desc: "High-performance web applications, dashboards, APIs and custom Laravel platforms.",
      icon: Layers,
    },
    {
      title: "Mobile App (iOS & Android)",
      desc: "Cross-platform mobile applications with APIs, notifications and offline capabilities.",
      icon: Send,
    },
    {
      title: "Enterprise ERP, CRM & Workflow",
      desc: "Operational software covering ERP, CRM, inventory, HR, sales and business workflows.",
      icon: Building2,
    },
    {
      title: "AI Assistant & Automation",
      desc: "AI assistants, document processing, automation workflows and business intelligence.",
      icon: UserCheck,
    },
    {
      title: "Cybersecurity & Hardening",
      desc: "Application security reviews, hardening, secure architecture and vulnerability assessment.",
      icon: ShieldCheck,
    },
  ];

  const timelines = [
    "Urgent (< 1 Month)",
    "1 to 3 Months",
    "3 to 6 Months",
    "Long-Term Strategic Engagement",
  ];

  const budgetRanges = [
    {
      value: "₹10,000 - ₹30,000 (Starter Website / Landing Page)",
      description:
        "Single landing page, starter business website, basic enquiry form or a small, clearly defined enhancement.",
    },
    {
      value: "₹30,000 - ₹75,000 (Business Website / Basic E-Commerce)",
      description:
        "Small business website, CMS setup, catalogue website or a basic e-commerce starter with limited workflows.",
    },
    {
      value: "₹75,000 - ₹2,00,000 (Advanced Website / Small Portal)",
      description:
        "Custom website, client portal, focused dashboard, API integration or a small automation workflow.",
    },
    {
      value: "₹2,00,000 - ₹5,00,000 (Custom MVP / Focused Application)",
      description:
        "A defined web-app or mobile-app MVP with core features, limited user roles and a controlled first release.",
    },
    {
      value: "₹5,00,000 - ₹12,00,000 (Business Application / ERP-CRM Modules)",
      description:
        "A multi-role business application, selected ERP/CRM/HRMS modules, integrations, reports or mobile-app backend.",
    },
    {
      value: "₹12,00,000 - ₹25,00,000 (Multi-Module / Advanced Platform)",
      description:
        "Several connected modules, advanced workflows, data migration, role permissions, reporting and third-party integrations.",
    },
    {
      value: "₹25,00,000+ (Municipal / Large-Scale Enterprise Programme)",
      description:
        "Complex municipal, multi-department or enterprise transformation delivered through phased scope and milestones.",
    },
    {
      value: "Not sure / Need guidance",
      description:
        "Share your requirements first. ADYANTA can help identify a practical scope and indicative budget after an initial discussion.",
    },
  ];

  const currentStepTitle = useMemo(() => {
    switch (step) {
      case 1:
        return "Service Category";
      case 2:
        return "Project Timeline";
      case 3:
        return "Budget Range";
      case 4:
        return "Contact Information";
      default:
        return "Project Scoping";
    }
  }, [step]);

  const updateQuoteData = <K extends keyof QuoteData>(
    key: K,
    value: QuoteData[K],
  ) => {
    setQuoteData((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = quoteData.name.trim();
    const trimmedEmail = quoteData.email.trim();
    const trimmedMobile = quoteData.mobile.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMobile) {
      toast.error("Please enter your name, email, and mobile number.");
      return;
    }

    if (trimmedName.length < 2) {
      toast.error("Please enter a valid full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (trimmedMobile.replace(/\D/g, "").length < 7) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    setSubmitting(true);

    storageService.createLead({
      name: trimmedName,
      email: trimmedEmail,
      mobile: trimmedMobile,
      company: quoteData.company.trim(),
      service: quoteData.category,
      budget: quoteData.budget,
      timeline: quoteData.timeline,
      requirement:
        `[Quote Request] Category: ${quoteData.category} | ` +
        `Timeline: ${quoteData.timeline} | ` +
        `Budget: ${quoteData.budget} | ` +
        `Location: ${quoteData.location.trim()} | ` +
        `Details: ${quoteData.scopeDetails.trim()}`,
      source: "Quote Form",
      pageUrl: "/get-a-quote",
      status: "New",
      priority: "High",
    });

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);

      toast.success(
        "Your project scoping request has been successfully recorded.",
      );
    }, 450);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);

    setQuoteData({
      category: "E-Governance & Citizen Portal",
      timeline: "1 to 3 Months",
      budget: "Not sure / Need guidance",
      name: "",
      email: "",
      mobile: "",
      company: "",
      location: "",
      scopeDetails: "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const quoteSchema = {
    "@type": "ContactPage",
    "@id": `${SITE_URL}/get-a-quote#contact-page`,
    url: `${SITE_URL}/get-a-quote`,
    name: "Get a Project Quote | ADYANTA Technologies Pvt. Ltd.",
    description:
      "Request a software project proposal from ADYANTA Technologies for custom software, e-governance, enterprise applications, AI automation, mobile apps, cybersecurity and digital transformation.",
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      url: SITE_URL,
      telephone: COMPANY_PHONE,
      email: COMPANY_EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mansarover Complex, Kamothe, Sector-34",
        addressLocality: "Navi Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title="Get a Project Quote"
        description="Request a project estimate from ADYANTA Technologies for affordable business websites, custom web applications, Laravel and React development, mobile apps, ERP, CRM, AI automation, API integrations and enterprise solutions."
        canonicalPath="/get-a-quote"
        type="website"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...quoteSchema,
          }).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        {/* HERO */}
        <BreadcrumbHero
          title="Request a Software Project Proposal"
          subtitle="Tell ADYANTA Technologies about your software requirement, preferred timeline and estimated investment range. Our structured project scoping process helps organize your requirements before detailed technical discussions."
          badge="Project Scoping & Consultation"
          breadcrumbs={[{ label: "Get a Quote" }]}
          bgImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1920&auto=format&fit=crop"
        />

        {/* MAIN QUOTE SECTION */}
        <section
          aria-labelledby="quote-form-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            {submitted ? (
              /* SUCCESS STATE */
              <section
                aria-labelledby="quote-success-heading"
                className="space-y-6 rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12"
              >
                <div
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Request Submitted
                  </span>

                  <h2
                    id="quote-success-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Project Scoping Request Confirmed
                  </h2>

                  <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted-foreground">
                    Thank you,{" "}
                    <strong className="text-foreground">
                      {quoteData.name}
                    </strong>
                    . Your project requirements have been recorded for
                    follow-up by the ADYANTA Technologies team.
                  </p>
                </div>

                <div className="mx-auto max-w-md space-y-2 rounded-lg bg-muted/40 p-4 text-left text-xs text-muted-foreground">
                  <div>
                    <strong className="text-foreground">Service:</strong>{" "}
                    {quoteData.category}
                  </div>

                  <div>
                    <strong className="text-foreground">Timeline:</strong>{" "}
                    {quoteData.timeline}
                  </div>

                  <div>
                    <strong className="text-foreground">
                      Estimated Range:
                    </strong>{" "}
                    {quoteData.budget}
                  </div>

                  {quoteData.company && (
                    <div>
                      <strong className="text-foreground">
                        Organization:
                      </strong>{" "}
                      {quoteData.company}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <Button
                    type="button"
                    onClick={resetForm}
                    variant="outline"
                  >
                    Submit Another Project
                  </Button>

                  <Button
                    asChild
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link to="/portfolio">
                      Explore Our Portfolio
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </section>
            ) : (
              <div className="space-y-8">
                {/* INTRO */}
                <div className="mx-auto max-w-3xl space-y-3 text-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    ADYANTA Technologies Project Consultation
                  </span>

                  <h2
                    id="quote-form-heading"
                    className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                  >
                    Tell Us What You Want to Build
                  </h2>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Use the 4-step project scoping wizard to share the primary
                    service, expected delivery timeline, budget range and
                    contact information for your software initiative.
                  </p>
                </div>

                {/* TRUST INFO */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <ShieldCheck className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Structured Requirement Capture
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        Organize your technical and business requirements
                        before the detailed discussion.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Clock className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Timeline Planning
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        Share your preferred deployment window so project
                        planning can account for delivery constraints.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <DollarSign className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Budget Alignment
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        Select an indicative investment range to help frame
                        the appropriate project scope.
                      </p>
                    </div>
                  </div>
                </div>

                {/* WIZARD CARD */}
                <div className="space-y-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
                  {/* STEP INDICATOR */}
                  <div
                    className="grid grid-cols-4 gap-2 border-b border-border/60 pb-6"
                    aria-label="Project quote progress"
                  >
                    {[
                      { n: 1, label: "Service Category" },
                      { n: 2, label: "Timeline" },
                      { n: 3, label: "Budget" },
                      { n: 4, label: "Contact" },
                    ].map((item) => (
                      <div
                        key={item.n}
                        className="flex flex-col items-center space-y-1 text-center"
                        aria-current={step === item.n ? "step" : undefined}
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                            step === item.n
                              ? "bg-primary text-primary-foreground"
                              : step > item.n
                                ? "bg-accent text-accent-foreground"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {step > item.n ? (
                            <CheckCircle2
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          ) : (
                            item.n
                          )}
                        </div>

                        <span
                          className={`hidden text-[11px] font-medium sm:inline ${
                            step === item.n
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CURRENT STEP */}
                  <div
                    className="text-center"
                    aria-live="polite"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      Step {step} of 4
                    </span>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {currentStepTitle}
                    </p>
                  </div>

                  {/* STEP 1 */}
                  {step === 1 && (
                    <section
                      aria-labelledby="step-one-heading"
                      className="space-y-6"
                    >
                      <div>
                        <h3
                          id="step-one-heading"
                          className="font-display text-xl font-bold text-foreground"
                        >
                          Step 1: Select Primary Service or Domain
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Choose the closest technical or business category
                          for your project.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {categories.map((category) => {
                          const Icon = category.icon;
                          const isSelected =
                            quoteData.category === category.title;

                          return (
                            <button
                              key={category.title}
                              type="button"
                              onClick={() =>
                                updateQuoteData(
                                  "category",
                                  category.title,
                                )
                              }
                              className={`rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                                isSelected
                                  ? "border-accent bg-accent/5 ring-1 ring-accent"
                                  : "border-border bg-card hover:border-amber-500/40 hover:bg-muted/30"
                              }`}
                              aria-pressed={isSelected}
                            >
                              <div className="mb-3 flex items-center justify-between">
                                <div
                                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                                    isSelected
                                      ? "bg-amber-500 text-[#071A3D]"
                                      : "bg-amber-500/10 text-amber-500"
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Icon className="h-4 w-4" />
                                </div>

                                {isSelected && (
                                  <CheckCircle2
                                    className="h-4 w-4 text-emerald-500"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>

                              <h4 className="text-sm font-bold text-foreground">
                                {category.title}
                              </h4>

                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {category.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-end border-t border-border/60 pt-4">
                        <Button
                          type="button"
                          onClick={handleNext}
                          className="bg-primary text-primary-foreground"
                        >
                          Next: Delivery Timeline
                          <ArrowRight
                            className="ml-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </section>
                  )}

                  {/* STEP 2 */}
                  {step === 2 && (
                    <section
                      aria-labelledby="step-two-heading"
                      className="space-y-6"
                    >
                      <div>
                        <h3
                          id="step-two-heading"
                          className="font-display text-xl font-bold text-foreground"
                        >
                          Step 2: Projected Deployment Timeline
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Select the timeframe that best reflects your target
                          production launch.
                        </p>
                      </div>

                      <div
                        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                        role="radiogroup"
                        aria-label="Project deployment timeline"
                      >
                        {timelines.map((timeline) => {
                          const isSelected =
                            quoteData.timeline === timeline;

                          return (
                            <button
                              key={timeline}
                              type="button"
                              onClick={() =>
                                updateQuoteData("timeline", timeline)
                              }
                              className={`rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                                isSelected
                                  ? "border-accent bg-accent/5 ring-1 ring-accent"
                                  : "border-border bg-card hover:border-amber-500/40 hover:bg-muted/30"
                              }`}
                              aria-pressed={isSelected}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <h4 className="text-sm font-bold text-foreground">
                                  {timeline}
                                </h4>

                                {isSelected && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-500"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-between border-t border-border/60 pt-4">
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                        >
                          <ArrowLeft
                            className="mr-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                          Back
                        </Button>

                        <Button
                          type="button"
                          onClick={handleNext}
                          className="bg-primary text-primary-foreground"
                        >
                          Next: Budget Range
                          <ArrowRight
                            className="ml-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </section>
                  )}

                  {/* STEP 3 */}
                  {step === 3 && (
                    <section
                      aria-labelledby="step-three-heading"
                      className="space-y-6"
                    >
                      <div>
                        <h3
                          id="step-three-heading"
                          className="font-display text-xl font-bold text-foreground"
                        >
                          Step 3: Estimated Investment Range
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Choose a practical starting range. Options cover
                          small-business websites through phased enterprise
                          and municipal programmes.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {budgetRanges.map((budget, index) => {
                          const isSelected = quoteData.budget === budget.value;

                          return (
                            <button
                              key={budget.value}
                              type="button"
                              onClick={() =>
                                updateQuoteData("budget", budget.value)
                              }
                              className={`group relative rounded-xl border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                                isSelected
                                  ? "border-amber-500 bg-amber-500/5 ring-1 ring-amber-500 shadow-sm"
                                  : "border-border bg-card hover:border-amber-500/40 hover:bg-muted/30"
                              }`}
                              aria-pressed={isSelected}
                            >
                              <div className="mb-2 flex items-start justify-between gap-3">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                  {index === 7 ? "Flexible option" : `Budget option ${String(index + 1).padStart(2, "0")}`}
                                </span>

                                {isSelected && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-500"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>

                              <h4 className="text-sm font-bold leading-6 text-foreground">
                                {budget.value}
                              </h4>

                              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                                {budget.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                        <div className="flex items-center gap-2">
                          <DollarSign
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          <h4 className="text-sm font-bold text-foreground">
                            Startup-Friendly Budget Guidance
                          </h4>
                        </div>

                        <p className="text-xs leading-relaxed text-muted-foreground">
                          These are indicative India-focused planning ranges
                          for freelancers, startups and growing businesses.
                          They are starting points for a defined project phase,
                          not guaranteed prices or final quotations. A focused
                          MVP can be delivered in phases; a complete ERP,
                          municipal platform or enterprise transformation may
                          require a substantially larger budget.
                        </p>

                        <p className="text-xs leading-relaxed text-muted-foreground">
                          <strong className="text-foreground">
                            Please note:
                          </strong>{" "}
                          Final pricing depends on features, user roles,
                          integrations, UI/UX, architecture, security, testing,
                          deployment and delivery timelines. Hosting, cloud
                          infrastructure, paid APIs, third-party licences,
                          taxes and ongoing maintenance are separate unless
                          specifically included in the proposal.
                        </p>
                      </div>

                      <div className="flex justify-between border-t border-border/60 pt-4">
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                        >
                          <ArrowLeft
                            className="mr-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                          Back
                        </Button>

                        <Button
                          type="button"
                          onClick={handleNext}
                          className="bg-primary text-primary-foreground"
                        >
                          Next: Contact Information
                          <ArrowRight
                            className="ml-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </section>
                  )}

                  {/* STEP 4 */}
                  {step === 4 && (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      aria-labelledby="step-four-heading"
                    >
                      <div>
                        <h3
                          id="step-four-heading"
                          className="font-display text-xl font-bold text-foreground"
                        >
                          Step 4: Contact &amp; Project Specifics
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Share your contact details and a brief description
                          of the project requirement.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="quote-name"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Your Full Name *
                          </label>

                          <Input
                            id="quote-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="e.g. Vikram Joshi"
                            value={quoteData.name}
                            onChange={(e) =>
                              updateQuoteData("name", e.target.value)
                            }
                            minLength={2}
                            maxLength={100}
                            required
                            aria-required="true"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="quote-email"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Corporate / Business Email *
                          </label>

                          <Input
                            id="quote-email"
                            name="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder="name@organization.com"
                            value={quoteData.email}
                            onChange={(e) =>
                              updateQuoteData("email", e.target.value)
                            }
                            maxLength={150}
                            required
                            aria-required="true"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="quote-mobile"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Mobile / WhatsApp *
                          </label>

                          <Input
                            id="quote-mobile"
                            name="mobile"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+91 90000 00000"
                            value={quoteData.mobile}
                            onChange={(e) =>
                              updateQuoteData("mobile", e.target.value)
                            }
                            minLength={7}
                            maxLength={20}
                            required
                            aria-required="true"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="quote-company"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Organization / Department
                          </label>

                          <Input
                            id="quote-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            placeholder="e.g. Municipal Council / Private Ltd."
                            value={quoteData.company}
                            onChange={(e) =>
                              updateQuoteData("company", e.target.value)
                            }
                            maxLength={150}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="quote-location"
                          className="block text-xs font-semibold text-foreground"
                        >
                          City / Region
                        </label>

                        <Input
                          id="quote-location"
                          name="location"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="e.g. Navi Mumbai / Pune / Dubai / International"
                          value={quoteData.location}
                          onChange={(e) =>
                            updateQuoteData("location", e.target.value)
                          }
                          maxLength={120}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="quote-scope"
                          className="block text-xs font-semibold text-foreground"
                        >
                          Scope Specifications / RFP Notes
                        </label>

                        <Textarea
                          id="quote-scope"
                          name="scopeDetails"
                          rows={5}
                          maxLength={3000}
                          placeholder="Include key modules, integrations, user counts, existing systems, compliance requirements or expected timelines..."
                          value={quoteData.scopeDetails}
                          onChange={(e) =>
                            updateQuoteData(
                              "scopeDetails",
                              e.target.value,
                            )
                          }
                        />

                        <p className="text-[11px] text-muted-foreground">
                          {quoteData.scopeDetails.length}/3000 characters
                        </p>
                      </div>

                      {/* REQUEST SUMMARY */}
                      <div className="rounded-xl border border-border bg-muted/30 p-4">
                        <div className="mb-3 flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-amber-500"
                            aria-hidden="true"
                          />

                          <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                            Project Summary
                          </h4>
                        </div>

                        <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
                          <div>
                            <span className="block text-muted-foreground">
                              Service
                            </span>
                            <strong className="text-foreground">
                              {quoteData.category}
                            </strong>
                          </div>

                          <div>
                            <span className="block text-muted-foreground">
                              Timeline
                            </span>
                            <strong className="text-foreground">
                              {quoteData.timeline}
                            </strong>
                          </div>

                          <div>
                            <span className="block text-muted-foreground">
                              Budget
                            </span>
                            <strong className="text-foreground">
                              {quoteData.budget}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col-reverse justify-between gap-3 border-t border-border/60 pt-4 sm:flex-row">
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                        >
                          <ArrowLeft
                            className="mr-1.5 h-4 w-4"
                            aria-hidden="true"
                          />
                          Back
                        </Button>

                        <Button
                          type="submit"
                          disabled={submitting}
                          className="bg-primary px-8 font-semibold text-primary-foreground"
                        >
                          {submitting ? (
                            <>
                              <Send
                                className="mr-2 h-4 w-4 animate-pulse"
                                aria-hidden="true"
                              />
                              Submitting Request...
                            </>
                          ) : (
                            <>
                              Transmit Project Request
                              <ArrowRight
                                className="ml-2 h-4 w-4"
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  )}
                </div>

                {/* COMPANY CONTACT */}
                <div className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Corporate Headquarters
                      </h3>

                      <address className="mt-1 text-[11px] not-italic leading-relaxed text-muted-foreground">
                        {COMPANY_ADDRESS}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Engineering Desk
                      </h3>

                      <a
                        href="tel:+919004763926"
                        className="mt-1 block text-[11px] text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        Official Email
                      </h3>

                      <a
                        href={`mailto:${COMPANY_EMAIL}`}
                        className="mt-1 block break-all text-[11px] text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {COMPANY_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>

                {/* RELATED SEO LINKS */}
                <nav
                  aria-label="Related ADYANTA Technologies pages"
                  className="border-t border-border pt-6"
                >
                  <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs">
                    <Link
                      to="/services"
                      className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      Software Development Services
                    </Link>

                    <Link
                      to="/portfolio"
                      className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      Portfolio
                    </Link>

                    <Link
                      to="/technology"
                      className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      Technology
                    </Link>

                    <Link
                      to="/industries"
                      className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      Industries
                    </Link>

                    <Link
                      to="/contact"
                      className="text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      Contact
                    </Link>
                  </div>
                </nav>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default GetQuotePage;