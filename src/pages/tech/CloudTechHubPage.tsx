import React from "react";
import { Link } from "react-router-dom";
import {
  Cloud,
  Server,
  ShieldAlert,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Workflow,
  Database,
  GitBranch,
  LockKeyhole,
  Gauge,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const CloudTechHubPage: React.FC = () => {
  const cloudSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/cloud#service`,
    name: "Enterprise Cloud Solutions, DevOps & Infrastructure Services",
    description:
      "ADYANTA Technologies provides cloud architecture, DevOps, CI/CD, Linux infrastructure, caching, deployment automation, security and application hosting support for enterprise software and digital platforms.",
    url: `${SITE_URL}/cloud`,
    serviceType: "Cloud Computing and DevOps Services",
    provider: {
      "@type": "Organization",
      name: "ADYANTA Technologies Pvt. Ltd.",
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
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/cloud#webpage`,
      url: `${SITE_URL}/cloud`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cloud & DevOps Capabilities",
      itemListElement: [
        "Cloud Architecture",
        "DevOps & CI/CD",
        "Linux Infrastructure",
        "Application Deployment",
        "Caching & Performance",
        "Backup & Recovery",
        "Infrastructure Security",
        "Monitoring & Operations",
      ].map((name, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name,
        },
      })),
    },
  };

  const capabilities = [
    {
      icon: Cloud,
      title: "Cloud Architecture & Migration",
      description:
        "Design application hosting and infrastructure architectures for modern web platforms, enterprise applications and scalable business systems.",
    },
    {
      icon: GitBranch,
      title: "CI/CD & Deployment Automation",
      description:
        "Build controlled deployment workflows with automated build, testing, release and rollback processes for repeatable software delivery.",
    },
    {
      icon: Server,
      title: "Linux & Application Infrastructure",
      description:
        "Configure and maintain Linux-based application environments, web servers, process managers, reverse proxies and supporting infrastructure.",
    },
    {
      icon: Database,
      title: "Caching & Data Performance",
      description:
        "Use appropriate caching layers, database optimization and application-level performance techniques to support demanding workloads.",
    },
    {
      icon: ShieldAlert,
      title: "Infrastructure Security",
      description:
        "Apply access controls, network protections, server hardening, secure deployment practices and operational security controls.",
    },
    {
      icon: Gauge,
      title: "Monitoring & Reliability",
      description:
        "Establish application and infrastructure monitoring, logging, alerting and operational procedures for production environments.",
    },
  ];

  const engineeringApproach = [
    {
      step: "01",
      title: "Infrastructure Assessment",
      description:
        "Review application architecture, traffic patterns, deployment requirements, dependencies and current hosting environment.",
    },
    {
      step: "02",
      title: "Architecture Design",
      description:
        "Define compute, networking, storage, database, caching, security and deployment components around the application workload.",
    },
    {
      step: "03",
      title: "Automation & Hardening",
      description:
        "Implement deployment automation, environment configuration, backups, access controls and infrastructure-level security practices.",
    },
    {
      step: "04",
      title: "Operations & Optimization",
      description:
        "Monitor workloads, investigate performance issues and continuously improve operational efficiency based on project requirements.",
    },
  ];

  const infrastructureAreas = [
    "Cloud VPS & Private Infrastructure",
    "Linux / Ubuntu Application Servers",
    "Nginx & Reverse Proxy Configuration",
    "CI/CD & Release Pipelines",
    "Redis & Application Caching",
    "Database Optimization & Replication",
    "Backup & Recovery Workflows",
    "Application Security & Hardening",
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Cloud Solutions, DevOps & Infrastructure | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' cloud and DevOps capabilities including cloud architecture, Linux infrastructure, CI/CD, deployment automation, caching, backup, security, monitoring and application performance."
        canonicalPath="/cloud"
        schemaData={cloudSchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Enterprise Cloud Solutions & DevOps"
        subtitle="Design secure, maintainable and performance-conscious cloud infrastructure for enterprise applications, e-governance platforms and modern digital systems."
        badge="Cloud & Infrastructure Technology Practice"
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

      <main>
        {/* ======================================================
            INTRODUCTION
        ======================================================= */}

        <section
          aria-labelledby="cloud-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Cloud Engineering Practice
                </p>

                <h1
                  id="cloud-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Cloud Architecture, DevOps & Production Infrastructure
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies engineers cloud and infrastructure
                  environments around application requirements, deployment
                  workflows, security controls, operational visibility and
                  performance objectives. Solutions can be implemented on
                  client-controlled infrastructure, private environments or
                  appropriate cloud platforms.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <Cloud
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    Cloud Engineering
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <GitBranch
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    DevOps & CI/CD
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <ShieldAlert
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Infrastructure Security
                  </span>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Cpu
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2 className="font-display text-lg font-bold text-foreground">
                      Infrastructure Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Cloud architecture",
                      "Linux application servers",
                      "CI/CD automation",
                      "Caching and performance",
                      "Backup and recovery",
                      "Security hardening",
                      "Monitoring and operations",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />

                        <span className="text-xs leading-5 text-muted-foreground">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            CAPABILITIES
        ======================================================= */}

        <section
          aria-labelledby="cloud-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="cloud-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Enterprise Cloud & DevOps Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Infrastructure capabilities can be implemented as part of a
                new software project or integrated with an existing
                production environment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="group rounded-xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {capability.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-muted-foreground">
                      {capability.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            ENGINEERING APPROACH
        ======================================================= */}

        <section
          aria-labelledby="cloud-approach-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="cloud-approach-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Cloud Infrastructure & DevOps Delivery Approach
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Infrastructure work is structured around the application's
                operational needs, deployment process, security requirements
                and expected workload.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {engineeringApproach.map((phase) => (
                <article
                  key={phase.step}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                    PHASE {phase.step}
                  </span>

                  <h3 className="mt-3 font-display text-base font-bold text-foreground">
                    {phase.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    {phase.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            INFRASTRUCTURE AREAS
        ======================================================= */}

        <section
          aria-labelledby="infrastructure-stack-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Infrastructure Scope
                </p>

                <h2
                  id="infrastructure-stack-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Cloud Infrastructure Components
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Infrastructure can be composed from the components that
                  match the application architecture, operational model and
                  deployment requirements of a project.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {infrastructureAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background p-3.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-medium text-foreground">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2">
                    <Server
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Production Infrastructure Principles
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Controlled Environments",
                        text: "Separate development, staging and production responsibilities according to project requirements.",
                      },
                      {
                        title: "Repeatable Deployment",
                        text: "Use documented and automated deployment workflows wherever practical.",
                      },
                      {
                        title: "Operational Visibility",
                        text: "Use logging, monitoring and alerting appropriate to the infrastructure and application.",
                      },
                      {
                        title: "Recovery Planning",
                        text: "Define backup, restore and recovery procedures around the criticality of application data.",
                      },
                    ].map((principle) => (
                      <div key={principle.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {principle.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {principle.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECURITY & PERFORMANCE
        ======================================================= */}

        <section
          aria-labelledby="cloud-security-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Operational Priorities
              </p>

              <h2
                id="cloud-security-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Security, Performance & Infrastructure Operations
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Cloud engineering should account for infrastructure access,
                application performance, operational continuity, data
                protection and the recovery requirements of the system.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-card p-6">
                <LockKeyhole
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Infrastructure Security
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Server hardening, access controls, secure configuration,
                  network restrictions and deployment security can be
                  incorporated according to project requirements.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6">
                <Gauge
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Application Performance
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Performance work can include application optimization,
                  caching strategies, database tuning and infrastructure
                  configuration.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6">
                <Workflow
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Operational Workflows
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Deployment, backup, monitoring and maintenance procedures
                  can be documented and automated to support consistent
                  operations.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================================================
            CONSULTATION CTA
        ======================================================= */}

        <section
          aria-labelledby="cloud-consultation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Cloud Consultation
                  </p>

                  <h2
                    id="cloud-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Plan Your Cloud & DevOps Architecture
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Discuss hosting, application deployment, infrastructure
                    security, CI/CD, performance, backup or cloud migration
                    requirements with the ADYANTA Technologies team.
                  </p>
                </div>

                <Link
                  to="/get-a-quote"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Consult Cloud Architects
                  <ArrowRight
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            INTERNAL SEO NAVIGATION
        ======================================================= */}

        <section
          aria-labelledby="cloud-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="cloud-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our software services, technology practices,
                  industries and verified production capabilities.
                </p>
              </div>

              <nav
                aria-label="Cloud related navigation"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Software Services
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
                  to="/portfolio"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Verified Portfolio
                  <ExternalLink
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/cybersecurity"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Cybersecurity
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </nav>
            </div>
          </div>
        </section>

        {/* ======================================================
            FINAL CTA
        ======================================================= */}

        <section className="border-t border-border/60 bg-card py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Build a Reliable Cloud Foundation
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Plan your cloud architecture, deployment pipeline,
              infrastructure security, application performance and
              operational workflows with ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Cloud Project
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