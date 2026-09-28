import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  AlertTriangle,
  Key,
  ArrowRight,
  CheckCircle2,
  Eye,
  ServerCog,
  Database,
  FileSearch,
  Network,
  ExternalLink,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const SecurityTechHubPage: React.FC = () => {
  const securitySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/cybersecurity#service`,
    name: "Cybersecurity & Application Security Services",
    description:
      "ADYANTA Technologies provides application security assessments, secure development practices, access control, audit logging, API security, infrastructure hardening and cybersecurity engineering for enterprise and digital platforms.",
    url: `${SITE_URL}/cybersecurity`,
    serviceType:
      "Cybersecurity, Application Security and Security Hardening",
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
      "@id": `${SITE_URL}/cybersecurity#webpage`,
      url: `${SITE_URL}/cybersecurity`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cybersecurity Capabilities",
      itemListElement: [
        "Application Security Assessment",
        "OWASP Top 10 Mitigation",
        "Role-Based Access Control",
        "API Security",
        "Authentication & Authorization",
        "Audit Logging",
        "Server Hardening",
        "Security Monitoring",
        "Secure Development Practices",
        "Data Protection Controls",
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
      icon: ShieldCheck,
      title: "Application Security Hardening",
      description:
        "Review application architecture and strengthen input handling, authorization, session controls, security headers and other application-level protections.",
    },
    {
      icon: AlertTriangle,
      title: "OWASP-Focused Risk Mitigation",
      description:
        "Address common web application risks through secure coding practices, validation, access controls, dependency management and defensive application design.",
    },
    {
      icon: Key,
      title: "Authentication & Authorization",
      description:
        "Implement role-based permissions, controlled access paths, session management and authorization rules appropriate to the application's user model.",
    },
    {
      icon: Database,
      title: "Data Protection & Database Security",
      description:
        "Protect business and operational data through appropriate validation, parameterized database access, permissions and secure application workflows.",
    },
    {
      icon: ServerCog,
      title: "Infrastructure Hardening",
      description:
        "Improve server-side security through controlled access, secure configuration, patching practices, network restrictions and deployment hardening.",
    },
    {
      icon: FileSearch,
      title: "Security Review & Audit Support",
      description:
        "Assess application controls, identify security gaps and document findings for remediation planning and technical follow-up.",
    },
  ];

  const securityControls = [
    "Input Validation & Sanitization",
    "Parameterized Database Queries",
    "CSRF Protection",
    "Authentication Controls",
    "Role-Based Access Control",
    "Session & Token Management",
    "API Authentication",
    "Rate Limiting",
    "Secure File Upload Handling",
    "Security Headers",
    "Audit Trail & Activity Logging",
    "Error Handling & Sensitive Data Protection",
  ];

  const deliveryApproach = [
    {
      step: "01",
      title: "Security Discovery",
      description:
        "Review the application, infrastructure, user roles, data flows, integrations and known security requirements.",
    },
    {
      step: "02",
      title: "Risk Identification",
      description:
        "Identify weaknesses across application logic, authentication, authorization, APIs, data handling and infrastructure configuration.",
    },
    {
      step: "03",
      title: "Remediation & Hardening",
      description:
        "Implement security improvements and strengthen vulnerable application or infrastructure components according to the agreed scope.",
    },
    {
      step: "04",
      title: "Validation & Reporting",
      description:
        "Re-check relevant controls, document remediation status and provide technical findings for ongoing security management.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Cybersecurity, Application Security & Hardening | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' cybersecurity capabilities including application security assessment, OWASP-focused hardening, authentication, RBAC, API security, audit logging, server hardening and secure software engineering."
        canonicalPath="/cybersecurity"
        schemaData={securitySchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Cybersecurity & Application Hardening"
        subtitle="Strengthen enterprise applications, APIs, infrastructure and sensitive business workflows with security controls designed around the system's architecture and operational requirements."
        badge="Security & Compliance Technology Practice"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "Cybersecurity",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            INTRODUCTION
        ======================================================= */}

        <section
          aria-labelledby="security-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Cybersecurity Engineering
                </p>

                <h1
                  id="security-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Application Security, Infrastructure Hardening & Access Control
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies works across application security,
                  authentication, authorization, API protection, server
                  hardening, audit logging and secure development practices.
                  Security controls are selected according to the
                  application's architecture, data sensitivity and
                  operational requirements.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <ShieldCheck
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    Application Security
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Key
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Access Control
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <ServerCog
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Infrastructure Hardening
                  </span>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Lock
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2 className="font-display text-lg font-bold text-foreground">
                      Security Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Application security controls",
                      "Authentication and authorization",
                      "OWASP-focused mitigation",
                      "API and endpoint protection",
                      "Audit logging",
                      "Server and infrastructure hardening",
                      "Secure data handling",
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
          aria-labelledby="security-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="security-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Cybersecurity & Application Security Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Security engineering can be applied during new software
                development, application modernization or focused hardening
                of an existing production system.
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
            SECURITY CONTROLS
        ======================================================= */}

        <section
          aria-labelledby="security-controls-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Technical Controls
                </p>

                <h2
                  id="security-controls-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Application Security Controls
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Depending on the application and its risk profile,
                  engineering work can include validation, authorization,
                  secure session management, API protection, logging,
                  rate limiting and defensive application controls.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {securityControls.map((control) => (
                    <div
                      key={control}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-medium text-foreground">
                        {control}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2">
                    <Eye
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Security Review Areas
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Authentication",
                        text: "Review login, session and identity-management controls around the application's user model.",
                      },
                      {
                        title: "Authorization",
                        text: "Check whether users and roles can access only the resources and actions permitted to them.",
                      },
                      {
                        title: "Data Handling",
                        text: "Review how application data enters, moves through and is persisted by the platform.",
                      },
                      {
                        title: "API Exposure",
                        text: "Evaluate API authentication, validation, rate controls and access boundaries.",
                      },
                    ].map((area) => (
                      <div key={area.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {area.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {area.text}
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
            INFRASTRUCTURE SECURITY
        ======================================================= */}

        <section
          aria-labelledby="infrastructure-security-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Infrastructure Security
              </p>

              <h2
                id="infrastructure-security-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Server, Network & Production Hardening
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Application security extends into the production environment.
                Infrastructure controls can be designed around the server,
                deployment model, network exposure and operational access
                requirements of the system.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-background p-6">
                <ServerCog
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Server Hardening
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Apply appropriate operating-system, service, access and
                  configuration controls to reduce unnecessary exposure.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-background p-6">
                <Network
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Network & API Protection
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Restrict unnecessary access paths and design API exposure
                  around authentication, authorization and traffic-control
                  requirements.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-background p-6">
                <FileSearch
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Security Logging
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Capture appropriate security and application events to
                  support investigation, troubleshooting and operational
                  accountability.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================================================
            DELIVERY APPROACH
        ======================================================= */}

        <section
          aria-labelledby="security-delivery-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="security-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Security Assessment & Hardening Process
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Security improvements are prioritized around the actual
                application architecture, threat surface, data sensitivity
                and agreed remediation scope.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {deliveryApproach.map((phase) => (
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
            SECURITY CONSULTATION CTA
        ======================================================= */}

        <section
          aria-labelledby="security-consultation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Security Consultation
                  </p>

                  <h2
                    id="security-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Assess & Strengthen Your Application Security
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Discuss application hardening, access control, API
                    security, server configuration, audit logging or
                    security remediation requirements with the ADYANTA
                    Technologies team.
                  </p>
                </div>

                <Link
                  to="/get-a-quote"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Request Security Assessment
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
          aria-labelledby="security-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="security-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our software services, technology practices,
                  enterprise systems and verified production capabilities.
                </p>
              </div>

              <nav
                aria-label="Cybersecurity related navigation"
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
                  to="/cloud"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Cloud & DevOps

                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/erp-crm"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  ERP, CRM & HRMS

                  <ExternalLink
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

        {/* ======================================================
            FINAL CTA
        ======================================================= */}

        <section className="border-t border-border/60 bg-card py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Strengthen Your Digital Security
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Plan an application security review, infrastructure
              hardening exercise, API security initiative or secure
              software development engagement with ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Request Security Assessment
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