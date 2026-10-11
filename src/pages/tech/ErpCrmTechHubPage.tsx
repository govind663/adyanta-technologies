import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  LockKeyhole,
  Network,
  Settings2,
  ShieldCheck,
  Workflow,
  Users,
  Handshake,
  ClipboardCheck,
  Building2,
  RefreshCw,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const capabilities = [
  {
    icon: Layers,
    title: "Custom ERP Development",
    description:
      "Build modular business systems for procurement, inventory, finance-related workflows, operations, manufacturing coordination, approvals and reporting.",
    points: [
      "Business-specific modules",
      "Connected operational workflows",
      "Centralized business records",
    ],
  },
  {
    icon: Users,
    title: "CRM & Sales Management",
    description:
      "Organize customer information, leads, opportunities, follow-ups, quotations and sales activities in a structured customer management platform.",
    points: [
      "Lead and opportunity tracking",
      "Customer activity management",
      "Sales pipeline visibility",
    ],
  },
  {
    icon: FileSpreadsheet,
    title: "HRMS & Employee Workflows",
    description:
      "Digitize employee records, leave requests, attendance-related processes, internal approvals and other agreed HR workflows.",
    points: [
      "Employee information management",
      "Leave and approval workflows",
      "Department-level access",
    ],
  },
  {
    icon: Database,
    title: "Inventory & Procurement",
    description:
      "Structure product, material, stock movement, supplier, purchase and warehouse records around the organization's operational needs.",
    points: [
      "Inventory movement tracking",
      "Purchase and supplier workflows",
      "Structured transaction records",
    ],
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Replace repetitive manual handoffs with application-driven processes, approval stages, ownership rules and status-based actions.",
    points: [
      "Configurable approval flows",
      "Task and status management",
      "Reduced spreadsheet dependency",
    ],
  },
  {
    icon: BarChart3,
    title: "Dashboards & Reporting",
    description:
      "Present relevant operational information through dashboards, filtered reports and exports aligned with management and team requirements.",
    points: [
      "Operational dashboards",
      "Role-relevant reporting",
      "Data exports and summaries",
    ],
  },
];

const modules = [
  {
    category: "Sales & Customer Management",
    items: [
      "Lead and Opportunity Management",
      "Customer and Account Records",
      "Quotation and Sales Workflows",
      "Follow-ups and Activity History",
    ],
  },
  {
    category: "Operations & Supply Chain",
    items: [
      "Purchase and Procurement",
      "Inventory and Warehouse",
      "Supplier and Material Records",
      "Production and Operations Tracking",
    ],
  },
  {
    category: "People & Administration",
    items: [
      "Employee Records",
      "Attendance and Leave Workflows",
      "Department and Role Management",
      "Internal Requests and Approvals",
    ],
  },
  {
    category: "Data & Management",
    items: [
      "Document Management",
      "Reports and Dashboards",
      "Audit-Friendly Activity History",
      "API and Third-Party Integrations",
    ],
  },
];

const deliveryApproach = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Discovery & Requirements",
    description:
      "Understand existing processes, user roles, data sources, reporting expectations, business rules and the problems the system must address.",
  },
  {
    step: "02",
    icon: GitBranch,
    title: "Architecture & Planning",
    description:
      "Define module boundaries, data relationships, permissions, integration points, implementation priorities and acceptance criteria.",
  },
  {
    step: "03",
    icon: Layers,
    title: "Development & Validation",
    description:
      "Develop the agreed functionality, validate important business rules and review workflows against documented requirements.",
  },
  {
    step: "04",
    icon: RefreshCw,
    title: "Deployment & Iteration",
    description:
      "Plan deployment, coordinate agreed data migration, validate user workflows and prioritize improvements based on feedback.",
  },
];

const governanceControls = [
  "Role-based access control",
  "Department-level permissions",
  "Input validation and business rules",
  "Approval and escalation workflows",
  "Audit-friendly activity tracking",
  "Secure API integration patterns",
  "Reporting and export permissions",
  "Backup and recovery planning",
];

