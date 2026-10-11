import React from "react";
import { Link } from "react-router-dom";
import {
  Smartphone,
  WifiOff,
  Bell,
  Fingerprint,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Camera,
  Database,
  Workflow,
  Code2,
  LockKeyhole,
  GitBranch,
  RefreshCw,
  Handshake,
  Building2,
  ClipboardCheck,
  Network,
  Layers,
  Cloud,
  ScanLine,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const capabilities = [
  {
    icon: Smartphone,
    title: "Android & iOS App Development",
    description:
      "Develop mobile applications around your business workflows, user journeys, backend services and supported device capabilities.",
    points: [
      "Business and customer-facing applications",
      "Mobile interfaces for operational workflows",
      "Platform-specific implementation where needed",
    ],
  },
  {
    icon: Layers,
    title: "Cross-Platform Applications",
    description:
      "Evaluate cross-platform development for projects that need to share application logic and user experiences across supported mobile platforms.",
    points: [
      "Shared application functionality",
      "Consistent user journeys",
      "Platform-specific features when required",
    ],
  },
  {
    icon: WifiOff,
    title: "Offline-First Mobile Workflows",
    description:
      "Design local data capture, queued actions and synchronization workflows for applications used in locations with intermittent connectivity.",
    points: [
      "Local data storage",
      "Synchronization and retry handling",
      "Connectivity-aware user experiences",
    ],
  },
  {
    icon: Network,
    title: "API & Backend Integration",
    description:
      "Connect mobile applications with existing business systems, backend services and authorized third-party APIs.",
    points: [
      "REST API integration",
      "Authentication and session handling",
      "Structured request and error handling",
    ],
  },
  {
    icon: Bell,
    title: "Push Notifications & Alerts",
    description:
      "Integrate mobile notifications for relevant reminders, assignments, workflow changes and application events.",
    points: [
      "Event-driven notifications",
      "User-specific alerts",
      "Notification preferences where required",
    ],
  },
  {
    icon: Fingerprint,
    title: "Authentication & Device Security",
    description:
      "Implement suitable authentication, session controls and supported biometric features according to the application's security requirements.",
    points: [
      "Authentication flows",
      "Biometric options where supported",
      "Controlled session and local data handling",
    ],
  },
];

const architectureAreas = [
  "Local Data Storage",
  "Offline Data Capture",
  "Background Synchronization",
  "REST API Integration",
  "Push Notifications",
  "GPS & Location Services",
  "Camera Integration",
  "QR & Barcode Scanning",
  "Biometric Authentication",
  "Role-Based Application Access",
  "Media Upload Workflows",
  "Retry & Error Recovery",
];

const deliveryApproach = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Discovery & Requirements",
    description:
      "Understand target users, business goals, device requirements, field conditions, connectivity constraints and backend dependencies.",
  },
  {
    step: "02",
    icon: GitBranch,
    title: "Architecture & UX Planning",
    description:
      "Define navigation, screens, data flows, API contracts, authentication, local storage and platform-specific requirements.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Development & Integration",
    description:
      "Implement agreed mobile functionality, connect backend services and validate device integrations and important workflows.",
  },
  {
    step: "04",
    icon: RefreshCw,
    title: "Testing & Release",
    description:
      "Test supported devices, connectivity scenarios, application states and release requirements before deployment and subsequent improvements.",
  },
];

const securityControls = [
  "Secure API communication",
  "Role-based access controls",
  "Authentication and session handling",
  "Biometric authentication where appropriate",
  "Controlled local data storage",
  "Input and payload validation",
  "Media upload safeguards",
  "Error and session recovery",
];

const securityPriorities = [
  {
    title: "Backend-Enforced Authorization",
    description:
      "Critical permissions and business rules should be validated by backend services, not only by the mobile interface.",
  },
  {
    title: "Appropriate Local Data Handling",
    description:
      "Store only the data required for the application and define suitable controls for sensitive information kept on a device.",
  },
  {
    title: "Reliable Synchronization",
    description:
      "For offline workflows, define retry behavior, conflict handling and clear user feedback when synchronization is delayed or unsuccessful.",
  },
  {
    title: "Privacy-Aware Device Features",
    description:
      "Request location, camera and other device permissions only when needed, with behavior aligned to the application's purpose.",
  },
];

