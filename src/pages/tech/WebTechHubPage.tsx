import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Zap,
  Search,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Gauge,
  Workflow,
  LockKeyhole,
  FileSearch,
  ExternalLink,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const WebTechHubPage: React.FC = () => {
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/web-development#service`,
    name: "Corporate Web Development & Technical SEO Services",
    description:
      "ADYANTA Technologies develops high-performance corporate websites, React and TypeScript web applications, enterprise portals, CMS platforms and technical SEO architectures.",
    url: `${SITE_URL}/web-development`,
    serviceType:
      "Corporate Web Development and Technical SEO",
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
      "@id": `${SITE_URL}/web-development#webpage`,
      url: `${SITE_URL}/web-development`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development Capabilities",
      itemListElement: [
        "Corporate Website Development",
        "React & TypeScript Development",
        "Enterprise Web Applications",
        "Technical SEO",
        "Structured Data & Schema",
        "Content Management Systems",
        "Performance Optimization",
        "Web Security",
        "API Integration",
        "Responsive Web Architecture",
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
      icon: Globe,
      title: "Corporate Web Platforms",
      description:
        "Design responsive corporate websites and enterprise web platforms around brand requirements, business workflows, content architecture and conversion paths.",
    },
    {
      icon: Code2,
      title: "React & TypeScript Applications",
      description:
        "Build maintainable frontend architectures using component-driven development, structured routing, reusable UI systems and typed application logic.",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Optimize assets, rendering, images, application structure and delivery workflows to improve practical page performance and user experience.",
    },
    {
      icon: Search,
      title: "Technical SEO Architecture",
      description:
        "Implement crawlable page structures, metadata, canonical URLs, internal linking, structured data and search-friendly content architecture.",
    },
    {
      icon: Database,
      title: "CMS & Content Operations",
      description:
        "Connect websites with administrative content workflows for services, portfolios, articles, FAQs, media and other managed website content.",
    },
    {
      icon: ShieldCheck,
      title: "Web Security & Access Controls",
      description:
        "Apply appropriate authentication, authorization, input validation, secure API integration and application-level security practices.",
    },
  ];

  const architectureAreas = [
    "Responsive Web Architecture",
    "React & TypeScript Frontends",
    "Reusable Component Systems",
    "REST API Integration",
    "CMS & Content Management",
    "Technical SEO Metadata",
    "Canonical & Internal Linking",
    "JSON-LD Structured Data",
    "Responsive Image Optimization",
    "Caching & Asset Optimization",
    "Accessibility & Semantic HTML",
    "Application Security Controls",
  ];

  const deliveryApproach = [
    {
      step: "01",
      title: "Discovery & Information Architecture",
      description:
        "Define business objectives, target users, content hierarchy, page structure, navigation and required integrations.",
    },
    {
      step: "02",
      title: "UI & Application Architecture",
      description:
        "Establish component structure, page layouts, frontend patterns, content models and backend integration requirements.",
    },
    {
      step: "03",
      title: "Development & Optimization",
      description:
        "Implement the website or web application with responsive behavior, performance work, SEO foundations and required functionality.",
    },
    {
      step: "04",
      title: "Validation & Production",
      description:
        "Validate responsive behavior, forms, links, metadata, accessibility, integrations and production configuration before release.",
    },
  ];

  const seoCapabilities = [
    "Title & Meta Description Architecture",
    "Canonical URL Management",
    "Semantic Heading Structure",
    "Breadcrumb Navigation",
    "Internal Link Architecture",
    "Open Graph & Social Metadata",
    "JSON-LD Structured Data",
    "Sitemap-Friendly Page Structure",
    "Indexability Controls",
    "Image Alt Text & Optimization",
    "Mobile Responsive Experience",
    "Search-Focused Content Architecture",
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Corporate Web Development, React & Technical SEO | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' corporate web development capabilities including React, TypeScript, enterprise web platforms, CMS, technical SEO, structured data, performance optimization, responsive architecture and web security."
        canonicalPath="/web-development"
        schemaData={webSchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="High-Performance Corporate Web Development"
        subtitle="Build responsive corporate websites, enterprise web applications and search-friendly digital platforms with modern frontend architecture, technical SEO, content management and security controls."
        badge="Frontend & Web Architecture Technology Practice"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "Web Development",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            INTRODUCTION
        ======================================================= */}

        <section
          aria-labelledby="web-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Web Engineering Practice
                </p>

                <h1
                  id="web-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Corporate Websites, Enterprise Web Applications & Technical SEO
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies develops modern web platforms around
                  performance, maintainability, responsive experience,
                  discoverability and business requirements. Projects can
                  range from corporate websites and content-managed portals
                  to React-based enterprise applications and integrated
                  digital platforms.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <Globe
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    Web Development
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Search
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Technical SEO
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Gauge
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Performance Engineering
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
                      Web Engineering Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Corporate websites and digital platforms",
                      "React and TypeScript applications",
                      "Responsive component architectures",
                      "Technical SEO and structured data",
                      "CMS and content workflows",
                      "API and third-party integrations",
                      "Web security and accessibility",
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
          aria-labelledby="web-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="web-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Corporate Web & Application Development Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Website architecture can be tailored for content-heavy
                corporate environments, enterprise workflows, marketing
                operations, customer portals or application-driven business
                systems.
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
            WEB ARCHITECTURE
        ======================================================= */}

        <section
          aria-labelledby="web-architecture-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Application Architecture
                </p>

                <h2
                  id="web-architecture-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Modern Web Architecture Components
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Web platforms can combine frontend components, backend
                  services, content systems, APIs and SEO infrastructure into
                  a maintainable architecture matched to the project's
                  business requirements.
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
                    <Workflow
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Content & Application Flow
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "User Interface",
                        text: "Responsive pages and application views provide the primary interaction layer for visitors and users.",
                      },
                      {
                        title: "Application Logic",
                        text: "Frontend and backend logic process forms, workflows, content and business rules.",
                      },
                      {
                        title: "Data & APIs",
                        text: "Structured data and APIs connect the web layer to business applications and external services.",
                      },
                      {
                        title: "Search & Content Layer",
                        text: "Metadata, structured data and internal linking support discoverability alongside managed content.",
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
            TECHNICAL SEO
        ======================================================= */}

        <section
          aria-labelledby="web-seo-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Search Architecture
                </p>

                <h2
                  id="web-seo-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Technical SEO & Search-Friendly Web Architecture
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Technical SEO is treated as part of the web architecture,
                  covering page metadata, canonicalization, semantic
                  structure, internal navigation, structured data, indexing
                  controls and image optimization.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {seoCapabilities.map((capability) => (
                    <div
                      key={capability}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background p-3.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-medium text-foreground">
                        {capability}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2">
                    <FileSearch
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Search & Content Priorities
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Crawlable Structure",
                        text: "Use semantic HTML, clear headings and accessible navigation so important content is discoverable by users and search systems.",
                      },
                      {
                        title: "Intent-Based Pages",
                        text: "Create dedicated service, technology, industry and case-study pages around clear information architecture.",
                      },
                      {
                        title: "Structured Data",
                        text: "Use appropriate schema markup to describe organizations, services, articles, FAQs and page relationships.",
                      },
                      {
                        title: "Internal Linking",
                        text: "Connect related pages through contextual internal links that support both users and site discovery.",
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
            PERFORMANCE & SECURITY
        ======================================================= */}

        <section
          aria-labelledby="web-performance-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Operational Priorities
              </p>

              <h2
                id="web-performance-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Performance, Accessibility & Web Security
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                A production website should balance visual quality,
                functionality, performance, accessibility and security
                rather than optimizing one concern in isolation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-card p-6">
                <Zap
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Performance Engineering
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Optimize bundles, images, rendering, caching and page
                  structure according to the actual application architecture
                  and content requirements.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6">
                <ShieldCheck
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Accessibility
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Use semantic HTML, accessible labels, keyboard navigation,
                  visible focus states and appropriate ARIA support where
                  required.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6">
                <LockKeyhole
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Web Security
                </h3>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Apply validation, authentication, authorization, secure
                  integrations and appropriate application-level security
                  practices.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================================================
            DELIVERY APPROACH
        ======================================================= */}

        <section
          aria-labelledby="web-delivery-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="web-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Web Design, Development & Deployment Process
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Web delivery follows a structured process from information
                architecture and frontend implementation through SEO,
                testing and production deployment.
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
            CONSULTATION CTA
        ======================================================= */}

        <section
          aria-labelledby="web-consultation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Web Platform Consultation
                  </p>

                  <h2
                    id="web-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    Plan Your Corporate Website or Web Application
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Discuss website architecture, React development, CMS,
                    technical SEO, performance, APIs, accessibility or
                    enterprise web application requirements with ADYANTA
                    Technologies.
                  </p>
                </div>

                <Link
                  to="/get-a-quote"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Request Web Platform Consultation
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
          aria-labelledby="web-navigation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="web-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore software services, technology practices,
                  enterprise solutions and verified production capabilities
                  related to web engineering.
                </p>
              </div>

              <nav
                aria-label="Web development related navigation"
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
              Build a High-Performance Digital Platform
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Plan your corporate website, enterprise web application,
              React platform, CMS implementation or technical SEO
              architecture with ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Web Project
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