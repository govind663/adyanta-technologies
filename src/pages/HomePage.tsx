import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Phone,
  MessageSquare,
  Building2,
  Cpu,
  Layers,
  Sparkles,
  Server,
  Lock,
  Globe,
  Smartphone,
  Workflow,
  Code2,
  Award,
  Clock,
  Compass,
  FileCheck,
  Check,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SeoHead } from "@/components/common/SeoHead";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  COMPANY_INFO,
  VERIFIED_PORTFOLIO,
  CORE_SERVICES,
  CORE_INDUSTRIES,
  CORE_SOLUTIONS,
  INSIGHTS_ARTICLES,
  FAQ_ITEMS,
} from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";
const COMPANY_PHONE = "+91 90047 63926";

export const HomePage: React.FC = () => {
  const [quickForm, setQuickForm] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "Custom Software Development",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const homeSchema = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#featured-content`,
    name: "ADYANTA Technologies Featured Services, Solutions and Portfolio",
    description:
      "Featured software engineering services, enterprise solutions, industry capabilities and verified production portfolio from ADYANTA Technologies Pvt. Ltd.",
    numberOfItems:
      CORE_SERVICES.slice(0, 8).length +
      CORE_SOLUTIONS.length +
      CORE_INDUSTRIES.slice(0, 6).length +
      VERIFIED_PORTFOLIO.length,
    itemListElement: [
      ...CORE_SERVICES.slice(0, 8).map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: `${SITE_URL}/services/${service.slug}`,
      })),
      ...CORE_SOLUTIONS.map((solution, index) => ({
        "@type": "ListItem",
        position: CORE_SERVICES.slice(0, 8).length + index + 1,
        name: solution.title,
        url: `${SITE_URL}/solutions/${solution.slug}`,
      })),
      ...CORE_INDUSTRIES.slice(0, 6).map((industry, index) => ({
        "@type": "ListItem",
        position:
          CORE_SERVICES.slice(0, 8).length +
          CORE_SOLUTIONS.length +
          index +
          1,
        name: industry.name,
        url: `${SITE_URL}/industries/${industry.slug}`,
      })),
      ...VERIFIED_PORTFOLIO.map((item, index) => ({
        "@type": "ListItem",
        position:
          CORE_SERVICES.slice(0, 8).length +
          CORE_SOLUTIONS.length +
          CORE_INDUSTRIES.slice(0, 6).length +
          index +
          1,
        name: item.name,
        url: `${SITE_URL}/portfolio/${item.slug}`,
      })),
    ],
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!quickForm.name || !quickForm.email || !quickForm.mobile) {
      toast.error("Please enter your full name, email, and mobile number.");
      return;
    }

    setSubmitting(true);

    storageService.createLead({
      name: quickForm.name,
      email: quickForm.email,
      mobile: quickForm.mobile,
      service: quickForm.service,
      requirement:
        quickForm.requirement || "Homepage consultation inquiry.",
      source: "Contact Form",
      pageUrl: "/",
      status: "New",
      priority: "High",
    });

    setTimeout(() => {
      setSubmitting(false);

      toast.success(
        "Your consultation request has been routed to our Kamothe, Navi Mumbai engineering team.",
      );

      setQuickForm({
        name: "",
        email: "",
        mobile: "",
        service: "Custom Software Development",
        requirement: "",
      });
    }, 400);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="ADYANTA Technologies | Enterprise Software, E-Governance, AI & Digital Transformation"
        description="ADYANTA Technologies Pvt. Ltd. in Kamothe, Navi Mumbai delivers custom software development, Laravel and React applications, ERP, CRM, HRMS, AI automation, e-governance platforms, mobile apps, cloud, cybersecurity, APIs and digital transformation solutions."
        canonicalPath="/"
        schemaData={homeSchema}
      />

      <main>
        {/* 1. HERO */}
        <section
          aria-labelledby="home-hero-heading"
          className="relative"
        >
          <h1
            id="home-hero-heading"
            className="sr-only"
          >
            ADYANTA Technologies – Enterprise Software Development, E-Governance, AI and Digital Transformation
          </h1>
          <HeroSlider />
        </section>

        {/* 2. CAPABILITY METRIC STRIP */}
        <section
          aria-labelledby="capability-heading"
          className="border-b border-amber-500/20 bg-[#0B2A5B] py-6 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="capability-heading" className="sr-only">
              ADYANTA Technologies capability highlights
            </h2>

            <div className="grid grid-cols-2 items-center gap-6 md:grid-cols-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    12 Verified
                  </div>
                  <div className="text-xs text-slate-300">
                    Live Production Portals
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                  aria-hidden="true"
                >
                  <Building2 className="h-5 w-5" />
                </div>

                <div>
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    PMC &amp; UMC
                  </div>
                  <div className="text-xs text-slate-300">
                    Municipal Deployments
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                  aria-hidden="true"
                >
                  <Lock className="h-5 w-5" />
                </div>

                <div>
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    100% Sovereign
                  </div>
                  <div className="text-xs text-slate-300">
                    Data Integrity &amp; Security
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                  aria-hidden="true"
                >
                  <MapPin className="h-5 w-5" />
                </div>

                <div>
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    Navi Mumbai
                  </div>
                  <div className="text-xs text-slate-300">
                    Kamothe, Sector-34 HQ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT SUMMARY */}
        <section
          aria-labelledby="about-summary-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Compass
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Our Heritage &amp; Purpose</span>
                </div>

                <h2
                  id="about-summary-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl"
                >
                  Architecting Resilient Technology{" "}
                  <span className="text-gradient-saffron italic">
                    FROM ORIGIN TO INFINITY
                  </span>
                </h2>

                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  ADYANTA Technologies Pvt. Ltd. was founded with a singular
                  conviction: critical enterprise and municipal operations
                  demand software that never falters. Headquartered in
                  Kamothe, Navi Mumbai, our engineering division crafts
                  deterministic web applications, high-concurrency Laravel
                  platforms, and AI-driven automation systems.
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  From automating fire brigade safety approvals for the Panvel
                  Municipal Corporation (PMC) to providing accessible digital
                  welfare for disabled citizens in Ulhasnagar (UMC) and
                  technical catalogs for global engineering exporters, our
                  platforms operate at the intersection of architectural
                  engineering and public accountability.
                </p>

                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div className="space-y-1 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CheckCircle2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>Source Code Ownership</span>
                    </div>

                    <p className="pl-6 text-xs text-muted-foreground">
                      Clients retain source code, database schemas, and
                      agreed architectural deliverables.
                    </p>
                  </div>

                  <div className="space-y-1 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CheckCircle2
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>Verified Real-World Deployments</span>
                    </div>

                    <p className="pl-6 text-xs text-muted-foreground">
                      Listed projects represent published civic or commercial
                      deployments referenced in the portfolio.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    asChild
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link
                      to="/about"
                      aria-label="Learn more about ADYANTA leadership, company values and history"
                    >
                      Discover Our Leadership &amp; Values
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button asChild variant="outline">
                    <Link
                      to="/technology"
                      aria-label="Explore ADYANTA technology and engineering capabilities"
                    >
                      Explore Technology Hub
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative space-y-6 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#071A3D] p-8 text-white shadow-xl">
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                      Official Corporate Profile
                    </span>

                    <h3 className="font-display text-2xl font-bold text-white">
                      {COMPANY_NAME}
                    </h3>

                    <p className="text-xs text-slate-300">
                      Registration &amp; Corporate Engineering Center
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-slate-700/80 pt-2 text-xs">
                    <div className="flex justify-between border-b border-slate-800 py-1">
                      <span className="text-slate-400">
                        Headquarters
                      </span>
                      <address className="max-w-[220px] text-right font-medium not-italic text-white">
                        {COMPANY_ADDRESS}
                      </address>
                    </div>

                    <div className="flex justify-between border-b border-slate-800 py-1">
                      <span className="text-slate-400">
                        Operating Hours
                      </span>
                      <span className="font-medium text-white">
                        Mon–Sat, 09:00 AM–07:00 PM IST
                      </span>
                    </div>

                    <div className="flex justify-between border-b border-slate-800 py-1">
                      <span className="text-slate-400">
                        Engineering Desk
                      </span>

                      <a
                        href="tel:+919004763926"
                        className="font-medium text-amber-400 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0B2A5B]"
                        aria-label={`Call ADYANTA Technologies at ${COMPANY_PHONE}`}
                      >
                        {COMPANY_PHONE}
                      </a>
                    </div>

                    <div className="flex justify-between border-b border-slate-800 py-1">
                      <span className="text-slate-400">
                        Official Email
                      </span>

                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="max-w-[220px] truncate font-medium text-amber-400 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0B2A5B]"
                        aria-label={`Email ${COMPANY_NAME}`}
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>

                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">
                        Direct WhatsApp
                      </span>

                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-semibold text-emerald-400 hover:underline focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#0B2A5B]"
                        aria-label="Open ADYANTA Technologies WhatsApp chat"
                      >
                        <span>Open WhatsApp</span>
                        <ExternalLink
                          className="h-3 w-3"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                      <strong className="mb-1 block text-amber-400">
                        Corporate Commitment:
                      </strong>
                      We publish project and company information based on
                      the data maintained in our corporate content system.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CORE SERVICES */}
        <section
          aria-labelledby="services-heading"
          className="border-b border-border/40 bg-muted/30 py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Code2
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Comprehensive Technical Capabilities</span>
                </div>

                <h2
                  id="services-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Core Software Engineering Services
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  From sovereign civic platforms and Laravel backends to AI
                  conversational agents, ERP systems, mobile applications and
                  digital transformation programs, our engineering disciplines
                  cover the full software lifecycle.
                </p>
              </div>

              <Button
                asChild
                className="shrink-0 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
              >
                <Link
                  to="/services"
                  aria-label="Explore all ADYANTA software engineering services"
                >
                  Explore All 22 Services
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {CORE_SERVICES.slice(0, 8).map((srv) => (
                <article
                  key={srv.id}
                  className="hover-lift flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="space-y-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Cpu className="h-6 w-6" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {srv.category}
                      </span>

                      <h3 className="font-display text-lg font-bold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400">
                        <Link
                          to={`/services/${srv.slug}`}
                          aria-label={`Learn about ${srv.title}`}
                        >
                          {srv.title}
                        </Link>
                      </h3>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {srv.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-border/60 pt-6">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <Link
                        to={`/services/${srv.slug}`}
                        className="flex items-center gap-1 text-foreground hover:text-amber-500"
                        aria-label={`Learn more about ${srv.title}`}
                      >
                        <span>Learn More</span>
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to={`/get-a-quote?service=${encodeURIComponent(
                          srv.title,
                        )}`}
                        className="text-amber-600 hover:underline dark:text-amber-400"
                        aria-label={`Request a quote for ${srv.title}`}
                      >
                        Get Quote
                      </Link>
                    </div>

                    <a
                      href={`https://wa.me/919004763926?text=${encodeURIComponent(
                        `Hello ADYANTA, I would like to inquire about ${srv.title}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                      aria-label={`Ask about ${srv.title} on WhatsApp`}
                    >
                      <MessageSquare
                        className="h-3 w-3"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. AI & DIGITAL TRANSFORMATION */}
        <section
          aria-labelledby="ai-heading"
          className="relative overflow-hidden border-b border-amber-500/20 bg-[#071A3D] py-20 text-white md:py-28"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] opacity-10 [background-size:24px_24px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Sparkles
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Enterprise AI &amp; Automation</span>
                </div>

                <h2
                  id="ai-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
                >
                  AI That Works With Your Business—Not Against It
                </h2>

                <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                  ADYANTA engineers practical AI systems connected to approved
                  business data, internal workflows, enterprise applications,
                  and operational processes.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                      aria-hidden="true"
                    >
                      <Check className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Grounded Retrieval-Augmented Generation (RAG)
                      </h3>
                      <p className="text-xs text-slate-300">
                        Retrieval-based assistants designed around approved
                        company knowledge, policies, documents, and product
                        information.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                      aria-hidden="true"
                    >
                      <Check className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Automated Document Parsing &amp; OCR
                      </h3>
                      <p className="text-xs text-slate-300">
                        Automated extraction workflows for documents,
                        certificates, forms, invoices, and structured business
                        records.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400"
                      aria-hidden="true"
                    >
                      <Check className="h-4 w-4" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        WhatsApp Sales &amp; Support Integrations
                      </h3>
                      <p className="text-xs text-slate-300">
                        Connect website inquiries with human-assisted
                        conversations and business follow-up workflows.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link
                      to="/ai"
                      aria-label="Explore ADYANTA artificial intelligence and automation capabilities"
                    >
                      Explore AI Capabilities
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="ghost"
                    size="lg"
                    className="border border-white/60 text-white hover:bg-white/10"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label="Schedule an AI feasibility consultation with ADYANTA"
                    >
                      Schedule AI Feasibility Audit
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
                      ADYANTA AI Assistant Architecture
                    </span>

                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                      Interactive
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-lg border border-white/10 bg-black/40 p-3 text-xs text-slate-300">
                      <strong className="mb-1 block text-amber-400">
                        Step 1: Visitor Inquiry
                      </strong>
                      "What municipal e-governance systems have you built in
                      Maharashtra?"
                    </div>

                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-slate-200">
                      <strong className="mb-1 block text-amber-300">
                        Step 2: Grounded Retrieval
                      </strong>
                      Searches approved business and project information
                      available to the assistant.
                    </div>

                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                      <strong className="mb-1 block text-emerald-400">
                        Step 3: Response + Lead Handoff
                      </strong>
                      Presents relevant information and can direct visitors
                      toward a consultation or WhatsApp conversation.
                    </div>
                  </div>

                  <div className="pt-2 text-center">
                    <p className="text-xs text-slate-400">
                      Use the floating assistant on the website to test the
                      interactive experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. SOLUTIONS */}
        <section
          aria-labelledby="solutions-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Layers
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Modular Frameworks</span>
              </div>

              <h2
                id="solutions-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Pre-Engineered Enterprise Solutions
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Reusable architectural patterns can help shorten implementation
                cycles while keeping business workflows and customization
                requirements central to the project.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {CORE_SOLUTIONS.map((sol) => (
                <article
                  key={sol.id}
                  className="flex flex-col justify-between space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm"
                >
                  <div className="space-y-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 font-bold text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    >
                      <Building2 className="h-6 w-6" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {sol.category}
                      </span>

                      <h3 className="font-display text-xl font-bold text-foreground">
                        <Link
                          to={`/solutions/${sol.slug}`}
                          className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                          aria-label={`Explore ${sol.title}`}
                        >
                          {sol.title}
                        </Link>
                      </h3>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {sol.overview}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-border/50 pt-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        Business Outcomes:
                      </span>

                      <ul className="space-y-1.5">
                        {sol.businessImpact
                          .slice(0, 3)
                          .map((impact, idx) => (
                            <li
                              key={`${sol.id}-impact-${idx}`}
                              className="flex items-start gap-2 text-xs text-muted-foreground"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />
                              <span>{impact}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-4">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full justify-between"
                    >
                      <Link
                        to={`/solutions/${sol.slug}`}
                        aria-label={`View specifications for ${sol.title}`}
                      >
                        <span>Explore Solution Specs</span>
                        <ArrowRight
                          className="h-4 w-4"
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

        {/* 7. INDUSTRIES */}
        <section
          aria-labelledby="industries-heading"
          className="border-b border-border/40 bg-muted/20 py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Building2
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Sector Specialization</span>
                </div>

                <h2
                  id="industries-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Domain-Tuned Industry Verticals
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  ADYANTA develops purpose-built software for sectors with
                  specialized workflows, operational processes, compliance
                  requirements, and business rules.
                </p>
              </div>

              <Button asChild variant="outline" className="shrink-0">
                <Link
                  to="/industries"
                  aria-label="View all ADYANTA industry software solutions"
                >
                  View All 21 Industry Verticals
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CORE_INDUSTRIES.slice(0, 6).map((ind) => (
                <article
                  key={ind.id}
                  className="hover-lift group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-semibold text-foreground/80">
                        {ind.category}
                      </span>

                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                        {ind.verifiedCaseStudies
                          ? `${ind.verifiedCaseStudies.length} Case Studies`
                          : "Specialized"}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/industries/${ind.slug}`}
                          aria-label={`Explore software solutions for ${ind.name}`}
                        >
                          {ind.name}
                        </Link>
                      </h3>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {ind.overview}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-border/50 pt-2">
                      <div className="text-[11px] font-semibold text-foreground">
                        Operational Focus:
                      </div>

                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {ind.challenges[0]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-border/60 pt-5">
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      <Link
                        to={`/industries/${ind.slug}`}
                        aria-label={`Explore ${ind.name} industry software architecture`}
                      >
                        <span>Explore Sector Blueprints</span>
                        <ArrowRight
                          className="h-3.5 w-3.5"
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

        {/* 8. PORTFOLIO */}
        <section
          aria-labelledby="portfolio-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <ShieldCheck
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Verified Portfolio</span>
                </div>

                <h2
                  id="portfolio-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Verified Production Portfolio
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Explore published municipal, public-sector and commercial
                  systems represented in the ADYANTA portfolio, including
                  technology details, project context and live domain links
                  where available.
                </p>
              </div>

              <Button
                asChild
                className="shrink-0 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
              >
                <Link
                  to="/portfolio"
                  aria-label="Explore the complete ADYANTA Technologies portfolio"
                >
                  Explore All 12 Case Studies
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_PORTFOLIO.map((item) => (
                <article
                  key={item.id}
                  className="hover-lift group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground/80">
                        {item.category}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Live Production
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/portfolio/${item.slug}`}
                          aria-label={`View ${item.name} portfolio case study`}
                        >
                          {item.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-muted-foreground">
                        <strong className="text-foreground">
                          Client:
                        </strong>{" "}
                        {item.client}
                      </p>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {item.shortSummary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={`${item.id}-tech-${idx}`}
                          className="rounded bg-muted/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-5 text-xs">
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-semibold text-amber-600 hover:underline dark:text-amber-400"
                        aria-label={`Visit live ${item.name} domain`}
                      >
                        <span>Visit Live Domain</span>
                        <ExternalLink
                          className="h-3 w-3"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="text-[11px] text-muted-foreground">
                        Municipal Gov Portal
                      </span>
                    )}

                    <Link
                      to={`/portfolio/${item.slug}`}
                      className="flex items-center gap-1 font-medium text-foreground hover:text-amber-600 dark:hover:text-amber-400"
                      aria-label={`Read specifications for ${item.name}`}
                    >
                      <span>Read Specs</span>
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

        {/* 9. TECHNOLOGY */}
        <section
          aria-labelledby="technology-heading"
          className="border-b border-border/40 bg-muted/30 py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Cpu
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Technology Stacks</span>
              </div>

              <h2
                id="technology-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Our Software Engineering Ecosystem
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Our technology choices cover modern application development,
                enterprise data systems, mobile experiences, deployment
                infrastructure and application security.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <article className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 font-bold text-amber-500"
                  aria-hidden="true"
                >
                  <Server className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Backend &amp; Data
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Laravel, PHP, PostgreSQL, MySQL/MariaDB, Redis, Docker,
                  queues, APIs and enterprise backend architectures.
                </p>

                <div className="pt-2">
                  <Link
                    to="/technology"
                    className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    aria-label="Read ADYANTA backend and data architecture details"
                  >
                    Backend Architecture Specs →
                  </Link>
                </div>
              </article>

              <article className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 font-bold text-amber-500"
                  aria-hidden="true"
                >
                  <Code2 className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Frontend &amp; Web
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  React, TypeScript, Tailwind CSS, Vite and responsive web
                  interfaces with accessibility-conscious engineering.
                </p>

                <div className="pt-2">
                  <Link
                    to="/web-development"
                    className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    aria-label="Explore ADYANTA web development services"
                  >
                    Web Engineering Hub →
                  </Link>
                </div>
              </article>

              <article className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 font-bold text-amber-500"
                  aria-hidden="true"
                >
                  <Smartphone className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Mobile &amp; Hybrid
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  React Native, Expo, SQLite, offline workflows, device
                  capabilities and mobile application integrations.
                </p>

                <div className="pt-2">
                  <Link
                    to="/mobile-app-development"
                    className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    aria-label="Explore ADYANTA mobile application development"
                  >
                    Mobile Hub Architecture →
                  </Link>
                </div>
              </article>

              <article className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 font-bold text-amber-500"
                  aria-hidden="true"
                >
                  <Lock className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Security &amp; Cloud
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Application security, infrastructure hardening, Linux,
                  Nginx, deployment automation and cloud architecture.
                </p>

                <div className="pt-2">
                  <Link
                    to="/cybersecurity"
                    className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    aria-label="Explore ADYANTA cybersecurity services"
                  >
                    Cybersecurity Standards →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 10. METHODOLOGY */}
        <section
          aria-labelledby="methodology-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Workflow
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>5-Stage Delivery Cycle</span>
              </div>

              <h2
                id="methodology-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                How ADYANTA Delivers High-Stakes Software
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                A structured delivery process covering discovery, architecture,
                implementation, quality verification and deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              {[
                [
                  "01",
                  "Discovery & Blueprinting",
                  "Mapping operational workflows, business rules, regulatory requirements and database relationships before implementation.",
                ],
                [
                  "02",
                  "Architecture & Security",
                  "Designing application boundaries, database models, API contracts, role structures and security controls.",
                ],
                [
                  "03",
                  "Agile Engineering",
                  "Iterative development with review cycles, staging demonstrations and continuous stakeholder feedback.",
                ],
                [
                  "04",
                  "Quality Verification",
                  "Regression testing, performance validation, security checks and cross-browser verification before release.",
                ],
                [
                  "05",
                  "Deployment & Scale",
                  "Production deployment, documentation, knowledge transfer, maintenance and future scalability planning.",
                ],
              ].map(([number, heading, description]) => (
                <article
                  key={number}
                  className="relative space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <span
                    className="font-mono text-2xl font-bold text-amber-500"
                    aria-hidden="true"
                  >
                    {number}
                  </span>

                  <h3 className="text-base font-bold text-foreground">
                    {heading}
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. WHY ADYANTA */}
        <section
          aria-labelledby="why-adyanta-heading"
          className="border-b border-amber-500/20 bg-[#071A3D] py-20 text-white md:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Award
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Engineering Standards</span>
                </div>

                <h2
                  id="why-adyanta-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
                >
                  Why Enterprise &amp; Municipal Teams Work With Us
                </h2>

                <p className="text-base leading-relaxed text-slate-300">
                  ADYANTA focuses on software engineering, transparent delivery,
                  documented architecture, maintainable source code and
                  practical technology solutions for organizations.
                </p>

                <div className="pt-2">
                  <Button
                    asChild
                    size="lg"
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label="Start a software engineering consultation with ADYANTA"
                    >
                      Start a Technical Consultation
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    title: "Source Code & IP Ownership",
                    text: "Project ownership, source code access, migration files and agreed technical deliverables are handled according to the project agreement.",
                  },
                  {
                    title: "Public-Sector Engineering Experience",
                    text: "Our portfolio includes civic and municipal workflows covering approvals, citizen-facing services and government-oriented applications.",
                  },
                  {
                    title: "Dedicated Engineering Team",
                    text: "Clients can work directly with the ADYANTA engineering team from our Kamothe, Navi Mumbai base.",
                  },
                  {
                    title: "Cloud & Application Security",
                    text: "Applications can be designed with deployment, access control, application security and infrastructure requirements in mind.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-6"
                  >
                    <div className="flex items-center gap-2 text-base font-bold text-amber-400">
                      <CheckCircle2
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                      <h3>{item.title}</h3>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 12. DELIVERY REACH */}
        <section
          aria-labelledby="reach-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Globe
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Geographic Footprint</span>
                </div>

                <h2
                  id="reach-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Pan-India &amp; International Delivery Reach
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Our delivery model supports local engineering engagement from
                  Navi Mumbai together with remote collaboration for clients
                  across India and international markets.
                </p>
              </div>

              <Button asChild variant="outline" className="shrink-0">
                <Link
                  to="/locations"
                  aria-label="Browse ADYANTA locations and delivery coverage"
                >
                  Browse Locations Directory
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Primary Regional Hub
                </span>

                <h3 className="font-display text-xl font-bold text-foreground">
                  Navi Mumbai &amp; Maharashtra
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Our corporate base is in Kamothe, Sector-34, Navi Mumbai,
                  with project delivery across the Mumbai Metropolitan Region
                  and Maharashtra.
                </p>

                <div className="flex items-center gap-1.5 pt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Corporate Engineering Headquarters</span>
                </div>
              </article>

              <article className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  National Delivery
                </span>

                <h3 className="font-display text-xl font-bold text-foreground">
                  India-Wide Software Delivery
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Remote and hybrid collaboration for businesses,
                  institutions, enterprises and public-sector requirements
                  across Indian markets.
                </p>

                <div className="flex items-center gap-1.5 pt-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <CheckCircle2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Remote &amp; Hybrid Delivery Model</span>
                </div>
              </article>

              <article className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  International Delivery
                </span>

                <h3 className="font-display text-xl font-bold text-foreground">
                  Global Software Collaboration
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Custom software, B2B portals, SaaS platforms and engineering
                  applications can be delivered through distributed
                  collaboration for international clients.
                </p>

                <div className="flex items-center gap-1.5 pt-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <CheckCircle2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Remote International Engagements</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 13. AI CHATBOT */}
        <section
          id="ai-chatbot-teaser"
          aria-labelledby="chatbot-heading"
          className="border-b border-border/40 bg-muted/40 py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="space-y-6 rounded-2xl border border-amber-500/30 bg-card p-8 shadow-lg sm:p-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold uppercase text-amber-600 dark:text-amber-400">
                    <Sparkles
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Interactive Consultation</span>
                  </div>

                  <h2
                    id="chatbot-heading"
                    className="font-display text-2xl font-bold text-foreground"
                  >
                    Test the ADYANTA AI Assistant Live
                  </h2>
                </div>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
                  aria-label="Connect with ADYANTA Technologies on WhatsApp"
                >
                  <MessageSquare
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                The website assistant can help visitors discover ADYANTA
                services, portfolio information, technology capabilities,
                office details and consultation paths.
              </p>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Popular Verification Prompts:
                </span>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("open-ai-chatbot", {
                          detail: {
                            prompt:
                              "Show me all verified municipal portals built by ADYANTA.",
                          },
                        }),
                      );
                    }}
                    className="cursor-pointer rounded-lg border border-border bg-muted px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Show me all verified municipal portals built by ADYANTA
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("open-ai-chatbot", {
                          detail: {
                            prompt:
                              "Where is your physical office located in Navi Mumbai?",
                          },
                        }),
                      );
                    }}
                    className="cursor-pointer rounded-lg border border-border bg-muted px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Where is your physical office located in Navi Mumbai?
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("open-ai-chatbot", {
                          detail: {
                            prompt:
                              "How do you engineer custom Laravel platforms?",
                          },
                        }),
                      );
                    }}
                    className="cursor-pointer rounded-lg border border-border bg-muted px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    How do you engineer custom Laravel platforms?
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 14. INSIGHTS */}
        <section
          aria-labelledby="insights-heading"
          className="border-b border-border/40 bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <FileCheck
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Engineering Perspectives</span>
                </div>

                <h2
                  id="insights-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Technical Insights &amp; Field Notes
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Read engineering articles, architecture notes, security
                  perspectives and technology insights from ADYANTA.
                </p>
              </div>

              <Button asChild variant="outline" className="shrink-0">
                <Link
                  to="/insights"
                  aria-label="Read all ADYANTA technology insights and engineering articles"
                >
                  View All Articles
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {INSIGHTS_ARTICLES.slice(0, 3).map((article) => (
                <article
                  key={article.id}
                  className="hover-lift group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded bg-muted px-2.5 py-1 text-[11px] font-semibold text-foreground/80">
                        {article.category}
                      </span>

                      <span className="font-mono text-[11px] text-muted-foreground">
                        {article.readTime}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Link
                          to={`/insights/${article.slug}`}
                          aria-label={`Read ${article.title}`}
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-5 text-xs">
                    <time
                      dateTime={article.publishedDate}
                      className="text-muted-foreground"
                    >
                      {article.publishedDate}
                    </time>

                    <Link
                      to={`/insights/${article.slug}`}
                      className="flex items-center gap-1 font-semibold text-amber-600 hover:underline dark:text-amber-400"
                      aria-label={`Read the full article: ${article.title}`}
                    >
                      <span>Read Article</span>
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

        {/* 15. FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="border-b border-border/40 bg-muted/20 py-20 md:py-28"
        >
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <div className="space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Clarity &amp; Governance</span>
              </div>

              <h2
                id="faq-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Frequently Asked Questions
              </h2>

              <p className="text-sm text-muted-foreground">
                Answers about our services, technology capabilities, projects,
                engagement process and software engineering approach.
              </p>
            </div>

            <Accordion
              type="single"
              collapsible
              className="w-full space-y-4"
            >
              {FAQ_ITEMS.map((faq, idx) => (
                <AccordionItem
                  key={faq.id}
                  value={`faq-${idx}`}
                  className="rounded-xl border border-border bg-card px-5 py-1 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground hover:text-amber-600 hover:no-underline dark:hover:text-amber-400">
                    {faq.question}
                  </AccordionTrigger>

                  <AccordionContent className="pt-2 pb-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="pt-4 text-center">
              <p className="text-xs text-muted-foreground">
                Have a specific software, enterprise or municipal
                requirement?{" "}
                <Link
                  to="/contact"
                  className="font-semibold text-amber-600 underline dark:text-amber-400"
                  aria-label="Contact ADYANTA Technologies for a software consultation"
                >
                  Speak directly with an ADYANTA systems architect.
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* 16. FINAL CTA */}
        <section
          aria-labelledby="final-cta-heading"
          className="border-b border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#040F24] py-20 text-white"
        >
          <div className="mx-auto max-w-5xl space-y-8 px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Sparkles
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
              <span>Ready for Software Engineering?</span>
            </div>

            <h2
              id="final-cta-heading"
              className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
            >
              Build Smarter. Transform Faster. Scale Further.
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you require an e-governance platform, enterprise
              application, ERP migration, B2B portal, mobile application,
              cloud infrastructure or AI automation, ADYANTA can help design
              and build the right solution.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="h-12 bg-amber-500 px-8 font-bold text-[#071A3D] shadow-lg shadow-amber-500/30 hover:bg-amber-600"
              >
                <Link
                  to="/get-a-quote"
                  aria-label="Request a detailed software project quote from ADYANTA"
                >
                  Request Detailed Project Quote
                  <ArrowRight
                    className="ml-2 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-500 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-600"
                aria-label="Start a WhatsApp conversation with ADYANTA Technologies"
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                <span>WhatsApp Us: {COMPANY_PHONE}</span>
              </a>

              <a
                href="tel:+919004763926"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-slate-600 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                aria-label={`Call ADYANTA Technologies at ${COMPANY_PHONE}`}
              >
                <Phone
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                />
                <span>Call Direct Desk</span>
              </a>
            </div>
          </div>
        </section>

        {/* 17. LOCATION + CONTACT */}
        <section
          aria-labelledby="location-heading"
          className="bg-background py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <MapPin
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Corporate Headquarters</span>
              </div>

              <h2
                id="location-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Visit ADYANTA Technologies in Kamothe, Navi Mumbai
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Meet our engineering team at{" "}
                <strong className="text-foreground">
                  {COMPANY_ADDRESS}
                </strong>
                . Business hours are Monday through Saturday, 09:00 AM to
                07:00 PM IST.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* MAP */}
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-md lg:col-span-7">
                <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/60 p-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5 text-foreground">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_ADDRESS}</span>
                  </span>

                  <a
                    href="https://maps.google.com/?q=Mansarover+Complex+Kamothe+Sector+34+Navi+Mumbai+Maharashtra+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-1 font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    aria-label="Open ADYANTA Technologies location in Google Maps"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="relative h-[380px] w-full bg-muted">
                  <iframe
                    title="ADYANTA Technologies Pvt. Ltd. office location in Kamothe, Navi Mumbai, Maharashtra"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps/embed/v1/place?key=AIzaSyB_LJOYJL-84SMuxNB7LtRGhxEQLjswvy0&q=Mansarover+Complex+Kamothe+Sector+34+Navi+Mumbai+Maharashtra+India&language=en&region=in"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* CONSULTATION FORM */}
              <div className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8 lg:col-span-5">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Schedule an Engineering Consultation
                  </h3>

                  <p className="text-xs text-muted-foreground">
                    Share your requirement and our Navi Mumbai engineering team
                    can review the enquiry.
                  </p>
                </div>

                <form
                  onSubmit={handleQuickSubmit}
                  className="space-y-4"
                  aria-label="ADYANTA Technologies consultation request form"
                >
                  <div className="space-y-1">
                    <label
                      htmlFor="home-full-name"
                      className="text-xs font-semibold text-foreground"
                    >
                      Full Name *
                    </label>

                    <Input
                      id="home-full-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Rajesh Sharma"
                      value={quickForm.name}
                      onChange={(e) =>
                        setQuickForm({
                          ...quickForm,
                          name: e.target.value,
                        })
                      }
                      className="h-10 text-sm"
                      required
                      minLength={2}
                      maxLength={100}
                      aria-required="true"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="home-email"
                        className="text-xs font-semibold text-foreground"
                      >
                        Email Address *
                      </label>

                      <Input
                        id="home-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={quickForm.email}
                        onChange={(e) =>
                          setQuickForm({
                            ...quickForm,
                            email: e.target.value,
                          })
                        }
                        className="h-10 text-sm"
                        required
                        maxLength={150}
                        aria-required="true"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="home-mobile"
                        className="text-xs font-semibold text-foreground"
                      >
                        Mobile / Phone *
                      </label>

                      <Input
                        id="home-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={quickForm.mobile}
                        onChange={(e) =>
                          setQuickForm({
                            ...quickForm,
                            mobile: e.target.value,
                          })
                        }
                        className="h-10 text-sm"
                        required
                        minLength={7}
                        maxLength={20}
                        aria-required="true"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="home-service"
                      className="text-xs font-semibold text-foreground"
                    >
                      Service Required
                    </label>

                    <select
                      id="home-service"
                      name="service"
                      value={quickForm.service}
                      onChange={(e) =>
                        setQuickForm({
                          ...quickForm,
                          service: e.target.value,
                        })
                      }
                      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {CORE_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="home-requirement"
                      className="text-xs font-semibold text-foreground"
                    >
                      Project Scope / Requirements
                    </label>

                    <Textarea
                      id="home-requirement"
                      name="requirement"
                      rows={3}
                      maxLength={2000}
                      placeholder="Briefly describe your requirements or timeline..."
                      value={quickForm.requirement}
                      onChange={(e) =>
                        setQuickForm({
                          ...quickForm,
                          requirement: e.target.value,
                        })
                      }
                      className="resize-none text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                    aria-label={
                      submitting
                        ? "Submitting consultation request"
                        : "Submit consultation request"
                    }
                  >
                    {submitting
                      ? "Submitting Request..."
                      : "Submit Consultation Request"}
                  </Button>
                </form>

                <p className="pt-2 text-center text-[11px] text-muted-foreground">
                  Your submitted enquiry is stored in the website lead pipeline
                  for business follow-up.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};