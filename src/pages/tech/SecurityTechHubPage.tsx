import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  AlertTriangle,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  Eye,
  ServerCog,
  Database,
  FileSearch,
  Network,
  Code2,
  Workflow,
  Fingerprint,
  ClipboardCheck,
  Handshake,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const PAGE_URL = `${SITE_URL}/cybersecurity`;

const securityServices = [
  {
    icon: ShieldCheck,
    title: "Application Security Hardening",
    description:
      "Strengthen application-level protections through secure input handling, authorization rules, session controls, error handling and defensive application design.",
    points: [
      "Input validation and output encoding",
      "Secure session management",
      "Application configuration review",
    ],
  },
  {
    icon: AlertTriangle,
    title: "OWASP-Focused Risk Mitigation",
    description:
      "Address common web application security risks using established defensive coding practices, dependency management and risk-based remediation.",
    points: [
      "Common vulnerability mitigation",
      "Dependency and configuration review",
      "Risk-prioritized remediation",
    ],
  },
  {
    icon: KeyRound,
    title: "Identity & Access Management",
    description:
      "Design access rules that align with user roles, business responsibilities and the sensitivity of application resources.",
    points: [
      "Authentication and authorization",
      "Role-based access control",
      "Session and token lifecycle controls",
    ],
  },
  {
    icon: Database,
    title: "Database & Data Protection",
    description:
      "Reduce data exposure risks through controlled database access, parameterized queries, secure data handling and appropriate application permissions.",
    points: [
      "Parameterized database access",
      "Sensitive data handling",
      "Least-privilege permissions",
    ],
  },
  {
    icon: ServerCog,
    title: "Infrastructure Hardening",
    description:
      "Improve server-side security through secure configuration, controlled administrative access, patching practices and deployment-level safeguards.",
    points: [
      "Server configuration review",
      "Administrative access controls",
      "Deployment hardening",
    ],
  },
  {
    icon: FileSearch,
    title: "Security Review & Remediation",
    description:
      "Review agreed application and infrastructure components, document identified gaps and support a practical remediation plan.",
    points: [
      "Security control review",
      "Prioritized findings",
      "Remediation status and validation",
    ],
  },
];

const securityControls = [
  "Input Validation & Output Encoding",
  "Parameterized Database Queries",
  "CSRF Protection Where Applicable",
  "Authentication & Authorization",
  "Role-Based Access Control",
  "Session & Token Management",
  "API Authentication & Access Rules",
  "Rate Limiting & Abuse Controls",
  "Secure File Upload Handling",
  "Security Headers & HTTPS Configuration",
  "Audit Trails & Activity Logging",
  "Safe Error Handling",
];

const reviewAreas = [
  {
    icon: Fingerprint,
    title: "Identity & Authentication",
    description:
      "Review login flows, identity verification, session handling and account access requirements.",
  },
  {
    icon: KeyRound,
    title: "Authorization Boundaries",
    description:
      "Evaluate whether users, roles and service accounts can access only permitted resources and actions.",
  },
  {
    icon: Database,
    title: "Data Flows & Storage",
    description:
      "Examine how sensitive data is collected, transmitted, processed, stored and exposed through application workflows.",
  },
  {
    icon: Network,
    title: "API & Integration Security",
    description:
      "Review endpoint access, request validation, service-to-service trust boundaries and traffic controls.",
  },
];

const infrastructureCapabilities = [
  {
    icon: ServerCog,
    title: "Server & Environment Hardening",
    description:
      "Review operating-system and service configuration, administrative access, exposed services and environment-specific security settings.",
  },
  {
    icon: Network,
    title: "Network & Endpoint Boundaries",
    description:
      "Evaluate network exposure, access paths and API boundaries against the agreed deployment architecture.",
  },
  {
    icon: Eye,
    title: "Logging & Operational Visibility",
    description:
      "Identify useful security events and logging requirements to support troubleshooting, investigation and operational accountability.",
  },
];

const deliveryPhases = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Discovery & Scope",
    description:
      "Understand the application, deployment model, integrations, user roles, data sensitivity and the systems authorized for review.",
  },
  {
    step: "02",
    icon: FileSearch,
    title: "Risk Assessment",
    description:
      "Review agreed components, identify relevant security gaps and prioritize findings according to their context and potential impact.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Remediation & Hardening",
    description:
      "Implement or support agreed improvements across application logic, access controls, API handling and infrastructure configuration.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: "Validation & Handover",
    description:
      "Re-check the controls within scope, document remediation status and provide technical handover notes for ongoing maintenance.",
  },
];

