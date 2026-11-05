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
import PageMeta from "@/components/common/PageMeta";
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
      <PageMeta
        title="ADYANTA Technologies"
        description="ADYANTA Technologies delivers innovative software development, enterprise applications, AI automation and digital transformation solutions."
        canonicalPath="/"
        type="website"
      />

      {/* Preserve the homepage featured-content ItemList schema. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...homeSchema,
          }).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        
        {/* 1. HERO SECTION */}
        <section
          aria-labelledby="home-hero-heading"
          className="relative isolate overflow-hidden bg-background"
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl sm:h-96 sm:w-96" />
            <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl sm:h-[30rem] sm:w-[30rem]" />

            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
          </div>

          {/* SEO heading */}
          <div className="sr-only">
            <h1 id="home-hero-heading">
              ADYANTA Technologies — Enterprise Software Development,
              E-Governance, AI and Digital Transformation
            </h1>
            <p>
              Building scalable digital products, enterprise applications,
              intelligent automation systems and secure technology solutions
              for modern businesses and public-sector organizations.
            </p>
          </div>

          {/* Main hero slider */}
          <div className="relative">
            <HeroSlider />
          </div>

          {/* Supporting trust and conversion section */}
          <div className="relative border-t border-border/60 bg-background/90 backdrop-blur-sm">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                {/* Intro */}
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary sm:text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                    ENGINEERING THE DIGITAL FUTURE
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                    Technology that moves your business{" "}
                    <span className="text-primary">forward.</span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                    From custom software and enterprise platforms to AI-powered
                    automation and secure digital infrastructure, we help turn
                    complex business requirements into practical digital solutions.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" className="group w-full sm:w-auto">
                      <Link to="/get-a-quote">
                        Discuss Your Project
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      <Link to="/services">
                        Explore Our Services
                        <ExternalLink
                          aria-hidden="true"
                          className="ml-2 h-4 w-4"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Capability highlights */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">
                  <div className="rounded-2xl border border-border/70 bg-card/80 p-4 transition-colors hover:border-primary/40 sm:p-5">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Code2 aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Custom Software
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      Purpose-built applications for your workflows.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 bg-card/80 p-4 transition-colors hover:border-primary/40 sm:p-5">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Sparkles aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      AI & Automation
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      Streamline operations with intelligent solutions.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/70 bg-card/80 p-4 transition-colors hover:border-primary/40 sm:p-5">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Security First
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      Security-conscious architecture and development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CAPABILITY METRIC STRIP */}
        <section
          aria-labelledby="capability-heading"
          className="relative isolate overflow-hidden border-y border-amber-500/20 bg-[#081D40] text-white"
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-24 top-0 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl" />

            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
            {/* Section heading */}
            <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Built for Real-World Impact
                </p>

                <h2
                  id="capability-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Our Capabilities at a Glance
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-slate-300">
                Enterprise technology, public-sector solutions and security-conscious
                engineering built around practical business needs.
              </p>
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {/* Metric 1 */}
              <div className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.07] sm:p-5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/20"
                >
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    12 Verified
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">
                    Live Production Portals
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-amber-400/70 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>

              {/* Metric 2 */}
              <div className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.07] sm:p-5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/20"
                >
                  <Building2 className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    PMC &amp; UMC
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">
                    Municipal Deployments
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-amber-400/70 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>

              {/* Metric 3 */}
              <div className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.07] sm:p-5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/20"
                >
                  <Lock className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    100% Sovereign
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">
                    Data Integrity &amp; Security
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-amber-400/70 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>

              {/* Metric 4 */}
              <div className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.07] sm:p-5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/20"
                >
                  <MapPin className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Navi Mumbai
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">
                    Kamothe, Sector-34 HQ
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-amber-400/70 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT SUMMARY */}
        <section
          aria-labelledby="about-summary-heading"
          className="relative isolate overflow-hidden border-b border-border/50 bg-background py-16 sm:py-20 lg:py-28"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-amber-500/[0.06] blur-3xl" />
            <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-primary/[0.06] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left: Company introduction */}
              <div className="space-y-6 lg:col-span-7 lg:space-y-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                  <Compass
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Our Heritage &amp; Purpose</span>
                </div>

                <div className="space-y-4">
                  <h2
                    id="about-summary-heading"
                    className="max-w-3xl font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl"
                  >
                    Engineering technology for{" "}
                    <span className="text-gradient-saffron">
                      meaningful impact.
                    </span>
                  </h2>

                  <p className="max-w-2xl text-lg font-medium leading-8 text-foreground/90 sm:text-xl">
                    From origin to infinity — building digital foundations
                    for a more connected, efficient and resilient future.
                  </p>
                </div>

                <div className="max-w-2xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  <p>
                    <strong className="font-semibold text-foreground">
                      ADYANTA Technologies Pvt. Ltd.
                    </strong>{" "}
                    develops software and digital solutions designed around
                    real operational requirements. Based in Kamothe, Navi Mumbai,
                    our technology capabilities include web applications,
                    enterprise platforms, workflow automation and AI-enabled
                    systems.
                  </p>

                  <p>
                    Our work spans civic and commercial use cases, including
                    municipal service workflows, accessible digital services
                    and technical platforms for engineering-oriented businesses.
                    We focus on practical implementation, maintainable
                    architecture and clear alignment between technology and
                    business objectives.
                  </p>
                </div>

                {/* Core principles */}
                <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                  <div className="group rounded-2xl border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Code2
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="flex items-center gap-2 text-sm font-bold text-foreground sm:text-base">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      Clear Ownership &amp; Handover
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      Source code, database schemas and agreed technical
                      deliverables can be handed over according to the
                      project contract and scope.
                    </p>
                  </div>

                  <div className="group rounded-2xl border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Building2
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="flex items-center gap-2 text-sm font-bold text-foreground sm:text-base">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      Practical Deployments
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      Explore published project information to understand
                      the types of civic and commercial challenges our
                      platforms are designed to address.
                    </p>
                  </div>
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    size="lg"
                    className="group min-h-12 bg-amber-500 px-5 font-bold text-[#071A3D] shadow-md shadow-amber-500/10 transition-all hover:bg-amber-400"
                  >
                    <Link
                      to="/about"
                      aria-label="Learn about ADYANTA Technologies company, leadership and values"
                    >
                      Discover Our Company
                      <ArrowRight
                        className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-12 px-5"
                  >
                    <Link to="/technology">
                      Explore Technology Hub
                      <ExternalLink
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right: Corporate information card */}
              <aside
                aria-labelledby="corporate-profile-heading"
                className="relative lg:col-span-5"
              >
                <div className="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-br from-amber-500/20 via-transparent to-blue-500/20 blur-xl" />

                <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#06152E] text-white shadow-2xl shadow-slate-950/15">
                  {/* Card header */}
                  <div className="relative border-b border-white/10 p-6 sm:p-8">
                    <div
                      aria-hidden="true"
                      className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-400"
                    >
                      <Building2 className="h-6 w-6" />
                    </div>

                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                      Corporate Information
                    </p>

                    <h3
                      id="corporate-profile-heading"
                      className="max-w-[85%] font-display text-xl font-bold leading-snug text-white sm:text-2xl"
                    >
                      {COMPANY_NAME}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                      Company contact details and engineering office
                      information.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                      <MapPin
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Navi Mumbai, Maharashtra
                    </div>
                  </div>

                  {/* Contact details */}
                  <div className="space-y-0 px-6 sm:px-8">
                    {/* Address */}
                    <div className="flex gap-4 border-b border-white/10 py-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">
                        <MapPin
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-400">
                          Office Address
                        </p>
                        <address className="mt-1.5 text-sm font-medium not-italic leading-6 text-white">
                          {COMPANY_ADDRESS}
                        </address>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          Get Directions
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex gap-4 border-b border-white/10 py-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">
                        <Phone
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-400">
                          Contact Number
                        </p>
                        <a
                          href="tel:+919004763926"
                          className="mt-1.5 inline-block text-sm font-semibold text-white transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          {COMPANY_PHONE}
                        </a>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          Call us to discuss your project requirements.
                        </p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex gap-4 border-b border-white/10 py-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">
                        <MessageSquare
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-400">
                          Official Email
                        </p>
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="mt-1.5 inline-block break-all text-sm font-semibold text-white transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="flex gap-4 py-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                        <MessageSquare
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-400">
                          WhatsApp Enquiries
                        </p>
                        <a
                          href={COMPANY_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                          aria-label="Contact ADYANTA Technologies on WhatsApp"
                        >
                          Start a Conversation
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Corporate commitment */}
                  <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                    <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.07] p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                          <ShieldCheck
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-amber-300">
                            Our Commitment
                          </p>
                          <p className="mt-1.5 text-xs leading-6 text-slate-300 sm:text-sm">
                            We aim to build maintainable, secure and
                            purpose-driven digital solutions, with project
                            scope, deliverables and ownership documented
                            through clear agreements.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. CORE SERVICES */}
        <section
          aria-labelledby="services-heading"
          className="relative isolate overflow-hidden border-b border-border/50 bg-muted/30 py-16 sm:py-20 lg:py-28"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-amber-500/[0.05] blur-3xl" />
            <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/[0.05] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 sm:space-y-12 lg:px-8">
            {/* Section header */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
                  <Code2
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>Comprehensive Technical Capabilities</span>
                </div>

                <h2
                  id="services-heading"
                  className="font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Core Software Engineering{" "}
                  <span className="text-gradient-saffron">
                    Services
                  </span>
                </h2>

                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Build, modernize and scale your digital operations with
                  custom software, enterprise platforms, AI automation,
                  mobile applications and secure technology solutions
                  aligned with your business requirements.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="group min-h-12 shrink-0 bg-amber-500 px-5 font-bold text-[#071A3D] shadow-md shadow-amber-500/10 transition-all hover:bg-amber-400"
              >
                <Link
                  to="/services"
                  aria-label="Explore all software engineering services"
                >
                  Explore All Services
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            {/* Service cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {CORE_SERVICES.slice(0, 8).map((srv, index) => (
                <article
                  key={srv.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/[0.06] sm:p-6"
                >
                  {/* Top accent */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-amber-400 via-amber-500 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex flex-1 flex-col">
                    {/* Icon and index */}
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/15 bg-amber-500/10 text-amber-600 transition-all duration-300 group-hover:border-amber-500/30 group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400 dark:group-hover:text-[#071A3D]">
                        <Cpu
                          className="h-6 w-6"
                          aria-hidden="true"
                        />
                      </div>

                      <span
                        aria-hidden="true"
                        className="font-mono text-xs font-semibold tracking-widest text-muted-foreground/60"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Category */}
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                      {srv.category}
                    </p>

                    {/* Title */}
                    <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                      <Link
                        to={`/services/${srv.slug}`}
                        className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        aria-label={`Learn about ${srv.title}`}
                      >
                        {srv.title}
                      </Link>
                    </h3>

                    {/* Description */}
                    <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-muted-foreground">
                      {srv.shortDesc}
                    </p>
                  </div>

                  {/* Card actions */}
                  <div className="mt-6 border-t border-border/70 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <Link
                        to={`/services/${srv.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                        aria-label={`View details for ${srv.title}`}
                      >
                        Learn More
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to={`/get-a-quote?service=${encodeURIComponent(srv.title)}`}
                        className="rounded-md px-2 py-1 text-xs font-bold text-amber-700 transition-colors hover:bg-amber-500/10 dark:text-amber-400"
                        aria-label={`Request a quote for ${srv.title}`}
                      >
                        Get a Quote
                      </Link>
                    </div>

                    <a
                      href={`https://wa.me/919004763926?text=${encodeURIComponent(
                        `Hello ADYANTA Technologies, I would like to discuss your ${srv.title} service.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
                      aria-label={`Ask about ${srv.title} on WhatsApp`}
                    >
                      <MessageSquare
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      WhatsApp Inquiry
                      <ExternalLink
                        className="h-3 w-3"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold text-foreground sm:text-xl">
                  Have a specific technical requirement?
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Tell us about your project, business workflow or
                  technology challenge so we can discuss the right approach.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="group min-h-11 shrink-0 bg-[#0B2A5B] font-semibold text-white hover:bg-[#123B78]"
              >
                <Link to="/get-a-quote">
                  Discuss Your Project
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 5. AI & DIGITAL TRANSFORMATION */}
        <section
          aria-labelledby="ai-heading"
          className="relative isolate overflow-hidden border-b border-amber-500/20 bg-[#071A3D] py-20 text-white sm:py-24 lg:py-28"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] opacity-[0.09] [background-size:24px_24px]" />
            <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left: Content */}
              <div className="space-y-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300 sm:text-sm">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>AI &amp; Digital Transformation</span>
                </div>

                <div className="space-y-5">
                  <h2
                    id="ai-heading"
                    className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.4rem]"
                  >
                    Turn Business Complexity Into{" "}
                    <span className="text-amber-400">
                      Intelligent Action.
                    </span>
                  </h2>

                  <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                    Build smarter business workflows with practical AI,
                    intelligent document processing, knowledge-based assistants,
                    and connected digital systems designed around your operational
                    needs.
                  </p>
                </div>

                {/* Key benefits */}
                <div className="grid gap-4 border-y border-white/10 py-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Connected Workflows
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        Connect business applications, internal processes, and
                        relevant data sources.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Governed AI Experiences
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        Design access controls and approved knowledge sources
                        around your requirements.
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI capabilities */}
                <div className="space-y-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    What We Can Help You Build
                  </h3>

                  <div className="space-y-4">
                    <div className="group flex items-start gap-4">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300 transition-colors group-hover:bg-amber-400/20">
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white sm:text-base">
                          Knowledge-Based AI Assistants
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          Retrieval-Augmented Generation (RAG) solutions that
                          retrieve relevant information from approved business
                          documents and knowledge sources.
                        </p>
                      </div>
                    </div>

                    <div className="group flex items-start gap-4">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300 transition-colors group-hover:bg-amber-400/20">
                        <FileCheck className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white sm:text-base">
                          Intelligent Document Processing
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          OCR and document extraction workflows for forms,
                          invoices, certificates, and structured records, with
                          validation where required.
                        </p>
                      </div>
                    </div>

                    <div className="group flex items-start gap-4">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300 transition-colors group-hover:bg-amber-400/20">
                        <Workflow className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white sm:text-base">
                          AI-Powered Automation &amp; Integrations
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          Connect inquiry handling, WhatsApp communication,
                          application workflows, and business follow-ups where
                          integrations are supported.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 bg-amber-500 px-6 font-bold text-[#071A3D] shadow-lg shadow-amber-500/10 hover:bg-amber-400"
                  >
                    <Link
                      to="/ai"
                      aria-label="Explore AI and digital transformation capabilities"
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
                    variant="outline"
                    size="lg"
                    className="h-12 border-white/25 bg-white/5 px-6 font-semibold text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label="Discuss an AI project or feasibility assessment"
                    >
                      Discuss Your AI Project
                    </Link>
                  </Button>
                </div>

                <p className="text-xs leading-5 text-slate-500">
                  Every solution should be scoped around your data, security,
                  integration requirements, and business objectives.
                </p>
              </div>

              {/* Right: AI workflow panel */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-500/10 via-blue-500/5 to-transparent blur-2xl"
                />

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B2148]/90 shadow-2xl shadow-black/20 sm:rounded-3xl">
                  {/* Panel header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                        <Cpu className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-white sm:text-base">
                          AI Workflow Architecture
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                          A conceptual solution overview
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                      Workflow
                    </span>
                  </div>

                  {/* Example inquiry */}
                  <div className="space-y-5 p-5 sm:p-7">
                    <div className="rounded-xl border border-white/10 bg-[#06152F]/70 p-4 sm:p-5">
                      <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        <MessageSquare
                          className="h-4 w-4 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>01 / Business Inquiry</span>
                      </div>

                      <p className="text-sm leading-7 text-slate-200">
                        “Can an AI assistant help our team find information
                        across approved company documents?”
                      </p>
                    </div>

                    {/* Connector */}
                    <div
                      aria-hidden="true"
                      className="flex justify-center"
                    >
                      <div className="h-7 w-px bg-gradient-to-b from-amber-400/60 to-blue-400/60" />
                    </div>

                    <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-4 sm:p-5">
                      <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>02 / Retrieval &amp; Processing</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-white/10 bg-[#071A3D]/80 p-3">
                          <FileCheck
                            className="mb-2 h-5 w-5 text-amber-300"
                            aria-hidden="true"
                          />
                          <p className="text-xs font-semibold text-white">
                            Approved Documents
                          </p>
                          <p className="mt-1 text-[11px] leading-5 text-slate-400">
                            Relevant source content
                          </p>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#071A3D]/80 p-3">
                          <ShieldCheck
                            className="mb-2 h-5 w-5 text-blue-300"
                            aria-hidden="true"
                          />
                          <p className="text-xs font-semibold text-white">
                            Access &amp; Context
                          </p>
                          <p className="mt-1 text-[11px] leading-5 text-slate-400">
                            Configured permissions
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-xs leading-6 text-slate-300">
                        Retrieve relevant information and prepare a response
                        according to the solution’s configured sources and rules.
                      </p>
                    </div>

                    {/* Connector */}
                    <div
                      aria-hidden="true"
                      className="flex justify-center"
                    >
                      <div className="h-7 w-px bg-gradient-to-b from-blue-400/60 to-emerald-400/60" />
                    </div>

                    <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4 sm:p-5">
                      <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                        <CheckCircle2
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        <span>03 / Response &amp; Next Step</span>
                      </div>

                      <p className="text-sm leading-7 text-slate-200">
                        Present a relevant response, provide source references
                        where configured, and route the inquiry to an appropriate
                        human contact when needed.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-300">
                          Knowledge Access
                        </span>
                        <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-300">
                          Human Handoff
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Panel footer */}
                  <div className="border-t border-white/10 bg-black/10 px-5 py-4 sm:px-7">
                    <p className="text-xs leading-5 text-slate-400">
                      Illustrative architecture only. Actual components,
                      integrations, security controls, and outputs depend on
                      project scope and implementation.
                    </p>
                  </div>
                </div>

                {/* Bottom capability note */}
                <div className="relative mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <Sparkles
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Start with a clear business use case
                    </p>
                    <p className="mt-1 text-xs leading-6 text-slate-400">
                      Identify the workflow, available data, expected outcome,
                      and human review requirements before choosing an AI approach.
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
          className="relative isolate overflow-hidden border-b border-border/40 bg-background py-20 sm:py-24 lg:py-28"
        >
          {/* Subtle background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-3xl" />
            <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8 lg:space-y-14">
            {/* Section heading */}
            <div className="mx-auto max-w-3xl space-y-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Modular Enterprise Frameworks</span>
              </div>

              <h2
                id="solutions-heading"
                className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Enterprise Solutions Built Around{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Real Business Needs
                </span>
              </h2>

              <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Explore solution frameworks designed to organize business
                processes, connect digital systems, and support your operational
                objectives. Each approach can be evaluated and adapted to your
                requirements, existing infrastructure, and implementation scope.
              </p>
            </div>

            {/* Solutions grid */}
            {CORE_SOLUTIONS.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
                {CORE_SOLUTIONS.map((sol, index) => (
                  <article
                    key={sol.id}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/[0.06]"
                  >
                    {/* Top accent */}
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                      {/* Card icon and index */}
                      <div className="mb-6 flex items-center justify-between gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/15 bg-amber-500/10 text-amber-700 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                          <Building2 className="h-7 w-7" aria-hidden="true" />
                        </div>

                        <span
                          aria-hidden="true"
                          className="font-mono text-sm font-semibold tracking-widest text-muted-foreground/50"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Category and title */}
                      <div className="space-y-3">
                        <span className="inline-flex max-w-full items-center rounded-md bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400">
                          {sol.category}
                        </span>

                        <h3 className="font-display text-xl font-bold leading-snug text-foreground transition-colors duration-200 group-hover:text-amber-700 dark:group-hover:text-amber-400 sm:text-2xl">
                          <Link
                            to={`/solutions/${sol.slug}`}
                            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                          >
                            {sol.title}
                          </Link>
                        </h3>

                        <p className="text-sm leading-7 text-muted-foreground">
                          {sol.overview}
                        </p>
                      </div>

                      {/* Business outcomes */}
                      <div className="mt-7 flex-1 border-t border-border/70 pt-5">
                        <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-foreground">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          Potential Business Outcomes
                        </h4>

                        {sol.businessImpact?.length > 0 ? (
                          <ul className="space-y-3">
                            {sol.businessImpact.slice(0, 3).map((impact, idx) => (
                              <li
                                key={`${sol.id}-impact-${idx}`}
                                className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                              >
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                                  aria-hidden="true"
                                />
                                <span>{impact}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-6 text-muted-foreground">
                            Explore the solution details to discuss relevant
                            business objectives and implementation requirements.
                          </p>
                        )}
                      </div>

                      {/* CTA */}
                      <div className="mt-7 border-t border-border/70 pt-5">
                        <Button
                          asChild
                          variant="outline"
                          className="h-11 w-full justify-between border-border bg-transparent font-semibold transition-all hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400"
                        >
                          <Link
                            to={`/solutions/${sol.slug}`}
                            aria-label={`Explore ${sol.title} solution details`}
                          >
                            <span>Explore Solution</span>
                            <ArrowRight
                              className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
                <Layers
                  className="mx-auto h-10 w-10 text-muted-foreground"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Solutions Are Being Prepared
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Contact our team to discuss your requirements and explore
                  potential solution approaches.
                </p>
                <Button asChild className="mt-6 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-400">
                  <Link to="/get-a-quote">
                    Discuss Your Requirements
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/[0.10] via-card to-card p-6 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-500/[0.08] blur-2xl"
              />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Have a Specific Requirement?</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    Let’s identify the right solution for your business.
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    Share your goals, current systems, and challenges to discuss
                    a solution approach aligned with your project requirements.
                  </p>
                </div>

                <div className="shrink-0">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 w-full bg-amber-500 px-6 font-bold text-[#071A3D] shadow-sm hover:bg-amber-400 sm:w-auto"
                  >
                    <Link to="/get-a-quote">
                      Discuss Your Project
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. INDUSTRIES */}
        <section
          aria-labelledby="industries-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
        >
          {/* Background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-amber-500/[0.07] blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8 lg:space-y-14">
            {/* Heading */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Industry-Focused Solutions</span>
                </div>

                <h2
                  id="industries-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Technology Designed for{" "}
                  <span className="text-amber-600 dark:text-amber-400">
                    Your Industry
                  </span>
                </h2>

                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Different industries operate with different workflows, data
                  requirements, and business rules. Explore software approaches
                  tailored to sector-specific processes, operational challenges,
                  and organizational objectives.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end xl:flex-row">
                <div className="rounded-xl border border-border/70 bg-card px-4 py-3">
                  <p className="text-xs text-muted-foreground">
                    Industry categories
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-foreground">
                    {CORE_INDUSTRIES.length}
                  </p>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="h-11 border-border bg-background font-semibold hover:border-amber-500/50 hover:bg-amber-500/5 hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <Link
                    to="/industries"
                    aria-label="Explore all ADYANTA industry verticals"
                  >
                    Explore All Industries
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Industry cards */}
            {CORE_INDUSTRIES.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {CORE_INDUSTRIES.slice(0, 6).map((ind, index) => (
                  <article
                    key={ind.id}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/[0.06]"
                  >
                    {/* Top accent */}
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Card header */}
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/15 bg-amber-500/10 text-amber-700 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                          <Building2 className="h-6 w-6" aria-hidden="true" />
                        </div>

                        <span
                          aria-hidden="true"
                          className="pt-1 font-mono text-xs font-semibold tracking-widest text-muted-foreground/50"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Category */}
                      <div className="mb-3">
                        <span className="inline-flex max-w-full rounded-md bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          {ind.category}
                        </span>
                      </div>

                      {/* Industry title */}
                      <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400 sm:text-xl">
                        <Link
                          to={`/industries/${ind.slug}`}
                          className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 focus-visible:ring-offset-card"
                        >
                          {ind.name}
                        </Link>
                      </h3>

                      {/* Overview */}
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
                        {ind.overview}
                      </p>

                      {/* Operational focus */}
                      <div className="mt-6 flex-1 border-t border-border/70 pt-5">
                        <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-foreground">
                          <Layers
                            className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          Operational Focus
                        </h4>

                        {ind.challenges?.length > 0 ? (
                          <ul className="space-y-2.5">
                            {ind.challenges.slice(0, 2).map((challenge, idx) => (
                              <li
                                key={`${ind.id}-challenge-${idx}`}
                                className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                              >
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                                  aria-hidden="true"
                                />
                                <span>{challenge}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-6 text-muted-foreground">
                            Explore this industry to discuss its workflows and
                            software requirements.
                          </p>
                        )}
                      </div>

                      {/* Case study information, only when available */}
                      {ind.verifiedCaseStudies?.length > 0 && (
                        <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-border/70 bg-muted/40 px-3 py-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium text-muted-foreground">
                            {ind.verifiedCaseStudies.length}{" "}
                            {ind.verifiedCaseStudies.length === 1
                              ? "Case Study"
                              : "Case Studies"}
                          </span>
                        </div>
                      )}

                      {/* CTA */}
                      <div className="mt-6 border-t border-border/70 pt-4">
                        <Button
                          asChild
                          variant="ghost"
                          className="h-10 w-full justify-between px-2 font-semibold text-foreground transition-colors hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400"
                        >
                          <Link
                            to={`/industries/${ind.slug}`}
                            aria-label={`Explore software solutions for ${ind.name}`}
                          >
                            <span>Explore Industry</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
                <Building2
                  className="mx-auto h-10 w-10 text-muted-foreground"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Industry Information Coming Soon
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Contact our team to discuss your sector and software requirements.
                </p>
                <Button asChild className="mt-6 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-400">
                  <Link to="/get-a-quote">
                    Discuss Your Requirements
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-500/[0.08] blur-3xl"
              />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-2">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Sector-Specific Requirements
                  </p>

                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    Your workflows are unique. Your software can be, too.
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    Tell us about your operational challenges, existing systems,
                    and business goals to explore an appropriate software approach.
                  </p>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="h-12 shrink-0 bg-amber-500 px-6 font-bold text-[#071A3D] shadow-sm hover:bg-amber-400"
                >
                  <Link to="/get-a-quote">
                    Discuss Your Industry
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. PORTFOLIO */}
        <section
          aria-labelledby="portfolio-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-background py-20 sm:py-24 lg:py-28"
        >
          {/* Background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-amber-500/[0.06] blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.04] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8 lg:space-y-14">
            {/* Section heading */}
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="max-w-3xl space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Project Portfolio</span>
                </div>

                <h2
                  id="portfolio-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Explore Our{" "}
                  <span className="text-amber-600 dark:text-amber-400">
                    Digital Work
                  </span>
                  {" "}in Practice
                </h2>

                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Discover projects represented in the ADYANTA portfolio,
                  including public-sector, municipal, and commercial systems.
                  Explore project context, technology details, and available
                  live-domain links to understand each implementation.
                </p>
              </div>

              {/* Portfolio summary and CTA */}
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end xl:flex-row">
                <div className="rounded-xl border border-border/80 bg-card px-5 py-3">
                  <p className="text-xs text-muted-foreground">
                    Portfolio entries
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-foreground">
                    {VERIFIED_PORTFOLIO.length}
                  </p>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-amber-500 px-5 font-bold text-[#071A3D] shadow-sm hover:bg-amber-400"
                >
                  <Link
                    to="/portfolio"
                    aria-label="Explore all ADYANTA portfolio projects"
                  >
                    Explore Full Portfolio
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Portfolio cards */}
            {VERIFIED_PORTFOLIO.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
                {VERIFIED_PORTFOLIO.map((item, index) => (
                  <article
                    key={item.id}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/[0.06]"
                  >
                    {/* Top accent */}
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Card metadata */}
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex max-w-full rounded-md bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          {item.category}
                        </span>

                        <span
                          aria-label={
                            item.liveUrl
                              ? "Live domain link available"
                              : "Live domain link not provided"
                          }
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                            item.liveUrl
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-muted-foreground"
                          }`}
                        >
                          {item.liveUrl ? (
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <ShieldCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                          {item.liveUrl ? "Live Link Available" : "Project Details"}
                        </span>
                      </div>

                      {/* Project title */}
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/15 bg-amber-500/10 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                            <Layers className="h-5 w-5" aria-hidden="true" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <span
                              aria-hidden="true"
                              className="mb-1 block font-mono text-[10px] font-semibold tracking-widest text-muted-foreground/60"
                            >
                              PROJECT {String(index + 1).padStart(2, "0")}
                            </span>

                            <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400 sm:text-xl">
                              <Link
                                to={`/portfolio/${item.slug}`}
                                className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 focus-visible:ring-offset-card"
                                aria-label={`View ${item.name} portfolio case study`}
                              >
                                {item.name}
                              </Link>
                            </h3>
                          </div>
                        </div>

                        {/* Client */}
                        <div className="rounded-lg border border-border/70 bg-muted/30 px-3 py-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                            Client / Organization
                          </p>
                          <p className="mt-1 break-words text-sm font-medium text-foreground">
                            {item.client}
                          </p>
                        </div>

                        {/* Summary */}
                        <p className="line-clamp-4 text-sm leading-7 text-muted-foreground">
                          {item.shortSummary}
                        </p>
                      </div>

                      {/* Technology tags */}
                      <div className="mt-6 flex-1 border-t border-border/70 pt-5">
                        <div className="mb-3 flex items-center gap-2">
                          <Cpu
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
                            Technology Stack
                          </h4>
                        </div>

                        {item.technologies?.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.slice(0, 4).map((tech, idx) => (
                              <span
                                key={`${item.id}-tech-${idx}`}
                                className="max-w-full break-words rounded-md border border-border/70 bg-muted/50 px-2.5 py-1.5 font-mono text-[10px] leading-4 text-muted-foreground transition-colors group-hover:border-amber-500/20"
                              >
                                {tech}
                              </span>
                            ))}

                            {item.technologies.length > 4 && (
                              <span className="rounded-md border border-border/70 px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                                +{item.technologies.length - 4} more
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            Technology details available on the project page.
                          </p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-6 flex flex-col gap-3 border-t border-border/70 pt-5">
                        <Button
                          asChild
                          className="h-11 w-full justify-between bg-amber-500 px-4 font-semibold text-[#071A3D] hover:bg-amber-400"
                        >
                          <Link
                            to={`/portfolio/${item.slug}`}
                            aria-label={`Read the ${item.name} case study and project details`}
                          >
                            <span>View Case Study</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>

                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-amber-500/40 hover:bg-amber-500/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                            aria-label={`Open the live domain for ${item.name} in a new tab`}
                          >
                            <span>Visit Live Domain</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
                <Layers
                  className="mx-auto h-10 w-10 text-muted-foreground"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Portfolio Details Coming Soon
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Contact our team to discuss your project requirements and
                  explore suitable technology approaches.
                </p>
                <Button
                  asChild
                  className="mt-6 bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-400"
                >
                  <Link to="/get-a-quote">
                    Discuss Your Project
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-500/[0.08] blur-3xl"
              />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-2">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Your Next Project
                  </p>

                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    Have a project with similar challenges?
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    Share your goals, existing infrastructure, and technical
                    requirements to discuss a suitable digital solution with
                    the ADYANTA team.
                  </p>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="h-12 shrink-0 bg-amber-500 px-6 font-bold text-[#071A3D] shadow-sm hover:bg-amber-400"
                >
                  <Link to="/get-a-quote">
                    Start a Project Discussion
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 9. TECHNOLOGY */}
        <section
          aria-labelledby="technology-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-muted/30 py-20 md:py-28"
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="mx-auto max-w-3xl space-y-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Technology & Engineering</span>
              </div>

              <h2
                id="technology-heading"
                className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                The Technology Behind{" "}
                <span className="text-amber-500">Smarter Solutions</span>
              </h2>

              <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                We select technologies around your business requirements, integration
                needs and long-term maintainability—from web applications and backend
                systems to mobile experiences, infrastructure and security.
              </p>
            </div>

            {/* Technology categories */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {/* Backend & Data */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-amber-500/5 transition-colors group-hover:bg-amber-500/10"
                />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Server className="h-6 w-6" />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">
                  01 / Core Systems
                </p>

                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  Backend &amp; Data
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Build reliable application foundations, structured data systems,
                  APIs and background processing workflows.
                </p>

                <div className="mt-5 flex flex-wrap gap-2" aria-label="Backend technologies">
                  {[
                    "Laravel",
                    "PHP",
                    "PostgreSQL",
                    "MySQL",
                    "Redis",
                    "Docker",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <Link
                    to="/technology"
                    aria-label="Explore backend and data architecture"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Backend architecture
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              {/* Frontend & Web */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-amber-500/5 transition-colors group-hover:bg-amber-500/10"
                />

                <div
                  aria-hidden="true"
                  className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                >
                  <Code2 className="h-6 w-6" />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">
                  02 / Digital Experiences
                </p>

                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  Frontend &amp; Web
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Create responsive, accessible interfaces with maintainable
                  components and modern frontend engineering practices.
                </p>

                <div className="mt-5 flex flex-wrap gap-2" aria-label="Frontend technologies">
                  {["React", "TypeScript", "Tailwind CSS", "Vite", "REST APIs"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>

                <div className="mt-auto pt-7">
                  <Link
                    to="/web-development"
                    aria-label="Explore web development services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Web engineering
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              {/* Mobile & Hybrid */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-amber-500/5 transition-colors group-hover:bg-amber-500/10"
                />

                <div
                  aria-hidden="true"
                  className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                >
                  <Smartphone className="h-6 w-6" />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">
                  03 / Mobile Solutions
                </p>

                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  Mobile &amp; Hybrid
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Develop mobile experiences with device integrations, offline-aware
                  workflows and connected application services.
                </p>

                <div className="mt-5 flex flex-wrap gap-2" aria-label="Mobile technologies">
                  {[
                    "React Native",
                    "Expo",
                    "SQLite",
                    "Offline Workflows",
                    "Integrations",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <Link
                    to="/mobile-app-development"
                    aria-label="Explore mobile application development"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Mobile development
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              {/* Security & Cloud */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-amber-500/5 transition-colors group-hover:bg-amber-500/10"
                />

                <div
                  aria-hidden="true"
                  className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                >
                  <Lock className="h-6 w-6" />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">
                  04 / Infrastructure
                </p>

                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  Security &amp; Cloud
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Support secure deployments through infrastructure hardening,
                  server configuration and deployment automation.
                </p>

                <div className="mt-5 flex flex-wrap gap-2" aria-label="Infrastructure technologies">
                  {[
                    "Linux",
                    "Nginx",
                    "Deployment",
                    "App Security",
                    "Cloud Architecture",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <Link
                    to="/cybersecurity"
                    aria-label="Explore cybersecurity services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    Security solutions
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </div>

            {/* Engineering principles banner */}
            <div className="relative overflow-hidden rounded-3xl bg-[#071A3D] px-6 py-8 text-white shadow-xl shadow-slate-950/10 sm:px-9 sm:py-10 lg:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-amber-400/20"
              />

              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Engineering Principles
                  </div>

                  <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                    Technology should solve problems—not create complexity.
                  </h3>

                  <p className="text-sm leading-7 text-slate-300 sm:text-base">
                    We align architecture, usability, integration and security
                    considerations with each project's goals, existing systems and
                    operational requirements.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    to="/technology"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-amber-400/60 hover:bg-white/5"
                  >
                    Explore Our Technology
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/get-a-quote"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-[#071A3D] transition-colors hover:bg-amber-400"
                  >
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. METHODOLOGY */}
        <section
          aria-labelledby="methodology-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-background py-20 md:py-28"
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/5 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
            {/* Heading */}
            <div className="mx-auto max-w-3xl space-y-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                <Workflow className="h-4 w-4" aria-hidden="true" />
                <span>Our Delivery Framework</span>
              </div>

              <h2
                id="methodology-heading"
                className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                From Business Challenge to{" "}
                <span className="text-amber-500">Production-Ready Software</span>
              </h2>

              <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                A structured five-stage delivery cycle designed to align business
                requirements, engineering decisions, quality verification and
                deployment planning.
              </p>
            </div>

            {/* Process timeline */}
            <div className="relative">
              {/* Desktop connector */}
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gradient-to-r from-amber-500/20 via-amber-500 to-amber-500/20 lg:block"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                {[
                  {
                    number: "01",
                    title: "Discovery & Blueprinting",
                    subtitle: "Understand",
                    description:
                      "Map operational workflows, business rules, regulatory requirements and database relationships before implementation.",
                    icon: Compass,
                    deliverables: [
                      "Requirements mapping",
                      "Workflow definition",
                      "Data relationship review",
                    ],
                  },
                  {
                    number: "02",
                    title: "Architecture & Security",
                    subtitle: "Design",
                    description:
                      "Define application boundaries, database models, API contracts, role structures and appropriate security controls.",
                    icon: ShieldCheck,
                    deliverables: [
                      "System architecture",
                      "API and data design",
                      "Security considerations",
                    ],
                  },
                  {
                    number: "03",
                    title: "Agile Engineering",
                    subtitle: "Build",
                    description:
                      "Develop iteratively through engineering reviews, staging demonstrations and ongoing stakeholder feedback.",
                    icon: Code2,
                    deliverables: [
                      "Incremental development",
                      "Code review cycles",
                      "Staging demonstrations",
                    ],
                  },
                  {
                    number: "04",
                    title: "Quality Verification",
                    subtitle: "Validate",
                    description:
                      "Verify functionality, regression behaviour, performance, security considerations and cross-browser compatibility.",
                    icon: CheckCircle2,
                    deliverables: [
                      "Regression testing",
                      "Performance checks",
                      "Release readiness review",
                    ],
                  },
                  {
                    number: "05",
                    title: "Deployment & Scale",
                    subtitle: "Deliver",
                    description:
                      "Plan deployment, prepare documentation, support knowledge transfer and consider ongoing maintenance and future growth.",
                    icon: Server,
                    deliverables: [
                      "Deployment planning",
                      "Documentation handover",
                      "Maintenance planning",
                    ],
                  },
                ].map((step) => {
                  const StepIcon = step.icon;

                  return (
                    <article
                      key={step.number}
                      className="group relative flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5"
                    >
                      {/* Step number and icon */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/25 bg-background font-mono text-xl font-bold text-amber-500 shadow-sm transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D]"
                          aria-label={`Stage ${step.number}`}
                        >
                          {step.number}
                        </span>

                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-colors group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400"
                          aria-hidden="true"
                        >
                          <StepIcon className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-600 dark:text-amber-400">
                          {step.subtitle}
                        </p>

                        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground">
                          {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-border/70 pt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground/70">
                          Key activities
                        </p>

                        <ul className="space-y-2.5">
                          {step.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-auto pt-6"
                      >
                        <div className="h-1 w-10 rounded-full bg-amber-500/30 transition-all duration-300 group-hover:w-full group-hover:bg-amber-500" />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Delivery principles */}
            <div className="grid gap-6 rounded-3xl border border-border/80 bg-muted/30 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-600 dark:text-amber-400">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Built Around Your Requirements</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Clear stages. Thoughtful engineering. Measurable objectives.
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  Every project has different constraints. Scope, milestones,
                  validation activities and handover expectations should be aligned
                  with your operational needs before delivery begins.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  to="/get-a-quote"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#071A3D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0D2A59] dark:bg-amber-500 dark:text-[#071A3D] dark:hover:bg-amber-400"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/50 hover:bg-amber-500/5"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 11. WHY ADYANTA */}
        <section
          aria-labelledby="why-adyanta-heading"
          className="relative isolate overflow-hidden border-b border-amber-500/20 bg-[#071A3D] py-20 text-white md:py-28"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:48px_48px]" />
          </div>

          <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left content */}
              <div className="space-y-7 lg:sticky lg:top-24 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Why Choose ADYANTA</span>
                </div>

                <div className="space-y-5">
                  <h2
                    id="why-adyanta-heading"
                    className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                  >
                    Engineering Solutions With{" "}
                    <span className="text-amber-400">Clarity, Control &amp; Purpose</span>
                  </h2>

                  <p className="text-base leading-7 text-slate-300">
                    From business-critical workflows to civic and enterprise
                    applications, ADYANTA focuses on practical software engineering,
                    transparent delivery, documented architecture and maintainable
                    solutions aligned with organizational requirements.
                  </p>
                </div>

                {/* Principles */}
                <div className="space-y-4 border-t border-white/10 pt-6">
                  {[
                    "Requirements-led engineering decisions",
                    "Documented and maintainable solutions",
                    "Project scope and deliverables agreed upfront",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>

                      <p className="text-sm leading-6 text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    size="lg"
                    className="min-h-12 bg-amber-500 px-6 font-bold text-[#071A3D] shadow-lg shadow-amber-950/20 transition-all hover:-translate-y-0.5 hover:bg-amber-400"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label="Start a technical consultation with ADYANTA"
                    >
                      Discuss Your Project
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-12 border-white/20 bg-white/5 px-6 font-semibold text-white hover:border-amber-500/50 hover:bg-white/10 hover:text-white"
                  >
                    <Link to="/portfolio">
                      Explore Our Portfolio
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>

                <p className="text-xs leading-5 text-slate-400">
                  Project scope, ownership terms, security requirements and delivery
                  milestones are confirmed according to the agreed engagement.
                </p>
              </div>

              {/* Right benefit cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    number: "01",
                    title: "Source Code & IP Ownership",
                    text: "Source code access, intellectual property ownership, migration files and technical handover are defined according to the project agreement.",
                    icon: FileCheck,
                    tag: "Ownership & Handover",
                  },
                  {
                    number: "02",
                    title: "Civic & Public-Sector Workflows",
                    text: "Our portfolio includes civic and municipal-oriented workflows involving approvals, citizen-facing services and government-oriented applications.",
                    icon: Building2,
                    tag: "Domain Understanding",
                  },
                  {
                    number: "03",
                    title: "Direct Engineering Collaboration",
                    text: "Collaborate with the ADYANTA engineering team on requirements, implementation decisions, review cycles and agreed technical deliverables.",
                    icon: Workflow,
                    tag: "Team Collaboration",
                  },
                  {
                    number: "04",
                    title: "Security-Aware Architecture",
                    text: "Consider access controls, application security, deployment requirements and infrastructure hardening as part of solution design.",
                    icon: ShieldCheck,
                    tag: "Security Considerations",
                  },
                ].map((item) => {
                  const BenefitIcon = item.icon;

                  return (
                    <article
                      key={item.number}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/[0.075] hover:shadow-xl hover:shadow-black/10 sm:p-7"
                    >
                      {/* Card accent */}
                      <div
                        aria-hidden="true"
                        className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-amber-500/[0.045] transition-colors group-hover:bg-amber-500/10"
                      />

                      <div className="relative flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D]">
                          <BenefitIcon className="h-6 w-6" aria-hidden="true" />
                        </div>

                        <span
                          aria-hidden="true"
                          className="font-mono text-sm font-bold tracking-wider text-white/30 transition-colors group-hover:text-amber-400"
                        >
                          {item.number}
                        </span>
                      </div>

                      <div className="mt-6 flex-1 space-y-3">
                        <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="text-sm leading-7 text-slate-300">
                          {item.text}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-amber-400"
                          />
                          {item.tag}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Bottom conversion banner */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-r from-amber-500/10 via-white/[0.035] to-transparent p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-32 w-32 rounded-full bg-amber-500/10 blur-2xl"
              />

              <div className="relative max-w-2xl space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                  Have a Project in Mind?
                </p>

                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Let&apos;s define the right technical approach for your business.
                </h3>

                <p className="text-sm leading-6 text-slate-300">
                  Share your goals, existing systems and key challenges to begin a
                  focused project discussion.
                </p>
              </div>

              <div className="relative mt-6 shrink-0 lg:mt-0">
                <Button
                  asChild
                  size="lg"
                  className="min-h-12 w-full bg-amber-500 px-6 font-bold text-[#071A3D] hover:bg-amber-400 sm:w-auto"
                >
                  <Link to="/get-a-quote">
                    Start a Conversation
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 12. DELIVERY REACH */}
        <section
          aria-labelledby="reach-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-background py-20 md:py-28"
        >
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Where We Deliver</span>
                </div>

                <h2
                  id="reach-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Local Expertise.{" "}
                  <span className="text-amber-500">Wider Possibilities.</span>
                  <span className="mt-1 block">Software Delivery Beyond Borders</span>
                </h2>

                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Based in Navi Mumbai, ADYANTA supports software engineering
                  engagements through local collaboration, India-wide remote delivery
                  and distributed project coordination for international clients.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <Button
                  asChild
                  size="lg"
                  className="min-h-11 bg-[#071A3D] font-semibold text-white hover:bg-[#0D2A59] dark:bg-amber-500 dark:text-[#071A3D] dark:hover:bg-amber-400"
                >
                  <Link
                    to="/locations"
                    aria-label="Browse ADYANTA locations and delivery coverage"
                  >
                    Browse Locations
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg" className="min-h-11">
                  <Link to="/get-a-quote">
                    Discuss Your Requirements
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Reach overview */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Regional hub */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-amber-500/[0.07] transition-colors group-hover:bg-amber-500/15"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-amber-600 dark:text-amber-400">
                    Regional Headquarters
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold text-foreground sm:text-2xl">
                  Navi Mumbai &amp; Maharashtra
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  Our corporate base is in Kamothe, Sector 34, Navi Mumbai. Local
                  engagement can support projects across the Mumbai Metropolitan Region
                  and Maharashtra, subject to project requirements.
                </p>

                <div className="mt-6 rounded-xl border border-border/70 bg-muted/40 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-amber-600 dark:text-amber-400">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Corporate Base
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Kamothe, Sector 34, Navi Mumbai, Maharashtra, India
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/locations"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  View location details
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>

              {/* National reach */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-blue-500/[0.045] transition-colors group-hover:bg-blue-500/10"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                    National Delivery
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold text-foreground sm:text-2xl">
                  Across India
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  Remote and hybrid collaboration for businesses, institutions,
                  enterprises and public-sector projects, coordinated around agreed
                  communication, milestones and delivery requirements.
                </p>

                <div className="mt-6 rounded-xl border border-border/70 bg-muted/40 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-amber-600 dark:text-amber-400">
                      <Workflow className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Flexible Collaboration
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Remote coordination and hybrid engagement where appropriate
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Explore our services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>

              {/* International reach */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-violet-500/[0.045] transition-colors group-hover:bg-violet-500/10"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                    International
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold text-foreground sm:text-2xl">
                  Global Collaboration
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  Distributed collaboration for custom software, B2B portals, SaaS
                  platforms and business applications, subject to project scope,
                  communication needs and delivery arrangements.
                </p>

                <div className="mt-6 rounded-xl border border-border/70 bg-muted/40 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-amber-600 dark:text-amber-400">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Distributed Delivery
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Project communication and milestones aligned across teams
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/get-a-quote"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Discuss an international project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </div>

            {/* Bottom banner */}
            <div className="relative overflow-hidden rounded-3xl bg-[#071A3D] p-6 text-white shadow-xl shadow-slate-950/10 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-amber-400/20"
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-400">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span>Let&apos;s Connect</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                    Your location shouldn&apos;t limit your next software project.
                  </h3>

                  <p className="text-sm leading-7 text-slate-300 sm:text-base">
                    Tell us where you operate, what you need to build and how your
                    team works. We can discuss a delivery approach that fits your
                    project.
                  </p>
                </div>

                <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="min-h-12 bg-amber-500 px-6 font-bold text-[#071A3D] hover:bg-amber-400"
                  >
                    <Link to="/get-a-quote">
                      Discuss Your Project
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-12 border-white/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link to="/locations">View Locations</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 13. AI CHATBOT */}
        <section
          id="ai-chatbot-teaser"
          aria-labelledby="chatbot-heading"
          className="relative isolate overflow-hidden border-b border-border/40 bg-muted/30 py-20 md:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-card shadow-xl shadow-slate-950/5">
              {/* Hero panel */}
              <div className="relative overflow-hidden bg-[#071A3D] px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-8 h-44 w-44 rounded-full border border-amber-400/20"
                />

                <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div className="max-w-2xl space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-300">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Interactive AI Assistant</span>
                    </div>

                    <h2
                      id="chatbot-heading"
                      className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                      Have a Question?
                      <span className="mt-1 block text-amber-400">
                        Start With Our AI Assistant.
                      </span>
                    </h2>

                    <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                      Explore ADYANTA's services, technology capabilities, portfolio
                      information and consultation options. Choose a suggested
                      question to start a conversation with the website assistant.
                    </p>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                        <CheckCircle2
                          className="h-4 w-4 text-amber-400"
                          aria-hidden="true"
                        />
                        Service discovery
                      </span>

                      <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                        <CheckCircle2
                          className="h-4 w-4 text-amber-400"
                          aria-hidden="true"
                        />
                        Technology questions
                      </span>

                      <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                        <CheckCircle2
                          className="h-4 w-4 text-amber-400"
                          aria-hidden="true"
                        />
                        Project enquiries
                      </span>
                    </div>
                  </div>

                  {/* Assistant visual */}
                  <div className="flex items-center justify-center lg:pr-4">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-amber-400/30 bg-white/[0.04] sm:h-40 sm:w-40">
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 rounded-full border border-dashed border-amber-400/30"
                      />

                      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-500 text-[#071A3D] shadow-lg shadow-amber-500/20 sm:h-24 sm:w-24">
                        <Sparkles className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true" />
                      </div>

                      <span className="absolute right-1 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/30 bg-[#0D2A59] text-amber-300">
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      </span>

                      <span className="absolute bottom-4 left-0 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#0D2A59] text-white">
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive prompts */}
              <div className="space-y-7 p-6 sm:p-9 lg:p-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-600 dark:text-amber-400">
                      Suggested Questions
                    </p>

                    <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      What would you like to know?
                    </h3>

                    <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                      Select a question below to open the assistant with your prompt.
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Quick-start prompts
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {[
                    {
                      number: "01",
                      category: "Portfolio",
                      prompt: "Show me all verified municipal portals built by ADYANTA.",
                      icon: Building2,
                    },
                    {
                      number: "02",
                      category: "Office & Location",
                      prompt: "Where is your physical office located in Navi Mumbai?",
                      icon: MapPin,
                    },
                    {
                      number: "03",
                      category: "Engineering",
                      prompt: "How do you engineer custom Laravel platforms?",
                      icon: Code2,
                    },
                  ].map((item) => {
                    const PromptIcon = item.icon;

                    return (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() => {
                          window.dispatchEvent(
                            new CustomEvent("open-ai-chatbot", {
                              detail: { prompt: item.prompt },
                            }),
                          );
                        }}
                        className="group flex h-full min-h-40 flex-col rounded-2xl border border-border bg-background p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-amber-500/[0.035] hover:shadow-lg hover:shadow-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        aria-label={`Ask the AI assistant: ${item.prompt}`}
                      >
                        <div className="flex w-full items-center justify-between gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-[#071A3D] dark:text-amber-400">
                            <PromptIcon className="h-5 w-5" aria-hidden="true" />
                          </span>

                          <span className="font-mono text-xs font-semibold text-muted-foreground/70">
                            {item.number}
                          </span>
                        </div>

                        <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">
                          {item.category}
                        </span>

                        <span className="mt-2 flex-1 text-sm font-semibold leading-6 text-foreground">
                          {item.prompt}
                        </span>

                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          Ask assistant
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Contact alternative */}
                <div className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold text-foreground">
                        Prefer to speak with our team?
                      </h3>

                      <p className="text-sm leading-6 text-muted-foreground">
                        Connect through WhatsApp or share your project requirements
                        through our consultation page.
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                    <Button
                      asChild
                      className="min-h-10 bg-emerald-600 font-semibold text-white hover:bg-emerald-700"
                    >
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Connect with ADYANTA Technologies on WhatsApp (opens in a new tab)"
                      >
                        <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                        WhatsApp Us
                        <ExternalLink className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>

                    <Button asChild variant="outline" className="min-h-10">
                      <Link to="/get-a-quote">
                        Project Enquiry
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 14. INSIGHTS */}
        <section
          aria-labelledby="insights-heading"
          className="relative overflow-hidden border-b border-border/40 bg-background py-20 md:py-28"
        >
          {/* Subtle background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-amber-500/[0.06] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-500/[0.04] blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                  <FileCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Engineering Perspectives</span>
                </div>

                <h2
                  id="insights-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Technical Insights
                  <span className="block text-amber-600 dark:text-amber-400">
                    &amp; Field Notes
                  </span>
                </h2>

                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Explore practical perspectives on software engineering, AI
                  adoption, system architecture, cybersecurity and digital
                  transformation from ADYANTA.
                </p>
              </div>

              <Button
                asChild
                variant="outline"
                className="group h-11 shrink-0 rounded-xl border-border bg-background px-5 transition-all hover:border-amber-500/50 hover:bg-amber-500/5"
              >
                <Link
                  to="/insights"
                  aria-label="Explore all ADYANTA technical insights and engineering articles"
                >
                  Explore All Insights
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            {/* Article cards */}
            {INSIGHTS_ARTICLES.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {INSIGHTS_ARTICLES.slice(0, 3).map((article, index) => (
                  <article
                    key={article.id}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-950/[0.05]"
                  >
                    {/* Top accent */}
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      {/* Article metadata */}
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex max-w-full items-center rounded-md border border-amber-500/20 bg-amber-500/[0.08] px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                          {article.category}
                        </span>

                        <span className="shrink-0 font-mono text-xs text-muted-foreground">
                          {article.readTime}
                        </span>
                      </div>

                      {/* Article number */}
                      <div
                        aria-hidden="true"
                        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-muted/60 font-display text-sm font-bold text-muted-foreground transition-colors group-hover:border-amber-500/30 group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      {/* Article content */}
                      <div className="flex-1 space-y-3">
                        <h3 className="font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                          <Link
                            to={`/insights/${article.slug}`}
                            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4"
                            aria-label={`Read article: ${article.title}`}
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="line-clamp-4 text-sm leading-7 text-muted-foreground">
                          {article.summary}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                        <time
                          dateTime={article.publishedDate}
                          className="text-xs font-medium text-muted-foreground"
                        >
                          {article.publishedDate}
                        </time>

                        <Link
                          to={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-foreground outline-none transition-colors hover:text-amber-600 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 dark:hover:text-amber-400"
                          aria-label={`Read the full article: ${article.title}`}
                        >
                          Read Article
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <FileCheck className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  New Insights Are on the Way
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  We are preparing technical perspectives and engineering
                  resources. Visit our insights page to explore available content.
                </p>

                <Button asChild variant="outline" className="mt-6 rounded-xl">
                  <Link to="/insights">
                    Explore Insights
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#071A3D] px-6 py-8 text-white sm:px-9 md:flex md:items-center md:justify-between md:gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-10 h-36 w-36 rounded-full border border-amber-400/20"
              />

              <div className="relative max-w-2xl space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  Keep Exploring
                </p>

                <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                  Looking for a practical solution to your technology challenge?
                </h3>

                <p className="text-sm leading-6 text-slate-300">
                  Discuss your requirements with our team and explore an approach
                  aligned with your business goals.
                </p>
              </div>

              <div className="relative mt-6 shrink-0 md:mt-0">
                <Button
                  asChild
                  className="h-11 w-full rounded-xl bg-amber-500 px-5 font-bold text-[#071A3D] hover:bg-amber-400 sm:w-auto"
                >
                  <Link to="/get-a-quote">
                    Discuss Your Project
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 15. FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="relative overflow-hidden border-b border-border/40 bg-muted/20 py-20 md:py-28"
        >
          {/* Subtle background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-500/[0.04] blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Clarity &amp; Governance</span>
              </div>

              <h2
                id="faq-heading"
                className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Frequently Asked
                <span className="block text-amber-600 dark:text-amber-400">
                  Questions
                </span>
              </h2>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                Find answers about our software services, technology capabilities,
                project delivery, engagement process and engineering approach.
              </p>
            </div>

            {/* FAQ accordion */}
            {FAQ_ITEMS.length > 0 ? (
              <Accordion
                type="single"
                collapsible
                className="w-full space-y-3"
              >
                {FAQ_ITEMS.map((faq, idx) => (
                  <AccordionItem
                    key={faq.id}
                    value={`faq-${idx}`}
                    className="group overflow-hidden rounded-2xl border border-border/70 bg-card px-5 shadow-sm transition-all duration-200 hover:border-amber-500/30 hover:shadow-md data-[state=open]:border-amber-500/40 data-[state=open]:shadow-lg sm:px-6"
                  >
                    <AccordionTrigger className="gap-4 py-5 text-left font-display text-sm font-semibold leading-6 text-foreground hover:text-amber-700 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:hover:text-amber-400 sm:text-base [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&[data-state=open]>svg]:text-amber-600 dark:[&[data-state=open]>svg]:text-amber-400">
                      <span className="flex min-w-0 items-start gap-3 sm:gap-4">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 font-mono text-xs font-bold text-amber-700 transition-colors group-data-[state=open]:bg-amber-500 group-data-[state=open]:text-[#071A3D] dark:text-amber-400 dark:group-data-[state=open]:text-[#071A3D]"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <span>{faq.question}</span>
                      </span>
                    </AccordionTrigger>

                    <AccordionContent className="pb-5 pl-10 pr-2 text-sm leading-7 text-muted-foreground sm:pl-11 sm:pr-4">
                      <div className="border-l-2 border-amber-500/30 pl-4">
                        {faq.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center">
                <ShieldCheck
                  className="mx-auto h-8 w-8 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Have a Question?
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Contact our team for information about services, project
                  requirements and engagement options.
                </p>
              </div>
            )}

            {/* Contact CTA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#071A3D] p-6 text-white sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-8 h-32 w-32 rounded-full border border-amber-400/20"
              />

              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                    Need More Clarity?
                  </p>

                  <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                    Let&apos;s discuss your technology requirements.
                  </h3>

                  <p className="text-sm leading-6 text-slate-300">
                    Connect with the ADYANTA team to discuss your software,
                    enterprise or municipal project requirements.
                  </p>
                </div>

                <Button
                  asChild
                  className="relative h-11 shrink-0 rounded-xl bg-amber-500 px-5 font-bold text-[#071A3D] hover:bg-amber-400"
                >
                  <Link
                    to="/contact"
                    aria-label="Contact ADYANTA Technologies to discuss your project requirements"
                  >
                    Talk to Our Team
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 16. FINAL CTA */}
        <section
          aria-labelledby="final-cta-heading"
          className="relative isolate overflow-hidden border-b border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#040F24] py-20 text-white sm:py-24 lg:py-28"
        >
          {/* Decorative background elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
          />

          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-10 shadow-2xl shadow-black/20 backdrop-blur-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              {/* Top accent */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-0 h-1 w-32 -translate-x-1/2 rounded-b-full bg-gradient-to-r from-amber-400 to-amber-600"
              />

              <div className="mx-auto max-w-3xl space-y-7 text-center">
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 sm:text-xs">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Ready for Software Engineering?</span>
                </div>

                {/* Heading */}
                <h2
                  id="final-cta-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
                >
                  Build Smarter.
                  <span className="block text-amber-400">
                    Transform Faster.
                  </span>
                  <span className="block">Scale Further.</span>
                </h2>

                {/* Supporting copy */}
                <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
                  From e-governance platforms and enterprise applications to ERP
                  migration, B2B portals, mobile apps, cloud infrastructure and AI
                  automation, let&apos;s explore the right technology solution for
                  your business.
                </p>

                {/* Primary CTA */}
                <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="group h-12 rounded-xl bg-amber-500 px-6 font-bold text-[#071A3D] shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-amber-500/30 sm:px-8"
                  >
                    <Link
                      to="/get-a-quote"
                      aria-label="Request a detailed software project quote from ADYANTA Technologies"
                    >
                      Request a Project Quote
                      <ArrowRight
                        className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  {/* WhatsApp CTA */}
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 text-sm font-bold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
                    aria-label={`Start a WhatsApp conversation with ADYANTA Technologies at ${COMPANY_PHONE}`}
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Us
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </div>

                {/* Direct contact */}
                <div className="flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-6 sm:flex-row sm:gap-5">
                  <span className="text-xs text-slate-400">
                    Prefer speaking directly?
                  </span>

                  <a
                    href="tel:+919004763926"
                    className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-white transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#071A3D]"
                    aria-label={`Call ADYANTA Technologies at ${COMPANY_PHONE}`}
                  >
                    <Phone
                      className="h-4 w-4 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_PHONE}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 17. LOCATION + CONTACT */}
        <section
          aria-labelledby="location-heading"
          className="relative overflow-hidden bg-background py-20 md:py-28"
        >
          {/* Background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-amber-500/[0.05] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-500/[0.04] blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Corporate Headquarters</span>
              </div>

              <h2
                id="location-heading"
                className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Let&apos;s Connect in
                <span className="block text-amber-600 dark:text-amber-400">
                  Navi Mumbai
                </span>
              </h2>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                Have a software, enterprise or digital transformation requirement?
                Connect with ADYANTA Technologies to discuss your project and
                explore the next steps.
              </p>
            </div>

            {/* Location and consultation form */}
            <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
              {/* Location card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg lg:col-span-7">
                {/* Address header */}
                <div className="flex flex-col gap-4 border-b border-border/70 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display text-base font-bold text-foreground">
                        ADYANTA Technologies Pvt. Ltd.
                      </h3>

                      <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                        {COMPANY_ADDRESS}
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Mansarover%20Complex%2C%20Kamothe%2C%20Sector-34%2C%20Navi%20Mumbai%2C%20Maharashtra%2C%20India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400 sm:self-center"
                    aria-label="Search for ADYANTA Technologies location on Google Maps"
                  >
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Map */}
                <div className="relative min-h-[300px] flex-1 bg-muted sm:min-h-[380px]">
                  <iframe
                    title="Map search for ADYANTA Technologies in Kamothe, Navi Mumbai"
                    src="https://maps.google.com/maps?q=Mansarover%20Complex%2C%20Kamothe%2C%20Sector-34%2C%20Navi%20Mumbai%2C%20Maharashtra%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                {/* Contact details */}
                <div className="grid grid-cols-1 gap-4 border-t border-border/70 p-5 sm:grid-cols-2 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground">
                        Call Our Team
                      </p>
                      <a
                        href="tel:+919004763926"
                        className="text-sm font-bold text-foreground transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                        aria-label={`Call ADYANTA Technologies at ${COMPANY_PHONE}`}
                      >
                        {COMPANY_PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground">
                        Business Hours
                      </p>
                      <p className="text-sm font-bold text-foreground">
                        Monday – Saturday
                      </p>
                      <p className="text-xs text-muted-foreground">
                        09:00 AM – 07:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation form */}
              <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-sm sm:p-7 lg:col-span-5 lg:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-500/[0.06] blur-2xl"
                />

                <div className="relative space-y-6">
                  {/* Form heading */}
                  <div className="space-y-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071A3D] text-amber-400">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                        Schedule an Engineering Consultation
                      </h3>

                      <p className="text-sm leading-6 text-muted-foreground">
                        Tell us a little about your requirements so our team can
                        review your enquiry.
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={handleQuickSubmit}
                    className="space-y-4"
                    aria-label="ADYANTA Technologies consultation request form"
                  >
                    {/* Full name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-full-name"
                        className="text-xs font-semibold text-foreground"
                      >
                        Full Name <span className="text-amber-600">*</span>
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
                        className="h-11 rounded-lg text-sm focus-visible:ring-amber-500"
                        required
                        minLength={2}
                        maxLength={100}
                        aria-required="true"
                      />
                    </div>

                    {/* Email and phone */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="min-w-0 space-y-1.5">
                        <label
                          htmlFor="home-email"
                          className="text-xs font-semibold text-foreground"
                        >
                          Email Address <span className="text-amber-600">*</span>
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
                          className="h-11 rounded-lg text-sm focus-visible:ring-amber-500"
                          required
                          maxLength={150}
                          aria-required="true"
                        />
                      </div>

                      <div className="min-w-0 space-y-1.5">
                        <label
                          htmlFor="home-mobile"
                          className="text-xs font-semibold text-foreground"
                        >
                          Mobile / Phone <span className="text-amber-600">*</span>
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
                          className="h-11 rounded-lg text-sm focus-visible:ring-amber-500"
                          required
                          minLength={7}
                          maxLength={20}
                          aria-required="true"
                        />
                      </div>
                    </div>

                    {/* Service */}
                    <div className="space-y-1.5">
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
                        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        {CORE_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Project requirements */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-requirement"
                        className="text-xs font-semibold text-foreground"
                      >
                        Project Scope / Requirements
                      </label>

                      <Textarea
                        id="home-requirement"
                        name="requirement"
                        rows={4}
                        maxLength={2000}
                        placeholder="Briefly describe your project, objectives or expected timeline..."
                        value={quickForm.requirement}
                        onChange={(e) =>
                          setQuickForm({
                            ...quickForm,
                            requirement: e.target.value,
                          })
                        }
                        className="resize-y rounded-lg text-sm leading-6 focus-visible:ring-amber-500"
                      />

                      <p className="text-right text-[11px] text-muted-foreground">
                        {quickForm.requirement.length}/2000 characters
                      </p>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="group h-12 w-full rounded-xl bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/10 transition-all hover:bg-amber-400 hover:shadow-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                      aria-label={
                        submitting
                          ? "Submitting consultation request"
                          : "Submit consultation request"
                      }
                    >
                      {submitting
                        ? "Submitting Request..."
                        : "Submit Consultation Request"}

                      {!submitting && (
                        <ArrowRight
                          className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      )}
                    </Button>
                  </form>

                  {/* Privacy and follow-up note */}
                  <div className="flex items-start gap-2 border-t border-border/70 pt-4">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />

                    <p className="text-xs leading-5 text-muted-foreground">
                      Your details will be used to review your enquiry and follow
                      up about your requirements. Please avoid including passwords
                      or other sensitive information in the form.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;