const designPriorities = [
  {
    title: "Reliable Business Data",
    text: "Organize key records, relationships and validation rules to reduce duplication and improve consistency across agreed modules.",
  },
  {
    title: "Clear Ownership & Approvals",
    text: "Define who can create, review, approve and update records at each stage of a business workflow.",
  },
  {
    title: "Integration with Existing Systems",
    text: "Assess APIs, data formats and integration constraints before connecting accounting tools, communication services or other business applications.",
  },
  {
    title: "Maintainable Architecture",
    text: "Plan module boundaries and technical handoffs so future changes can be assessed without treating the entire platform as one indivisible feature.",
  },
];

const engagementModels = [
  {
    icon: Building2,
    title: "Direct Project Delivery",
    description:
      "Work with ADYANTA Technologies to define and develop a custom ERP, CRM or HRMS solution around your business requirements.",
  },
  {
    icon: Handshake,
    title: "White-Label & Subcontracting",
    description:
      "Explore delivery support for software agencies, IT consultancies and implementation partners that need additional development capacity.",
  },
  {
    icon: Network,
    title: "Strategic Technology Partnerships",
    description:
      "Discuss module development, integration work, delivery collaboration or ongoing technical support for suitable partner engagements.",
  },
  {
    icon: RefreshCw,
    title: "Enhancement & Modernization",
    description:
      "Extend existing business applications, improve selected workflows or assess migration and modernization options based on the current system.",
  },
];

const relatedLinks = [
  { label: "Software Services", to: "/services" },
  { label: "Technology Ecosystem", to: "/technology" },
  { label: "Industries We Serve", to: "/industries" },
  { label: "Portfolio", to: "/portfolio" },
];