const useCases = [
  {
    icon: MapPin,
    title: "Field Service & Inspections",
    description:
      "Capture field observations, service records, inspection details and location information from supported devices.",
  },
  {
    icon: ScanLine,
    title: "Inventory & Scanning",
    description:
      "Support QR or barcode workflows for inventory checks, asset identification and operational record updates.",
  },
  {
    icon: Workflow,
    title: "Enterprise Workflows",
    description:
      "Bring task assignments, approvals, status updates and selected ERP or CRM functions to mobile users.",
  },
  {
    icon: Camera,
    title: "Media & Evidence Capture",
    description:
      "Capture and upload images, documents or other media for inspections, service records and field reporting.",
  },
  {
    icon: Bell,
    title: "Customer & Service Apps",
    description:
      "Build mobile experiences for service requests, notifications, customer interactions and selected self-service journeys.",
  },
  {
    icon: Cloud,
    title: "Connected Business Systems",
    description:
      "Connect mobile experiences with backend platforms and authorized services through defined API integration points.",
  },
];

const engagementModels = [
  {
    icon: Building2,
    title: "Direct Mobile App Projects",
    description:
      "Discuss a new Android or iOS application, an existing product enhancement or a mobile workflow for your organization.",
  },
  {
    icon: Handshake,
    title: "White-Label & Subcontracting",
    description:
      "Explore mobile development support for software agencies, consultancies and delivery partners that need additional engineering capacity.",
  },
  {
    icon: Network,
    title: "Technology Partnerships",
    description:
      "Discuss API integration, mobile modules, backend-connected applications or ongoing development support for suitable engagements.",
  },
  {
    icon: RefreshCw,
    title: "Existing App Enhancement",
    description:
      "Assess usability improvements, new features, integration work or maintenance requirements for an existing mobile application.",
  },
];

const relatedLinks = [
  { label: "Software Services", to: "/services" },
  { label: "Technology Ecosystem", to: "/technology" },
  { label: "ERP, CRM & HRMS", to: "/erp-crm" },
  { label: "Portfolio", to: "/portfolio" },
];

