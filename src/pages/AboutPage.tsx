import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Phone,
  Mail,
  Building2,
  Compass,
  Lock,
  Server,
  Code2,
  Quote,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Handshake,
  BriefcaseBusiness,
  Layers,
  FileCheck,
  MessageSquare,
  Users,
  Target,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { COMPANY_INFO, VERIFIED_PORTFOLIO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const LEADERSHIP = [
  {
    id: "abhishek-g-jha",
    name: "Abhishek G Jha",
    role: "CEO",
    initials: "AJ",
    focus:
      "Executive leadership, software engineering strategy, enterprise technology and long-term digital transformation.",
  },
  {
    id: "priya-abhishek-jha",
    name: "Priya Abhishek Jha",
    role: "CEO",
    initials: "PJ",
    focus:
      "Executive leadership, corporate direction, client engagement and organizational growth at ADYANTA Technologies.",
  },
];

const PARTNERSHIP_MODELS = [
  {
    title: "White-Label Development",
    description:
      "Build software for agencies, consultancies and technology businesses that need a delivery partner working behind their brand.",
    icon: Layers,
    points: [
      "Brand-aligned delivery",
      "Defined project scope and milestones",
      "Documentation and handover",
    ],
  },
  {
    title: "Subcontracting & Project Execution",
    description:
      "Extend your delivery capacity with engineering support for defined modules, complete projects or ongoing development work.",
    icon: Workflow,
    points: [
      "Project-based execution",
      "Milestone-oriented coordination",
      "Flexible engagement scope",
    ],
  },
  {
    title: "Strategic Technology Partnerships",
    description:
      "Explore longer-term collaboration for recurring development, technical implementation, maintenance and digital product delivery.",
    icon: Handshake,
    points: [
      "Recurring delivery opportunities",
      "Shared technical planning",
      "Long-term collaboration",
    ],
  },
  {
    title: "Direct Business & Enterprise Projects",
    description:
      "Discuss custom applications, workflow digitization, integrations and software modernization aligned with business requirements.",
    icon: BriefcaseBusiness,
    points: [
      "Requirement-led discovery",
      "Solution and architecture planning",
      "Implementation and support options",
    ],
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    title: "Security-Conscious Engineering",
    description:
      "Security requirements can include access controls, secure authentication, input validation, audit logging and application security reviews, depending on the project scope.",
    icon: Lock,
    tone: "blue",
  },
  {
    title: "Maintainable Architecture",
    description:
      "Modular application structure, documented APIs, reusable components and clear technical handover help teams maintain and extend software over time.",
    icon: Code2,
    tone: "amber",
  },
  {
    title: "Performance & Infrastructure",
    description:
      "Database optimization, caching, efficient APIs, background processing and infrastructure planning can be considered according to workload and deployment needs.",
    icon: Server,
    tone: "emerald",
  },
];

export const AboutPage: React.FC = () => {
  const portfolioProjects = VERIFIED_PORTFOLIO.slice(0, 6);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const activeProject = portfolioProjects[activeProjectIndex];

  const goToPrevious = () => {
    if (portfolioProjects.length <= 1) return;

    setActiveProjectIndex((current) =>
      current === 0 ? portfolioProjects.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    if (portfolioProjects.length <= 1) return;

    setActiveProjectIndex(
      (current) => (current + 1) % portfolioProjects.length,
    );
  };

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    alternateName: "ADYANTA",
    url: SITE_URL,
    logo: COMPANY_INFO.logo,
    slogan: "FROM ORIGIN TO INFINITY",
    description:
      "ADYANTA Technologies Pvt. Ltd. is a software engineering and digital transformation company based in Kamothe, Navi Mumbai. The company works on custom software, enterprise applications, workflow digitization, AI-enabled applications, integrations and related technology solutions.",
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mansarover Complex, Kamothe, Sector-34",
      addressLocality: "Navi Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    employee: LEADERSHIP.map((person) => ({
      "@type": "Person",
      "@id": `${SITE_URL}/about#${person.id}`,
      name: person.name,
      jobTitle: person.role,
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
    })),
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "Place",
        name: "International markets",
      },
    ],
    sameAs: [
      "https://www.linkedin.com/company/adyanta-technologies",
      "https://www.facebook.com/adyantatechnologies",
      "https://www.instagram.com/adyantatechnologies",
      "https://twitter.com/adyantatech",
      "https://www.youtube.com/@adyantatechnologies",
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title="About ADYANTA Technologies"
        description="Meet ADYANTA Technologies Pvt. Ltd., a Navi Mumbai-based software engineering company supporting custom software, white-label development, subcontracting, enterprise applications and long-term technology partnerships."
        canonicalPath="/about"
        type="website"
      />

      {/* Preserve the About page's organization and leadership structured data. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        {/* Corporate Hero */}
        <BreadcrumbHero
          title="About ADYANTA Technologies"
          subtitle="From Origin to Infinity — a software engineering and technology delivery partner for businesses, agencies and organizations seeking dependable digital execution."
          badge="Company Profile & Technology Partnerships"
          breadcrumbs={[{ label: "About Us" }]}
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
        />

        {/* Company Introduction */}
        <section
          aria-labelledby="company-introduction-heading"
          className="bg-background py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Who We Are
              </span>

              <h2
                id="company-introduction-heading"
                className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Your Technology Team.
                <span className="block text-amber-600 dark:text-amber-400">
                  Your Delivery Partner.
                </span>
              </h2>

              <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                <p>
                  <strong className="text-foreground">
                    ADYANTA Technologies Pvt. Ltd.
                  </strong>{" "}
                  works on software engineering and digital solutions for
                  organizations that need to build, improve or maintain
                  technology products and operational systems.
                </p>

                <p>
                  Our approach begins with understanding the business
                  requirement, defining a practical scope and translating it
                  into a maintainable technical solution. Depending on the
                  engagement, work may include custom applications, web
                  platforms, workflow automation, integrations and
                  AI-enabled capabilities.
                </p>

                <p>
                  We also welcome conversations with IT service providers,
                  digital agencies, consultants and businesses looking for a
                  white-label development team, subcontracting support or a
                  longer-term technology delivery relationship.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                >
                  <Link to="/contact">
                    Discuss a Project or Partnership
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-border"
                >
                  <Link to="/portfolio">
                    Explore Our Portfolio
                    <ExternalLink
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Every engagement is scoped according to the client's
                requirements, delivery expectations, commercial terms and
                agreed responsibilities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Deliver practical, maintainable software solutions aligned
                  with real business processes and operational needs.
                </p>
              </article>

              <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">
                  Our Direction
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Build enduring client relationships through clear
                  communication, engineering discipline and accountable
                  delivery.
                </p>
              </article>

              <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">
                  Responsible Delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Align project documentation, access, data handling,
                  intellectual property and handover with the agreed
                  engagement terms.
                </p>
              </article>

              <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">
                  Navi Mumbai Base
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Based in Kamothe, Navi Mumbai, with a focus on serving
                  businesses in India and supporting suitable remote
                  engagements.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Partnership Models */}
        <section
          id="partnerships"
          aria-labelledby="partnerships-heading"
          className="border-y border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                How We Can Work Together
              </span>

              <h2
                id="partnerships-heading"
                className="font-display text-3xl font-bold sm:text-4xl"
              >
                Flexible Engagement Models for Growing Businesses
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Whether you need delivery capacity for a client project or a
                technology partner for your own business, start with a
                discussion about scope, timelines, responsibilities and
                expected outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {PARTNERSHIP_MODELS.map((model, index) => {
                const Icon = model.icon;

                return (
                  <article
                    key={model.title}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          Engagement 0{index + 1}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold">
                          {model.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                      {model.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {model.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-foreground/80"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <Button
                        asChild
                        variant="outline"
                        className="w-full justify-between border-border group-hover:border-amber-500/50"
                      >
                        <Link to="/contact">
                          Discuss This Model
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Handshake
                    className="mt-1 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      Have a project that needs a delivery partner?
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Share the project type, expected timeline, required
                      skills and collaboration model. We can discuss fit and
                      next steps.
                    </p>
                  </div>
                </div>

                <Button
                  asChild
                  className="shrink-0 bg-[#071A3D] font-bold text-white hover:bg-[#0B2A5B]"
                >
                  <Link to="/contact">
                    Start a Conversation
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section
          id="leadership"
          aria-labelledby="leadership-heading"
          className="bg-background py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Leadership
              </span>

              <h2
                id="leadership-heading"
                className="font-display text-3xl font-bold sm:text-4xl"
              >
                Leadership Behind ADYANTA Technologies
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Executive leadership focused on business direction, client
                relationships, engineering priorities and sustainable
                technology delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {LEADERSHIP.map((leader) => (
                <article
                  id={leader.id}
                  key={leader.id}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40 sm:p-8"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-[#071A3D] text-2xl font-bold text-amber-400"
                      aria-label={`${leader.name} initials`}
                    >
                      {leader.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                        Executive Leadership
                      </span>

                      <h3 className="mt-1 font-display text-2xl font-bold">
                        {leader.name}
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-muted-foreground">
                        {leader.role}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {leader.focus}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
              Leadership titles are displayed as supplied for this company
              profile. Please ensure names and titles match the company's
              official records before publishing.
            </p>
          </div>
        </section>

        {/* Engineering Principles */}
        <section
          aria-labelledby="engineering-principles-heading"
          className="border-y border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Our Engineering Approach
              </span>

              <h2
                id="engineering-principles-heading"
                className="font-display text-3xl font-bold sm:text-4xl"
              >
                Built Around Quality, Clarity and Maintainability
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Technical choices should fit the product, its users, the
                operating environment and the long-term needs of the
                organization.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {ENGINEERING_PRINCIPLES.map((principle) => {
                const Icon = principle.icon;

                const iconTone =
                  principle.tone === "blue"
                    ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                    : principle.tone === "emerald"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400";

                return (
                  <article
                    key={principle.title}
                    className="rounded-2xl border border-border bg-card p-6 sm:p-7"
                  >
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${iconTone}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-lg font-bold">
                      {principle.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <FileCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold">Clear Scope</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Requirements, deliverables and acceptance criteria
                    discussed before implementation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <Users
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold">Communication</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Progress, dependencies and delivery risks communicated
                    according to the agreed workflow.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold">Responsible Handover</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Documentation, access and knowledge transfer planned
                    according to the engagement agreement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Perspectives — not fabricated testimonials */}
        <section
          id="project-perspectives"
          aria-labelledby="project-perspectives-heading"
          className="bg-background py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                Portfolio Highlights
              </span>

              <h2
                id="project-perspectives-heading"
                className="font-display text-3xl font-bold sm:text-4xl"
              >
                Explore Our Published Project Work
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Review project summaries, technology choices and available
                public references. Project descriptions are portfolio
                information, not client quotations or endorsements.
              </p>
            </div>

            {activeProject ? (
              <div className="mx-auto max-w-5xl">
                <article className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#071A3D] p-6 text-white shadow-xl sm:p-10">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-12">
                    <div className="md:col-span-8">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                        <CheckCircle2
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        Portfolio Project
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                        {activeProject.name}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-amber-300">
                        {activeProject.client}
                      </p>

                      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                          {activeProject.shortSummary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {activeProject.category && (
                          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                            {activeProject.category}
                          </span>
                        )}

                        {activeProject.technologies
                          .slice(0, 4)
                          .map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300"
                            >
                              {technology}
                            </span>
                          ))}
                      </div>
                    </div>

                    <aside className="md:col-span-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                          Project Reference
                        </span>

                        <dl className="mt-4 space-y-4 text-sm">
                          <div>
                            <dt className="text-xs text-slate-400">Client</dt>
                            <dd className="mt-1 font-semibold text-white">
                              {activeProject.client}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs text-slate-400">
                              Category
                            </dt>
                            <dd className="mt-1 font-semibold text-white">
                              {activeProject.category}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-5 space-y-3">
                          <Button
                            asChild
                            className="w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                          >
                            <Link to={`/portfolio/${activeProject.slug}`}>
                              View Project Details
                              <ArrowRight
                                className="ml-2 h-4 w-4"
                                aria-hidden="true"
                              />
                            </Link>
                          </Button>

                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                              aria-label={`Open public website for ${activeProject.name}`}
                            >
                              Open Public Website
                              <ExternalLink
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </aside>
                  </div>

                  {portfolioProjects.length > 1 && (
                    <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={goToPrevious}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                          aria-label="Previous portfolio project"
                        >
                          <ChevronLeft
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={goToNext}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                          aria-label="Next portfolio project"
                        >
                          <ChevronRight
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </button>

                        <span className="text-xs text-slate-300">
                          {activeProjectIndex + 1} of {portfolioProjects.length}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {portfolioProjects.map((project, index) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setActiveProjectIndex(index)}
                            className={`h-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                              index === activeProjectIndex
                                ? "w-8 bg-amber-400"
                                : "w-2.5 bg-white/30 hover:bg-white/50"
                            }`}
                            aria-label={`Show portfolio project: ${project.name}`}
                            aria-pressed={index === activeProjectIndex}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Portfolio projects will appear here when project records
                  are available.
                </p>
                <Button asChild variant="outline" className="mt-4">
                  <Link to="/contact">Discuss Your Requirements</Link>
                </Button>
              </div>
            )}

            <div className="text-center">
              <Button
                asChild
                variant="outline"
                className="border-border"
              >
                <Link to="/portfolio">
                  View All Portfolio Projects
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Selected Portfolio Grid */}
        <section
          aria-labelledby="portfolio-grid-heading"
          className="border-y border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Project References
                </span>

                <h2
                  id="portfolio-grid-heading"
                  className="font-display text-3xl font-bold sm:text-4xl"
                >
                  A Closer Look at Our Work
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Explore available project records and public links to
                  understand the range of work represented in our portfolio.
                </p>
              </div>

              <Button asChild variant="outline" className="shrink-0">
                <Link to="/portfolio">
                  Browse Portfolio
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {VERIFIED_PORTFOLIO.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {VERIFIED_PORTFOLIO.slice(0, 6).map((project) => (
                  <article
                    key={project.id}
                    className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">
                        Portfolio entry
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-2 text-xs font-semibold text-muted-foreground">
                      {project.client}
                    </p>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.shortSummary}
                    </p>

                    {project.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:underline dark:text-amber-400"
                      >
                        Project Details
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
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                          aria-label={`Open public website for ${project.name}`}
                        >
                          Public Link
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Portfolio records are not currently available.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Location and Contact */}
        <section
          id="headquarters"
          aria-labelledby="headquarters-heading"
          className="bg-background py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
              <div className="space-y-5 lg:col-span-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Corporate Contact
                </span>

                <h2
                  id="headquarters-heading"
                  className="font-display text-3xl font-bold sm:text-4xl"
                >
                  Let’s Discuss Your Next Project
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Tell us whether you need a white-label delivery team,
                  subcontracting support, a custom software solution or a
                  long-term technology partner. Share your requirements so
                  the conversation can start with the right context.
                </p>

                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Building2 className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold">
                        {COMPANY_NAME}
                      </h3>

                      <address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">
                        {COMPANY_ADDRESS}
                      </address>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
                    <a
                      href="tel:+919004763926"
                      className="flex items-start gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
                      aria-label={`Call ${COMPANY_NAME}`}
                    >
                      <Phone
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs text-muted-foreground">
                          Phone
                        </span>
                        <span className="mt-1 block break-words text-sm font-semibold">
                          {COMPANY_INFO.phone}
                        </span>
                      </span>
                    </a>

                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="flex items-start gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
                      aria-label={`Email ${COMPANY_NAME}`}
                    >
                      <Mail
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs text-muted-foreground">
                          Email
                        </span>
                        <span className="mt-1 block break-words text-sm font-semibold">
                          {COMPANY_INFO.email}
                        </span>
                      </span>
                    </a>
                  </div>

                  <div className="mt-4 flex items-start gap-3 rounded-xl bg-muted/50 p-4">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs text-muted-foreground">
                        Business Hours
                      </span>
                      <span className="mt-1 block text-sm font-semibold">
                        {COMPANY_INFO.hours}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button
                      asChild
                      className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                    >
                      <Link to="/contact">
                        Contact Our Team
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      className="border-border"
                    >
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Map
                        <ExternalLink
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-2">
                <div className="h-full rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#071A3D] to-[#0B2A5B] p-6 text-white shadow-lg sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-[#071A3D]">
                    <MessageSquare className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold">
                    Have a Business Enquiry?
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Useful starting points include your project brief,
                    preferred engagement model, expected timeline and the
                    technical capabilities you need.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      "White-label development",
                      "Subcontracting and delivery support",
                      "Enterprise software and integrations",
                      "Long-term technology collaboration",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className="mt-8 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link to="/get-a-quote">
                      Share Your Requirements
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <p className="mt-4 text-xs leading-relaxed text-slate-400">
                    Engagement availability, delivery timelines and
                    commercial terms are confirmed after requirement review.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Final Conversion CTA */}
        <section
          aria-labelledby="about-final-cta-heading"
          className="border-t border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#071A3D] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14 lg:px-14">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    Let’s Build a Working Relationship
                  </span>

                  <h2
                    id="about-final-cta-heading"
                    className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
                  >
                    Looking for a Reliable Technology Delivery Partner?
                  </h2>

                  <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Share your requirements, delivery expectations and
                    preferred collaboration model. Let’s explore whether
                    ADYANTA is the right fit for your next project or
                    long-term technology needs.
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button
                    asChild
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link to="/get-a-quote">
                      Discuss a Project
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-white/25 bg-white/5 font-semibold text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link to="/contact">
                      Contact ADYANTA
                      <ExternalLink
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;