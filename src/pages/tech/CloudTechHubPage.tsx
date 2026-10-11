import React from "react";
import { Link } from "react-router-dom";
import {
  Cloud,
  Server,
  ShieldAlert,
  Cpu,
  ArrowRight,
  CheckCircle2,
  // Workflow,
  Database,
  GitBranch,
  LockKeyhole,
  Gauge,
  ExternalLink,
  Handshake,
  Building2,
  Globe2,
  Layers,
  FileCheck2,
  // Network,
  Target,
  RefreshCw,
  Activity,
  HardDrive,
  Settings2,
  ChevronRight,
  Terminal,
  Zap,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const PAGE_URL = `${SITE_URL}/cloud`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const cloudSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Cloud Solutions, DevOps & Infrastructure Engineering",
  description:
    "ADYANTA Technologies provides cloud architecture, DevOps, CI/CD, Linux infrastructure, deployment automation, application performance optimization, backup and recovery planning, infrastructure security and monitoring solutions.",
  url: PAGE_URL,
  serviceType: [
    "Cloud Architecture",
    "Cloud Infrastructure Engineering",
    "DevOps and CI/CD",
    "Linux Server Administration",
    "Application Deployment",
    "Infrastructure Security",
    "Performance Optimization",
    "Backup and Recovery Planning",
  ],
  provider: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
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
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Businesses, enterprise teams, software agencies and technology partners",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cloud and DevOps Services",
    itemListElement: [
      "Cloud Architecture and Migration",
      "DevOps and CI/CD Pipelines",
      "Linux and Application Infrastructure",
      "Application Deployment Automation",
      "Caching and Performance Optimization",
      "Backup and Recovery Planning",
      "Infrastructure Security",
      "Monitoring and Operational Visibility",
      "White-Label Infrastructure Delivery",
      "DevOps Subcontracting",
    ].map((name, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: "Cloud Solutions, DevOps & Infrastructure | ADYANTA Technologies",
  },
};

const capabilities = [
  {
    icon: Cloud,
    title: "Cloud Architecture & Migration",
    description:
      "Plan application hosting, compute, networking, storage and migration approaches around application dependencies, availability needs and operational constraints.",
    tags: ["Cloud architecture", "Migration planning"],
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD Automation",
    description:
      "Design repeatable build, testing and deployment workflows with environment-specific configuration, release controls and suitable rollback procedures.",
    tags: ["CI/CD pipelines", "Release workflows"],
  },
  {
    icon: Server,
    title: "Linux & Server Engineering",
    description:
      "Configure Linux-based application environments, web servers, reverse proxies, application processes and supporting services according to project needs.",
    tags: ["Linux / Ubuntu", "Server configuration"],
  },
  {
    icon: Database,
    title: "Caching & Database Performance",
    description:
      "Assess database access patterns, caching opportunities, application bottlenecks and data-layer configuration to improve performance where appropriate.",
    tags: ["Caching strategies", "Database tuning"],
  },
  {
    icon: ShieldAlert,
    title: "Infrastructure Security",
    description:
      "Plan server hardening, access restrictions, secure configuration, credential handling and deployment security controls based on the target environment.",
    tags: ["Access control", "Security hardening"],
  },
  {
    icon: Activity,
    title: "Monitoring & Reliability",
    description:
      "Configure appropriate logs, metrics, alerts and operational procedures to improve visibility into application and infrastructure behavior.",
    tags: ["Logging & alerts", "Operations"],
  },
];

const engineeringApproach = [
  {
    step: "01",
    icon: Target,
    title: "Assessment & Discovery",
    description:
      "Review the application architecture, current hosting environment, dependencies, workload patterns, operational risks and deployment objectives.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Architecture & Planning",
    description:
      "Define infrastructure components, environments, access boundaries, backup requirements and deployment workflows around the agreed scope.",
  },
  {
    step: "03",
    icon: Settings2,
    title: "Implementation & Automation",
    description:
      "Configure the agreed infrastructure, automate suitable deployment tasks, establish security controls and document operational procedures.",
  },
  {
    step: "04",
    icon: FileCheck2,
    title: "Validation & Handover",
    description:
      "Validate deployment behavior, access permissions, monitoring, recovery procedures and acceptance criteria before the agreed handover.",
  },
];

const infrastructureAreas = [
  {
    icon: Cloud,
    title: "Cloud & VPS Environments",
    description:
      "Cloud hosting, virtual private servers and client-managed infrastructure.",
  },
  {
    icon: Terminal,
    title: "Linux & Web Servers",
    description:
      "Linux / Ubuntu environments, Nginx and reverse proxy configuration.",
  },
  {
    icon: GitBranch,
    title: "CI/CD & Release Pipelines",
    description:
      "Build automation, deployment workflows and release configuration.",
  },
  {
    icon: Database,
    title: "Data & Caching Layers",
    description:
      "Database configuration, query optimization and suitable caching layers.",
  },
  {
    icon: HardDrive,
    title: "Backup & Recovery",
    description:
      "Backup schedules, restore procedures and recovery planning.",
  },
  {
    icon: LockKeyhole,
    title: "Security & Access",
    description:
      "Least-privilege access, server hardening and secure configuration.",
  },
  {
    icon: Gauge,
    title: "Performance & Capacity",
    description:
      "Resource utilization, application bottlenecks and capacity considerations.",
  },
  {
    icon: Activity,
    title: "Monitoring & Operations",
    description:
      "Application logs, infrastructure metrics and operational alerting.",
  },
];

const engagementModels = [
  {
    icon: Handshake,
    title: "White-Label DevOps Delivery",
    description:
      "Provide agreed infrastructure and deployment work as part of a partner's client-facing software delivery.",
    points: [
      "Agreed technical scope and deliverables",
      "Partner-aligned communication",
      "Documented handover arrangements",
    ],
  },
  {
    icon: Building2,
    title: "Subcontracting & Project Support",
    description:
      "Contribute infrastructure engineering and DevOps implementation to projects led by agencies, consultancies or other IT providers.",
    points: [
      "Defined implementation responsibilities",
      "Coordination with existing teams",
      "Milestone-based delivery planning",
    ],
  },
  {
    icon: Globe2,
    title: "Direct Business Engagements",
    description:
      "Help businesses plan infrastructure changes, new application deployments or improvements to an existing environment.",
    points: [
      "Requirements and environment assessment",
      "Solution options aligned with project needs",
      "Support scope agreed in advance",
    ],
  },
];

const operatingPrinciples = [
  {
    title: "Least-Privilege Access",
    description:
      "Grant only the permissions needed for each role, service and deployment task.",
  },
  {
    title: "Repeatable Deployments",
    description:
      "Prefer documented, repeatable release procedures over untracked manual changes.",
  },
  {
    title: "Observable Systems",
    description:
      "Establish suitable logs, metrics and alerts to help identify application and infrastructure issues.",
  },
  {
    title: "Tested Recovery Procedures",
    description:
      "Define backup retention, restoration responsibilities and recovery expectations for the system.",
  },
];

const faqs = [
  {
    question: "Can you help deploy an existing website or application?",
    answer:
      "Yes. Deployment work can cover application hosting, server configuration, environment setup, reverse proxies, release workflows and related infrastructure tasks. The exact approach depends on the application stack, existing environment and access available.",
  },
  {
    question: "Can you work with our existing cloud provider or VPS?",
    answer:
      "The infrastructure assessment can consider an existing cloud account, VPS or client-controlled environment. Platform compatibility, account permissions, networking, application dependencies and operational requirements need to be reviewed before implementation.",
  },
  {
    question: "Do you provide CI/CD and deployment automation?",
    answer:
      "CI/CD implementation can include build and test workflows, environment configuration, deployment steps, release controls and suitable rollback procedures. The tools and pipeline design depend on the repository, application stack and hosting environment.",
  },
  {
    question: "Can you work as a white-label DevOps partner?",
    answer:
      "White-label delivery and subcontracting can be discussed with software agencies, consultancies and technology providers. Branding, confidentiality, client communication, ownership, deliverables and handover responsibilities should be agreed before work begins.",
  },
  {
    question: "Can you improve application performance?",
    answer:
      "Performance work may include reviewing application behavior, database queries, caching, server resources and configuration. Any proposed optimization should be based on observed bottlenecks and validated against the application's requirements.",
  },
  {
    question: "Do you provide ongoing cloud infrastructure management?",
    answer:
      "Ongoing operations, maintenance, monitoring and support can be discussed as part of the project scope. Service hours, escalation procedures, access responsibilities, monitoring coverage and response expectations should be defined in the engagement agreement.",
  },
];

const primaryCtaClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const secondaryCtaClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

export const CloudTechHubPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Cloud Solutions, DevOps & Infrastructure | ADYANTA"
        description="Explore ADYANTA Technologies' cloud and DevOps services: cloud architecture, Linux infrastructure, CI/CD, deployment automation, infrastructure security, monitoring, performance optimization, backup planning and technology partnerships."
        canonicalPath="/cloud"
        schemaData={cloudSchema}
      />

      {/* HERO */}

      <BreadcrumbHero
        title="Cloud Solutions, DevOps & Infrastructure"
        subtitle="Build a maintainable foundation for your digital products with infrastructure engineering, deployment automation, security-conscious configuration and operational visibility."
        badge="Cloud Engineering & Technology Partnerships"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "Cloud & DevOps",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      <main id="main-content" className="flex-1">
        {/* INTRODUCTION */}

        <section
          aria-labelledby="cloud-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Cloud Engineering Practice
                </p>

                <h1
                  id="cloud-overview-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Infrastructure Designed Around Your Application
                </h1>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                  ADYANTA Technologies helps businesses plan and implement
                  cloud infrastructure, Linux server environments, CI/CD
                  pipelines, deployment workflows and application performance
                  improvements. The approach is guided by the application's
                  architecture, security requirements and operational needs.
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Whether you are launching a new product, modernizing an
                  existing deployment or supporting a larger client project,
                  infrastructure work starts with the environment, the
                  required outcomes and a clearly defined implementation
                  scope.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link to="/get-a-quote" className={primaryCtaClass}>
                    Discuss Your Infrastructure
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link to="/contact" className={secondaryCtaClass}>
                    Contact Our Team
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    { icon: Cloud, label: "Cloud Infrastructure" },
                    { icon: GitBranch, label: "DevOps & CI/CD" },
                    { icon: ShieldAlert, label: "Security & Operations" },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground"
                    >
                      <Icon
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <div className="bg-[#071A3D] p-6 text-white sm:p-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-[#071A3D]">
                        <Cpu className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
                          Infrastructure Focus
                        </p>
                        <h2 className="mt-1 text-lg font-bold">
                          From Deployment to Operations
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-slate-200">
                      Connect hosting, application configuration, release
                      workflows and operational controls into a coherent
                      infrastructure approach.
                    </p>
                  </div>

                  <div className="space-y-4 p-6">
                    {[
                      "Cloud and VPS architecture",
                      "Linux server configuration",
                      "CI/CD and release automation",
                      "Application and database performance",
                      "Security and access controls",
                      "Backup and monitoring planning",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-6 text-muted-foreground">
                          {item}
                        </span>
                      </div>
                    ))}

                    <div className="border-t border-border pt-4">
                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                      >
                        Share your requirements
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CORE CAPABILITIES */}

        <section
          aria-labelledby="cloud-capabilities-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                What We Can Implement
              </p>

              <h2
                id="cloud-capabilities-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              >
                Cloud & DevOps Engineering Capabilities
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Select individual infrastructure improvements or plan a
                broader implementation around your software delivery and
                operational requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {capability.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {capability.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-9 text-center">
              <Link to="/get-a-quote" className={primaryCtaClass}>
                Plan an Infrastructure Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* INFRASTRUCTURE COMPONENTS */}

        <section
          aria-labelledby="cloud-components-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Infrastructure Scope
                </p>

                <h2
                  id="cloud-components-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  The Components Behind Reliable Applications
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Infrastructure is more than a hosting plan. Application
                  configuration, network access, deployment processes,
                  database behavior, monitoring and recovery procedures all
                  influence how a system operates.
                </p>

                <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/5 p-5">
                  <div className="flex items-start gap-3">
                    <Zap
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Choose infrastructure based on workload
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        The appropriate setup depends on application
                        architecture, traffic patterns, data sensitivity,
                        availability needs and operational capacity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {infrastructureAreas.map((area) => {
                  const Icon = area.icon;

                  return (
                    <article
                      key={area.title}
                      className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-amber-500/40"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                          <Icon
                            className="h-4 w-4 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </div>

                        <div>
                          <h3 className="font-display text-base font-bold text-foreground">
                            {area.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING APPROACH */}

        <section
          aria-labelledby="cloud-approach-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                From Assessment to Handover
              </p>

              <h2
                id="cloud-approach-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                A Structured Infrastructure Delivery Process
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Plan implementation around the existing environment,
                business priorities, deployment requirements and agreed
                acceptance criteria.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringApproach.map((phase, index) => {
                const Icon = phase.icon;

                return (
                  <article
                    key={phase.step}
                    className="relative rounded-xl border border-border bg-background p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                        STEP {phase.step}
                      </span>
                      <Icon
                        className="h-5 w-5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {phase.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {phase.description}
                    </p>

                    {index < engineeringApproach.length - 1 && (
                      <ChevronRight
                        className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full border border-border bg-background p-1 text-amber-500 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECURITY AND OPERATIONS */}

        <section
          aria-labelledby="cloud-security-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <ShieldAlert
                    className="h-6 w-6 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                </div>

                <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Operational Priorities
                </p>

                <h2
                  id="cloud-security-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Security, Observability & Recovery
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Infrastructure should be designed with appropriate
                  permissions, operational visibility and recovery
                  expectations. Controls need to match the application's
                  architecture, data sensitivity and risk profile.
                </p>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  No configuration alone guarantees security or uninterrupted
                  availability. Validation, maintenance and clearly assigned
                  operational responsibilities remain important.
                </p>

                <Link
                  to="/get-a-quote"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  Discuss infrastructure requirements
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {operatingPrinciples.map((principle) => (
                  <article
                    key={principle.title}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {principle.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {principle.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PARTNERSHIPS */}

        <section
          aria-labelledby="cloud-partnerships-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-background">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="bg-[#071A3D] p-7 text-white sm:p-9 lg:col-span-5 lg:p-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-[#071A3D]">
                    <Handshake className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                    Technology Partnerships
                  </p>

                  <h2
                    id="cloud-partnerships-heading"
                    className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    Extend Your Delivery Capacity With a DevOps Partner
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Are you a software development agency, IT consultancy,
                    digital services company or technology provider that
                    needs infrastructure implementation support?
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Discuss white-label delivery, DevOps subcontracting and
                    project-based infrastructure collaboration with ADYANTA
                    Technologies.
                  </p>

                  <Link
                    to="/contact"
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
                  >
                    Discuss a Partnership
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-7 lg:p-10">
                  {engagementModels.map((model) => {
                    const Icon = model.icon;

                    return (
                      <article
                        key={model.title}
                        className="rounded-xl border border-border p-5"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                          <Icon
                            className="h-5 w-5 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-4 font-display text-base font-bold text-foreground">
                          {model.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {model.description}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {model.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}

                  <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-5 sm:col-span-2">
                    <div className="flex items-start gap-3">
                      <FileCheck2
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">
                          Clearly defined responsibilities
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          Agree on access permissions, confidentiality,
                          deliverables, change management, documentation,
                          handover and ongoing support before implementation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section
          aria-labelledby="cloud-faq-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Common Questions
              </p>

              <h2
                id="cloud-faq-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Cloud & DevOps Frequently Asked Questions
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Important considerations when planning infrastructure
                implementation, deployment automation or a technology
                partnership.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-border bg-card p-5 open:border-amber-500/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>

                  <p className="mt-4 border-t border-border pt-4 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNAL NAVIGATION */}

        <section
          aria-labelledby="cloud-navigation-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-7 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="cloud-navigation-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Explore software development, AI engineering, technology
                capabilities and project engagement options.
              </p>
            </div>

            <nav
              aria-label="Related ADYANTA Technologies pages"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <Link
                to="/services"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Software Services
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/technology"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Technology Ecosystem
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/ai"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  AI & Automation
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/portfolio"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Project Portfolio
                </span>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-amber-500"
                  aria-hidden="true"
                />
              </Link>
            </nav>
          </div>
        </section>

        {/* FINAL CTA */}

        <section
          aria-labelledby="cloud-final-cta-heading"
          className="border-t border-border/60 bg-background py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
              <RefreshCw
                className="h-6 w-6 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
            </div>

            <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="cloud-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Build a Stronger Foundation for Your Digital Product
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discuss cloud architecture, DevOps automation, server
              configuration, infrastructure security, performance
              optimization or a long-term technology partnership with
              ADYANTA Technologies.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/get-a-quote" className={primaryCtaClass}>
                Start an Infrastructure Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link to="/contact" className={secondaryCtaClass}>
                Contact ADYANTA
              </Link>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Infrastructure scope, delivery timelines, access requirements
              and ongoing support are agreed according to the project.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CloudTechHubPage;