export const ErpCrmTechHubPage: React.FC = () => {
  const erpCrmSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/erp-crm#service`,
    name: "Custom ERP, CRM & HRMS Development Services",
    description:
      "Custom enterprise software development for ERP, CRM, HRMS, inventory, procurement, business process automation, reporting and system integrations.",
    url: `${SITE_URL}/erp-crm`,
    serviceType: [
      "Custom ERP Development",
      "CRM Software Development",
      "HRMS Development",
      "Business Process Automation",
      "Enterprise Software Integration",
    ],
    provider: {
      "@type": "Organization",
      name: "ADYANTA Technologies Pvt. Ltd.",
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "Place", name: "Worldwide" },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/erp-crm#webpage`,
      url: `${SITE_URL}/erp-crm`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ERP, CRM and HRMS Development Capabilities",
      itemListElement: [
        "Custom ERP Development",
        "CRM and Sales Management",
        "HRMS and Employee Workflows",
        "Inventory and Procurement",
        "Business Process Automation",
        "Dashboards and Reporting",
        "Enterprise System Integrations",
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
        title="Custom ERP, CRM & HRMS Development | ADYANTA Technologies"
        description="Explore custom ERP, CRM and HRMS development by ADYANTA Technologies. Business workflow automation, inventory, procurement, employee management, reporting and enterprise integrations."
        canonicalPath="/erp-crm"
        schemaData={erpCrmSchema}
      />

      <BreadcrumbHero
        title="Custom ERP, CRM & HRMS Development"
        subtitle="Connect business processes, customer information, employee workflows and operational data through enterprise applications designed around your requirements."
        badge="Enterprise Application Engineering"
        breadcrumbs={[
          { label: "Technology", path: "/technology" },
          { label: "ERP, CRM & HRMS" },
        ]}
        bgImage="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Overview */}
        <section
          aria-labelledby="erp-crm-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Enterprise Application Engineering
                </p>

                <h1
                  id="erp-crm-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Business Software Built Around Your Operations
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
                  ADYANTA Technologies develops custom business applications
                  for organizations that need more control over their
                  workflows, operational records and reporting. ERP, CRM and
                  HRMS capabilities can be planned as connected modules or
                  as focused systems, depending on the business process,
                  technical constraints and project scope.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { icon: Layers, label: "ERP Engineering" },
                    { icon: Users, label: "CRM & HRMS" },
                    { icon: Workflow, label: "Workflow Automation" },
                    { icon: Database, label: "Business Data" },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground"
                    >
                      <Icon
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Discuss Your Requirements
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="h-full rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Settings2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Business System Priorities
                    </h2>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {[
                      "Connected business records",
                      "Role-based access and approvals",
                      "Customer and sales operations",
                      "Procurement and inventory",
                      "Employee workflows",
                      "Management reporting",
                      "Integration with existing systems",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-5 text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section
          aria-labelledby="erp-crm-capabilities-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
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
                ERP, CRM & HRMS Development Services
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Start with the business problem, define the required
                functionality and prioritize modules according to the
                agreed scope.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="group rounded-xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {capability.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {capability.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                      {capability.points.map((point) => (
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
            </div>
          </div>
        </section>

        {/* Modules */}
        <section
          aria-labelledby="erp-crm-modules-heading"
          className="bg-background py-14 sm:py-16"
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
                Business Modules for Connected Operations
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Select the modules relevant to your organization. Final
                functionality and integration requirements are confirmed
                during discovery and scope definition.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {modules.map((group) => (
                <article
                  key={group.category}
                  className="rounded-xl border border-border bg-card p-5 sm:p-6"
                >
                  <h3 className="font-display text-base font-bold text-foreground">
                    {group.category}
                  </h3>

                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-5 text-muted-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery approach */}
        <section
          aria-labelledby="erp-crm-delivery-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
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
                A Structured Enterprise Software Delivery Process
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                A clear delivery process helps align business expectations,
                technical implementation, validation and deployment planning.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {deliveryApproach.map((phase) => {
                const Icon = phase.icon;

                return (
                  <article
                    key={phase.step}
                    className="rounded-xl border border-border bg-background p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        PHASE {phase.step}
                      </span>
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {phase.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {phase.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Security and governance */}
        <section
          aria-labelledby="erp-crm-security-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Data & Governance
                </p>

                <h2
                  id="erp-crm-security-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Access Control, Data Quality & Workflow Governance
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Business systems may handle commercial records, customer
                  information and employee data. Security and governance
                  requirements should be defined around the application's
                  users, data sensitivity, operational processes and
                  deployment environment.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {governanceControls.map((control) => (
                    <div
                      key={control}
                      className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3.5"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-5 text-foreground">
                        {control}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="h-full rounded-xl border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center gap-2">
                    <LockKeyhole
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-foreground">
                      Architecture Priorities
                    </h3>
                  </div>

                  <div className="mt-5 space-y-5">
                    {designPriorities.map((priority) => (
                      <div key={priority.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {priority.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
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

        {/* Engagement models */}
        <section
          aria-labelledby="erp-crm-engagement-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Flexible Collaboration
              </p>

              <h2
                id="erp-crm-engagement-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Project Delivery & Technology Partnership Models
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Whether you need a business application for your organization
                or additional engineering capacity for a client engagement,
                discuss the delivery model, responsibilities and scope with
                ADYANTA Technologies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {engagementModels.map((model) => {
                const Icon = model.icon;

                return (
                  <article
                    key={model.title}
                    className="rounded-xl border border-border bg-background p-5 transition-colors hover:border-amber-500/40 sm:p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {model.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {model.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-3 rounded-xl border border-amber-500/30 bg-background p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Have an ERP or CRM delivery requirement?
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Share your project scope, required modules, timeline and
                  preferred collaboration model.
                </p>
              </div>

              <Link
                to="/get-a-quote"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Related navigation */}
        <section
          aria-labelledby="erp-crm-related-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="erp-crm-related-heading"
                className="font-display text-2xl font-bold text-foreground"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                Learn more about our software services, technology
                capabilities, industry focus and project portfolio.
              </p>

              <nav
                aria-label="Related pages"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {relatedLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="inline-flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:hover:text-amber-400"
                  >
                    {item.label}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          aria-labelledby="erp-crm-final-cta-heading"
          className="border-t border-border/60 bg-card py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="erp-crm-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Turn Business Processes into Connected Systems
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discuss a custom ERP, CRM or HRMS platform, targeted workflow
              improvement or enterprise software delivery partnership.
              We can use your requirements to define an appropriate project
              scope and next steps.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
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

export default ErpCrmTechHubPage;