const engagementModels = [
  {
    title: "Existing Application Hardening",
    description:
      "Improve security controls in an existing web application, business platform, API or internal system.",
  },
  {
    title: "Security-Focused Development",
    description:
      "Include security requirements, access controls and defensive implementation practices in a new software project.",
  },
  {
    title: "Remediation & Technical Support",
    description:
      "Work through an agreed list of security findings, configuration gaps or application-level improvements.",
  },
  {
    title: "White-Label & Delivery Partnerships",
    description:
      "Discuss scoped engineering support for software agencies, implementation partners and IT service providers that need an additional delivery team.",
  },
];

const relatedLinks = [
  {
    to: "/services",
    title: "Software Services",
    description: "Explore software development and engineering services.",
  },
  {
    to: "/cloud",
    title: "Cloud & DevOps",
    description: "Explore infrastructure, deployment and operations support.",
  },
  {
    to: "/erp-crm",
    title: "ERP, CRM & HRMS",
    description: "Explore business application and workflow platforms.",
  },
  {
    to: "/portfolio",
    title: "Portfolio",
    description: "Review available project and implementation examples.",
  },
];

export const SecurityTechHubPage: React.FC = () => {
  const securitySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Cybersecurity & Application Security Services",
    description:
      "ADYANTA Technologies provides scoped application security engineering, secure development support, access-control improvements, API security, infrastructure hardening, audit logging and security remediation.",
    url: PAGE_URL,
    serviceType: [
      "Application Security",
      "Cybersecurity Engineering",
      "API Security",
      "Infrastructure Hardening",
      "Secure Software Development",
    ],
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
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
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cybersecurity Engineering Capabilities",
      itemListElement: [
        "Application Security Hardening",
        "OWASP-Focused Risk Mitigation",
        "Authentication and Authorization",
        "Role-Based Access Control",
        "Database and Data Protection",
        "API Security",
        "Infrastructure Hardening",
        "Security Review and Remediation",
        "Audit Logging",
        "Secure Development Practices",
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

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Cybersecurity & Application Security Services | ADYANTA"
        description="Explore ADYANTA Technologies' application security, OWASP-focused risk mitigation, API protection, access control, infrastructure hardening and security remediation services."
        canonicalPath="/cybersecurity"
        schemaData={securitySchema}
      />

      <BreadcrumbHero
        title="Cybersecurity & Application Hardening"
        subtitle="Strengthen applications, APIs and infrastructure with security engineering aligned to your architecture, data sensitivity and operational requirements."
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

      <main id="main-content">
        {/* Overview */}

        <section
          aria-labelledby="security-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Cybersecurity Engineering
                </p>

                <h2
                  id="security-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Application Security, Infrastructure Hardening & Access
                  Control
                </h2>

                <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Security is part of how business applications are designed,
                  developed, integrated and maintained. ADYANTA Technologies
                  supports security-focused engineering across application
                  logic, authentication, authorization, APIs, data handling
                  and infrastructure configuration.
                </p>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  The right approach depends on the system's architecture,
                  business context, existing controls and agreed scope.
                  Engagements can focus on a specific vulnerability or
                  configuration concern, or on improving security practices
                  across a broader software delivery lifecycle.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Application Security",
                    "API Protection",
                    "Access Control",
                    "Infrastructure Hardening",
                  ].map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
                    >
                      <ShieldCheck
                        className="mr-1.5 h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Discuss Your Security Requirements
                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:hover:text-amber-400"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>

              <aside
                aria-labelledby="security-focus-heading"
                className="lg:col-span-4"
              >
                <div className="h-full rounded-xl border border-border bg-card p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Lock
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      id="security-focus-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      Security Engineering Focus
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {[
                      "Application and API security controls",
                      "Identity, permissions and session management",
                      "Data protection and secure database access",
                      "Server and deployment hardening",
                      "Security logging and remediation",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-6 text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                    <p className="text-xs leading-5 text-muted-foreground">
                      Work is scoped around the system, access permissions,
                      agreed deliverables and the security objectives defined
                      for the engagement.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Core capabilities */}

        <section
          aria-labelledby="security-capabilities-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="security-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Cybersecurity & Application Security Services
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Security engineering can support new software projects,
                existing application modernization, targeted remediation and
                improvements to production systems. The specific controls
                depend on technical findings and project requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {securityServices.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10 transition-colors group-hover:bg-amber-500/15">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-border pt-4">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                            aria-hidden="true"
                          />
                          <span className="text-xs leading-5 text-muted-foreground">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Application controls */}

        <section
          aria-labelledby="security-controls-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Technical Controls
                </p>

                <h2
                  id="security-controls-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Practical Application Security Controls
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Effective application security combines appropriate
                  preventative controls, consistent authorization rules and
                  safe handling of unexpected inputs and failures. Controls
                  should be selected and tested according to the application's
                  actual risks.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {securityControls.map((control) => (
                    <li
                      key={control}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-5 text-foreground">
                        {control}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs leading-5 text-muted-foreground">
                  Not every control applies to every system. Implementation
                  and verification depend on the application's architecture,
                  technology stack and agreed scope.
                </p>
              </div>

              <aside
                aria-labelledby="security-review-areas-heading"
                className="lg:col-span-5"
              >
                <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <Eye
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3
                      id="security-review-areas-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      Key Review Areas
                    </h3>
                  </div>

                  <div className="mt-6 space-y-5">
                    {reviewAreas.map((area) => {
                      const Icon = area.icon;

                      return (
                        <div
                          key={area.title}
                          className="flex items-start gap-3"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                            <Icon
                              className="h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <h4 className="text-sm font-bold text-foreground">
                              {area.title}
                            </h4>

                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                              {area.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Infrastructure */}

        <section
          aria-labelledby="infrastructure-security-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Infrastructure Security
              </p>

              <h2
                id="infrastructure-security-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Server, Network & Production Environment Hardening
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Application-level protections need to align with the
                environment in which the software runs. Infrastructure
                security work can address configuration, administrative
                access, network exposure and operational logging within the
                agreed environment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {infrastructureCapabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {capability.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {capability.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Delivery process */}

        <section
          aria-labelledby="security-delivery-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="security-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                A Structured Security Assessment & Remediation Process
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                A clearly scoped process helps align technical work with
                business priorities, system ownership and practical
                remediation requirements.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {deliveryPhases.map((phase) => {
                const Icon = phase.icon;

                return (
                  <li
                    key={phase.step}
                    className="relative rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-wider text-amber-600 dark:text-amber-400">
                        PHASE {phase.step}
                      </span>

                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-base font-bold text-foreground">
                      {phase.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {phase.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Engagement models */}

        <section
          aria-labelledby="security-engagement-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Flexible Engagement
                </p>

                <h2
                  id="security-engagement-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Security Engineering for Different Delivery Needs
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Whether you are improving an existing platform or planning
                  a new delivery, the engagement can be scoped around your
                  system, team responsibilities and required outcomes.
                </p>

                <Link
                  to="/get-a-quote"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  Discuss an engagement
                  <ArrowRight
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {engagementModels.map((model, index) => (
                  <article
                    key={model.title}
                    className="rounded-xl border border-border bg-background p-5 sm:p-6"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                      {index === 3 ? (
                        <Handshake
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />
                      ) : (
                        <Workflow
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {model.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {model.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Primary consultation CTA */}

        <section
          aria-labelledby="security-consultation-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-amber-500/20 bg-card">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-6 sm:p-9 lg:col-span-8 lg:p-10">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Start a Conversation
                  </p>

                  <h2
                    id="security-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    What Needs to Be Secured in Your Application?
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                    Share your application context, current security
                    concerns, technology environment and intended scope.
                    ADYANTA Technologies can discuss the next steps for a
                    suitable security engineering engagement.
                  </p>

                  <ul className="mt-5 space-y-2">
                    {[
                      "New application or API security requirements",
                      "Existing-system hardening and remediation",
                      "Infrastructure configuration and access controls",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-center gap-3 border-t border-border bg-amber-500/5 p-6 sm:p-9 lg:col-span-4 lg:border-l lg:border-t-0">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Request a Consultation
                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Contact ADYANTA
                  </Link>

                  <p className="mt-2 text-center text-xs leading-5 text-muted-foreground">
                    Scope and deliverables are agreed before work begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related navigation */}

        <section
          aria-labelledby="security-navigation-heading"
          className="border-t border-border/60 bg-card py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="security-navigation-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Explore related software engineering, infrastructure and
                enterprise application capabilities.
              </p>
            </div>

            <nav
              aria-label="Related technology services"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {relatedLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group rounded-xl border border-border bg-background p-5 transition-all hover:border-amber-500/50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {item.title}
                    </span>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="mt-2 block text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </section>

        {/* Final CTA */}

        <section
          aria-labelledby="security-final-cta-heading"
          className="border-t border-border/60 bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="security-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Build Security Into Your Digital Systems
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discuss your application security, API protection,
              infrastructure hardening or remediation requirements with
              ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                Get a Project Quote
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/technology"
                className="inline-flex w-full items-center justify-center rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                Explore Technology
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SecurityTechHubPage;