export const MobileTechHubPage: React.FC = () => {
  const mobileSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/mobile-app-development#service`,
    name: "Mobile App Development for Android & iOS",
    description:
      "Mobile application development for Android and iOS, including cross-platform applications, offline-first workflows, API integration, push notifications, location services and field operations applications.",
    url: `${SITE_URL}/mobile-app-development`,
    serviceType: [
      "Android App Development",
      "iOS App Development",
      "Cross-Platform Mobile Development",
      "Mobile API Integration",
      "Offline-First Application Development",
      "Enterprise Mobile Applications",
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
      "@id": `${SITE_URL}/mobile-app-development#webpage`,
      url: `${SITE_URL}/mobile-app-development`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mobile Application Development Capabilities",
      itemListElement: [
        "Android App Development",
        "iOS App Development",
        "Cross-Platform Mobile Applications",
        "Offline-First Mobile Workflows",
        "API and Backend Integration",
        "Push Notifications",
        "GPS and Location Services",
        "Camera and Barcode Integration",
        "Authentication and Device Security",
        "Field Operations Applications",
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
        title="Mobile App Development Company | Android & iOS | ADYANTA"
        description="ADYANTA Technologies offers mobile app development for Android and iOS, cross-platform apps, offline-first workflows, API integration, push notifications and enterprise field applications."
        canonicalPath="/mobile-app-development"
        schemaData={mobileSchema}
      />

      <BreadcrumbHero
        title="Mobile App Development for Android & iOS"
        subtitle="Build mobile experiences for customers, enterprise users and field teams with carefully planned application architecture, backend integrations and device capabilities."
        badge="Mobile Application Engineering"
        breadcrumbs={[
          { label: "Technology", path: "/technology" },
          { label: "Mobile App Development" },
        ]}
        bgImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Overview */}
        <section
          aria-labelledby="mobile-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Mobile Application Engineering
                </p>

                <h1
                  id="mobile-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Mobile Applications Designed Around Real Workflows
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
                  ADYANTA Technologies develops mobile applications for
                  business operations, customer experiences and field
                  workflows. Application architecture is planned around
                  user needs, supported devices, backend systems,
                  connectivity conditions and the agreed project scope.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { icon: Smartphone, label: "Android & iOS" },
                    { icon: Layers, label: "Cross-Platform Apps" },
                    { icon: WifiOff, label: "Offline-First Workflows" },
                    { icon: ShieldCheck, label: "Security-Aware Design" },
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
                    Discuss Your App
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
                    <Code2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Mobile Engineering Focus
                    </h2>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {[
                      "Android and iOS development",
                      "Cross-platform application planning",
                      "Offline data capture and synchronization",
                      "API and backend integration",
                      "Push notifications and alerts",
                      "Location and scanning workflows",
                      "Authentication and access controls",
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
          aria-labelledby="mobile-capabilities-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="mobile-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Mobile App Development Services
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Choose an application approach based on your audience,
                required features, integration needs, budget and supported
                devices.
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

        {/* Architecture */}
        <section
          aria-labelledby="mobile-architecture-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Application Architecture
                </p>

                <h2
                  id="mobile-architecture-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Architecture, Device Features & Integrations
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Application architecture depends on the features,
                  supported platforms, backend contracts and operational
                  conditions. The following components can be considered
                  where they fit the project requirements.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {architectureAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-foreground">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center gap-2">
                    <Database
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-foreground">
                      How Offline-First Workflows Can Work
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    For suitable applications, local storage and queued
                    actions can let users continue selected tasks when
                    network access is unavailable. The application can
                    then synchronize with backend services when connectivity
                    returns.
                  </p>

                  <ol className="mt-5 space-y-3">
                    {[
                      "Capture supported data locally",
                      "Queue actions that need synchronization",
                      "Check connectivity and sync conditions",
                      "Send pending changes to backend services",
                      "Handle retries, conflicts and failures",
                    ].map((step, index) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-[#071A3D]">
                          {index + 1}
                        </span>
                        <span className="pt-0.5 text-sm leading-5 text-foreground">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-5 rounded-lg border border-border bg-background p-3 text-xs leading-5 text-muted-foreground">
                    Synchronization behavior, conflict resolution and
                    offline data availability should be specified and
                    tested for each application's use case.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section
          aria-labelledby="mobile-use-cases-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Practical Applications
              </p>

              <h2
                id="mobile-use-cases-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Mobile Solutions for Field & Enterprise Operations
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Mobile apps can extend selected business processes to users
                working away from desktop systems, including field teams,
                service personnel and customers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {useCases.map((useCase) => {
                const Icon = useCase.icon;

                return (
                  <article
                    key={useCase.title}
                    className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {useCase.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {useCase.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Security */}
        <section
          aria-labelledby="mobile-security-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Mobile Security
                </p>

                <h2
                  id="mobile-security-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Secure Authentication, Data & API Communication
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Mobile security should be considered across the client,
                  backend APIs, device storage, authentication flow and
                  permissions. The exact controls depend on the data
                  involved and the application's risk profile.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {securityControls.map((control) => (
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
                      Security Design Priorities
                    </h3>
                  </div>

                  <div className="mt-5 space-y-5">
                    {securityPriorities.map((priority) => (
                      <div key={priority.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {priority.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {priority.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Delivery approach */}
        <section
          aria-labelledby="mobile-delivery-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="mobile-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                A Structured Mobile Application Delivery Process
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Requirements, architecture, implementation and validation
                are aligned to the intended user experience and agreed
                technical scope.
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

        {/* Engagement models */}
        <section
          aria-labelledby="mobile-partnerships-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Flexible Collaboration
              </p>

              <h2
                id="mobile-partnerships-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Mobile Development Projects & Technology Partnerships
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Whether you need a new mobile product or additional
                engineering support for an existing delivery team, discuss
                the scope, responsibilities and preferred engagement model
                with ADYANTA Technologies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {engagementModels.map((model) => {
                const Icon = model.icon;

                return (
                  <article
                    key={model.title}
                    className="rounded-xl border border-border bg-card p-5 transition-all hover:border-amber-500/40 hover:shadow-sm sm:p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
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

            <div className="mt-7 flex flex-col gap-4 rounded-xl border border-amber-500/30 bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Planning a mobile project or delivery partnership?
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Share the target platforms, required features, integration
                  needs and expected engagement model.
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
          aria-labelledby="mobile-related-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="mobile-related-heading"
                className="font-display text-2xl font-bold text-foreground"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                Explore related software services, enterprise technology
                capabilities and examples of work relevant to your project.
              </p>

              <nav
                aria-label="Related technology pages"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {relatedLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="inline-flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:hover:text-amber-400"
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
          aria-labelledby="mobile-final-cta-heading"
          className="border-t border-border/60 bg-background py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="mobile-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Bring Your Mobile App Idea to the Next Stage
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discuss an Android or iOS application, an offline-capable
              field workflow, a backend integration or mobile development
              support for your existing delivery team.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Start Your Mobile Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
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

export default MobileTechHubPage;