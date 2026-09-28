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
  ExternalLink,
  Code2,
  LockKeyhole,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const MobileTechHubPage: React.FC = () => {
  const mobileSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/mobile-app-development#service`,
    name: "Mobile App Development for Android & iOS",
    description:
      "ADYANTA Technologies develops mobile applications for Android and iOS with offline-first workflows, API integrations, push notifications, device capabilities, secure authentication and field-ready application architecture.",
    url: `${SITE_URL}/mobile-app-development`,
    serviceType:
      "Android and iOS Mobile Application Development",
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
      "@id": `${SITE_URL}/mobile-app-development#webpage`,
      url: `${SITE_URL}/mobile-app-development`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mobile Application Development Capabilities",
      itemListElement: [
        "Android App Development",
        "iOS App Development",
        "Cross-Platform Mobile Development",
        "Offline-First Applications",
        "Push Notification Integration",
        "GPS & Location Services",
        "Camera & Barcode Integration",
        "Biometric Authentication",
        "API & Backend Integration",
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

  const capabilities = [
    {
      icon: Smartphone,
      title: "Android & iOS Applications",
      description:
        "Build mobile applications for Android and iOS around the business workflows, user roles, backend services and device capabilities required by the project.",
    },
    {
      icon: WifiOff,
      title: "Offline-First Mobile Workflows",
      description:
        "Design local data capture, queued actions and synchronization patterns for field applications that must continue working when connectivity is limited.",
    },
    {
      icon: Bell,
      title: "Push Notifications & Alerts",
      description:
        "Integrate application notifications for reminders, workflow updates, operational alerts and user-specific events.",
    },
    {
      icon: Fingerprint,
      title: "Secure Authentication",
      description:
        "Implement appropriate application authentication and device-level security capabilities, including biometric authentication where supported by the use case.",
    },
    {
      icon: MapPin,
      title: "GPS & Location Services",
      description:
        "Use location services for field inspections, service operations, attendance workflows, delivery tracking and other location-aware applications.",
    },
    {
      icon: Camera,
      title: "Camera & Device Integration",
      description:
        "Connect cameras, barcode or QR scanning and other supported device capabilities to application workflows where required.",
    },
  ];

  const architectureAreas = [
    "Offline Data Capture",
    "Local SQLite Storage",
    "Background Synchronization",
    "REST API Integration",
    "Push Notifications",
    "GPS & Location Services",
    "Camera & QR/Barcode Scanning",
    "Biometric Authentication",
    "Role-Based Application Access",
    "Secure Session Management",
    "Media Upload & Processing",
    "Error Recovery & Retry Workflows",
  ];

  const deliveryApproach = [
    {
      step: "01",
      title: "Mobile Use-Case Discovery",
      description:
        "Map users, field conditions, devices, workflows, connectivity constraints and backend dependencies before application architecture is finalized.",
    },
    {
      step: "02",
      title: "Application Architecture",
      description:
        "Define screens, navigation, data flows, local storage, APIs, authentication and device integrations around the agreed requirements.",
    },
    {
      step: "03",
      title: "Development & Integration",
      description:
        "Develop the mobile application, integrate backend APIs and implement offline synchronization, notifications and required device capabilities.",
    },
    {
      step: "04",
      title: "Testing & Release",
      description:
        "Validate workflows across supported devices, connectivity states and application scenarios before production release and maintenance.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Mobile App Development for Android & iOS | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' Android and iOS mobile app development capabilities including offline-first apps, React Native, API integration, push notifications, GPS, camera scanning, biometric authentication and field applications."
        canonicalPath="/mobile-app-development"
        schemaData={mobileSchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Mobile App Development for Android & iOS"
        subtitle="Engineer dependable mobile applications for field teams, enterprise users, customer workflows and citizen-facing services with secure APIs, offline-ready architecture and device integrations."
        badge="Mobile Engineering Technology Practice"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "Mobile App Development",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            INTRODUCTION
        ======================================================= */}

        <section
          aria-labelledby="mobile-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Mobile Application Engineering
                </p>

                <h1
                  id="mobile-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Field-Ready Android & iOS Applications
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies develops mobile applications around
                  practical business workflows, mobile APIs, device
                  capabilities and real-world connectivity conditions.
                  Applications can be designed for enterprise users,
                  field operators, customers and citizen-facing services.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <Smartphone
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    Android & iOS
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <WifiOff
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Offline-First
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-emerald-700"
                      aria-hidden="true"
                    />
                    Secure Mobile Delivery
                  </span>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Code2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2 className="font-display text-lg font-bold text-foreground">
                      Mobile Engineering Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Android and iOS application development",
                      "Offline data capture and sync",
                      "REST API and backend integration",
                      "Push notifications",
                      "GPS and field operations",
                      "Camera and QR/barcode workflows",
                      "Biometric authentication",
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
          aria-labelledby="mobile-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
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
                Mobile App Development Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Mobile applications are designed around the required
                platform strategy, backend integration, device features and
                operating environment of each project.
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
            ARCHITECTURE
        ======================================================= */}

        <section
          aria-labelledby="mobile-architecture-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Application Architecture
                </p>

                <h2
                  id="mobile-architecture-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Mobile Architecture & Integration Components
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Applications that support field operations or unreliable
                  connectivity can use local storage and synchronization
                  workflows so users can continue relevant work and sync
                  data when connectivity becomes available.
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

                      <span className="text-xs font-medium text-foreground">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2">
                    <Database
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Offline-First Processing
                    </h3>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-muted-foreground">
                    For suitable use cases, local application storage can
                    temporarily hold field records, actions or media while
                    connectivity is unavailable. Synchronization rules then
                    reconcile the local state with backend services.
                  </p>

                  <div className="mt-5 space-y-3">
                    {[
                      "Capture data locally",
                      "Queue required actions",
                      "Detect connectivity",
                      "Synchronize with backend",
                      "Handle retries and failures",
                    ].map((step, index) => (
                      <div
                        key={step}
                        className="flex items-center gap-3"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-[#071A3D]">
                          {index + 1}
                        </span>

                        <span className="text-xs font-medium text-foreground">
                          {step}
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
            DEVICE & FIELD USE CASES
        ======================================================= */}

        <section
          aria-labelledby="mobile-use-cases-heading"
          className="border-t border-border/60 bg-card py-14"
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
                Mobile applications can support workflows where users need
                access to enterprise processes, customer services, field
                data or device capabilities away from a traditional desktop
                environment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: MapPin,
                  title: "Field Inspections",
                  text: "Capture inspection information, location data, media and field observations from mobile devices.",
                },
                {
                  icon: Workflow,
                  title: "Workflow Operations",
                  text: "Move approvals, assignments, status updates and operational actions into mobile workflows.",
                },
                {
                  icon: Camera,
                  title: "Scanning & Evidence",
                  text: "Use camera and scanning capabilities for QR, barcode, document or visual evidence workflows.",
                },
                {
                  icon: Bell,
                  title: "Alerts & Notifications",
                  text: "Deliver application updates, reminders and workflow events through mobile notifications.",
                },
              ].map((useCase) => {
                const Icon = useCase.icon;

                return (
                  <article
                    key={useCase.title}
                    className="rounded-xl border border-border bg-background p-6"
                  >
                    <Icon
                      className="h-6 w-6 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {useCase.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-muted-foreground">
                      {useCase.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            SECURITY
        ======================================================= */}

        <section
          aria-labelledby="mobile-security-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Mobile Security
                </p>

                <h2
                  id="mobile-security-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Secure Authentication, Data & API Integration
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Mobile applications should protect sessions, API
                  communication, sensitive data and user permissions
                  according to the application's risk profile and backend
                  architecture.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Secure API Communication",
                    "Role-Based Access",
                    "Authentication & Session Controls",
                    "Biometric Authentication",
                    "Secure Local Data Handling",
                    "Input & Payload Validation",
                    "Media Upload Controls",
                    "Error & Session Recovery",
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
                      Security Design Priorities
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Least-Privilege Access",
                        text: "Expose only the application data and workflows required for each user role.",
                      },
                      {
                        title: "Backend-Centric Validation",
                        text: "Critical validation and authorization should remain enforced by the backend rather than relying only on the mobile client.",
                      },
                      {
                        title: "Controlled Device Storage",
                        text: "Local application storage should be limited and structured around the data the application actually requires.",
                      },
                      {
                        title: "Secure Integration",
                        text: "Mobile applications can connect to defined APIs and services through controlled authentication and communication patterns.",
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
            DELIVERY APPROACH
        ======================================================= */}

        <section
          aria-labelledby="mobile-delivery-heading"
          className="border-t border-border/60 bg-card py-14"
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
                Mobile Application Engineering Process
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                The delivery process aligns the mobile experience with
                backend systems, device capabilities, connectivity
                conditions and the operational workflow of the application.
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
            CONSULTATION
        ======================================================= */}

        <section
          aria-labelledby="mobile-consultation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Mobile App Consultation
                  </p>

                  <h2
                    id="mobile-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Define Your Android or iOS Application Scope
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Discuss application workflows, offline requirements,
                    APIs, notifications, GPS, device integrations,
                    authentication and backend architecture with the
                    ADYANTA Technologies team.
                  </p>
                </div>

                <Link
                  to="/get-a-quote"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Request Mobile App Scope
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
          aria-labelledby="mobile-navigation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="mobile-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore software services, enterprise technologies,
                  industries and verified production capabilities related
                  to mobile application engineering.
                </p>
              </div>

              <nav
                aria-label="Mobile technology related navigation"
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
                  to="/contact"
                  className="inline-flex items-center justify-between rounded-lg bg-amber-500 px-4 py-3 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Contact ADYANTA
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

        <section className="border-t border-border/60 bg-background py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Build Your Next Mobile Application
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Plan an Android or iOS application for enterprise users,
              field teams, customers or citizen-facing services with
              architecture aligned to your business and backend systems.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Mobile Project
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-card px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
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