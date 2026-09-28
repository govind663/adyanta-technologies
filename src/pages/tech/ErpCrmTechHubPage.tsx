import React from "react";
import { Link } from "react-router-dom";
import {
  Database,
  FileSpreadsheet,
  Users,
  Layers,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Workflow,
  Settings2,
  BarChart3,
  LockKeyhole,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const ErpCrmTechHubPage: React.FC = () => {
  const erpCrmSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/erp-crm#service`,
    name: "Custom ERP, CRM & HRMS Development Services",
    description:
      "ADYANTA Technologies develops custom ERP, CRM and HRMS platforms for enterprise operations, sales management, inventory, workflows, document management, HR processes, reporting and business automation.",
    url: `${SITE_URL}/erp-crm`,
    serviceType:
      "ERP CRM HRMS Software Development and Business Automation",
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
      "@id": `${SITE_URL}/erp-crm#webpage`,
      url: `${SITE_URL}/erp-crm`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ERP CRM HRMS Capabilities",
      itemListElement: [
        "Custom ERP Development",
        "CRM Development",
        "HRMS Development",
        "Sales Pipeline Management",
        "Inventory Management",
        "Workflow Automation",
        "Document Management",
        "Business Intelligence & Reporting",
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
      icon: Layers,
      title: "Custom ERP Platforms",
      description:
        "Design modular ERP systems around finance, procurement, inventory, operations, manufacturing, approvals and reporting requirements.",
    },
    {
      icon: Users,
      title: "CRM & Sales Operations",
      description:
        "Manage leads, accounts, contacts, activities, quotations, pipelines and customer workflows inside an organization-specific CRM.",
    },
    {
      icon: FileSpreadsheet,
      title: "HRMS & Employee Operations",
      description:
        "Centralize employee records, attendance, leave, approvals, HR workflows and related organizational processes in one platform.",
    },
    {
      icon: Database,
      title: "Inventory & Business Data",
      description:
        "Track inventory, materials, batches, transactions and operational records with structured databases and role-based workflows.",
    },
    {
      icon: Workflow,
      title: "Workflow Automation",
      description:
        "Replace repetitive manual approvals and disconnected spreadsheet workflows with configurable application-driven business processes.",
    },
    {
      icon: BarChart3,
      title: "Reporting & Business Intelligence",
      description:
        "Create operational dashboards, reports, exports and decision-support views around the organization's core data.",
    },
  ];

  const modules = [
    "Lead & Opportunity Management",
    "Quotation & Sales Workflow",
    "Purchase & Procurement",
    "Inventory & Warehouse",
    "Production & Operations",
    "Employee & HR Records",
    "Attendance & Leave",
    "Document Management",
    "Approval Workflows",
    "Role-Based Access",
    "Reports & Dashboards",
    "API & Third-Party Integrations",
  ];

  const deliveryApproach = [
    {
      step: "01",
      title: "Process Discovery",
      description:
        "Map current business processes, roles, approvals, data sources, bottlenecks and operational dependencies.",
    },
    {
      step: "02",
      title: "System Architecture",
      description:
        "Define modules, data relationships, permissions, workflows, integrations and reporting requirements.",
    },
    {
      step: "03",
      title: "Module Development",
      description:
        "Build the agreed ERP, CRM or HRMS modules with validation, role controls and application-level business rules.",
    },
    {
      step: "04",
      title: "Deployment & Optimization",
      description:
        "Deploy the platform, validate workflows, migrate relevant data and refine the system based on operational feedback.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Custom ERP, CRM & HRMS Development | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' custom ERP, CRM and HRMS development capabilities including sales pipelines, inventory, procurement, employee management, workflow automation, dashboards, reporting and business integrations."
        canonicalPath="/erp-crm"
        schemaData={erpCrmSchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Custom ERP, CRM & HRMS Development"
        subtitle="Consolidate disconnected spreadsheets, manual approvals and fragmented business applications into a structured enterprise operating platform designed around your workflows."
        badge="Enterprise Systems Technology Practice"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "ERP, CRM & HRMS",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            INTRODUCTION
        ======================================================= */}

        <section
          aria-labelledby="erp-crm-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Enterprise Application Engineering
                </p>

                <h1
                  id="erp-crm-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  ERP, CRM & HRMS Platforms Built Around Your Operations
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies develops custom enterprise platforms
                  that bring business workflows, operational data, employee
                  processes, customer interactions and reporting into
                  structured application environments. ERP, CRM and HRMS
                  modules can be delivered together or implemented as
                  focused business systems.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <Layers
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    ERP Engineering
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Users
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    CRM & HRMS
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Workflow
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Workflow Automation
                  </span>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Settings2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2 className="font-display text-lg font-bold text-foreground">
                      Enterprise System Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Centralized business data",
                      "Role-based workflows",
                      "Sales and customer operations",
                      "Procurement and inventory",
                      "HR and employee processes",
                      "Dashboards and reporting",
                      "API and third-party integrations",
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
          aria-labelledby="erp-crm-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="erp-crm-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Custom ERP, CRM & HRMS Engineering Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Build a unified business application or modernize selected
                operational modules without forcing every department into
                an identical workflow.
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
            MODULES
        ======================================================= */}

        <section
          aria-labelledby="erp-crm-modules-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Functional Scope
              </p>

              <h2
                id="erp-crm-modules-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Enterprise Application Modules
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Modules can be combined based on the organization's process
                requirements, data model, user roles and operational
                workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div
                  key={module}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5 transition-all hover:border-amber-500/40 hover:shadow-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-medium text-foreground">
                    {module}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            DELIVERY APPROACH
        ======================================================= */}

        <section
          aria-labelledby="erp-crm-delivery-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="erp-crm-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                ERP, CRM & HRMS Implementation Approach
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Enterprise system development starts with the operational
                process and data model rather than forcing the organization
                to adapt to an inflexible application structure.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {deliveryApproach.map((phase) => (
                <article
                  key={phase.step}
                  className="rounded-xl border border-border bg-background p-6"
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
            DATA / SECURITY
        ======================================================= */}

        <section
          aria-labelledby="erp-crm-security-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Enterprise Controls
                </p>

                <h2
                  id="erp-crm-security-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Data, Access & Workflow Governance
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Enterprise platforms often contain operational,
                  commercial and employee information. Application
                  architecture should therefore include appropriate roles,
                  permissions, workflow controls, auditability and data
                  protection requirements.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Role-Based Access Control",
                    "Department-Level Permissions",
                    "Approval & Escalation Workflows",
                    "Audit-Friendly Activity Tracking",
                    "Secure API Integrations",
                    "Structured Data Validation",
                    "Export & Reporting Controls",
                    "Backup & Recovery Planning",
                  ].map((control) => (
                    <div
                      key={control}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5"
                    >
                      <ShieldCheck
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
                    <LockKeyhole
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Platform Design Priorities
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Single Source of Operational Data",
                        text: "Reduce duplicated records by organizing critical business information inside a structured application model.",
                      },
                      {
                        title: "Controlled Business Workflows",
                        text: "Represent approvals, ownership, statuses and handoffs explicitly inside the application.",
                      },
                      {
                        title: "Actionable Reporting",
                        text: "Expose operational data through dashboards, reports and exports aligned with management requirements.",
                      },
                      {
                        title: "Integration Readiness",
                        text: "Design APIs and integration points for external services, accounting systems, communication channels or existing platforms where required.",
                      },
                    ].map((priority) => (
                      <div key={priority.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {priority.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {priority.text}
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
            CONSULTATION CTA
        ======================================================= */}

        <section
          aria-labelledby="erp-crm-consultation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Enterprise Consultation
                  </p>

                  <h2
                    id="erp-crm-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Plan Your Custom ERP, CRM or HRMS Platform
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Discuss business workflows, existing software,
                    spreadsheet dependencies, employee processes,
                    customer operations, inventory requirements and
                    reporting needs with the ADYANTA Technologies team.
                  </p>
                </div>

                <Link
                  to="/get-a-quote"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Request Custom ERP Consultation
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
          aria-labelledby="erp-crm-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="erp-crm-navigation-heading"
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
                aria-label="ERP CRM related navigation"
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
                  to="/industries"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Industries We Serve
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
              Build a Business Platform Around Your Workflow
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Replace disconnected spreadsheets, manual approvals and
              fragmented business tools with a custom ERP, CRM or HRMS
              platform designed around your organization's operational
              requirements.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Enterprise Project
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