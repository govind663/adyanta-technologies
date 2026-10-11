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
  // ExternalLink,
  Smartphone,
  Layers3,
  Accessibility,
  Handshake,
  ClipboardCheck,
  Rocket,
  // Network,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const PAGE_URL = `${SITE_URL}/web-development`;

const capabilities = [
  {
    icon: Globe,
    title: "Corporate Website Development",
    description:
      "Create responsive corporate websites with clear information architecture, service pages, brand-aligned layouts and conversion-focused user journeys.",
    points: [
      "Corporate and service websites",
      "Landing pages and lead-generation flows",
      "Responsive navigation and layouts",
    ],
  },
  {
    icon: Code2,
    title: "React & TypeScript Applications",
    description:
      "Develop component-driven frontend experiences with reusable UI patterns, typed application logic and maintainable routing structures.",
    points: [
      "Reusable component architecture",
      "Structured routes and page layouts",
      "Typed frontend development",
    ],
  },
  {
    icon: Zap,
    title: "Performance Engineering",
    description:
      "Improve loading and interaction experience through appropriate asset handling, rendering improvements, image optimization and delivery configuration.",
    points: [
      "Asset and image optimization",
      "Rendering and bundle review",
      "Core Web Vitals-oriented improvements",
    ],
  },
  {
    icon: Search,
    title: "Technical SEO Architecture",
    description:
      "Build search-friendly page structures with relevant metadata, canonical URLs, semantic headings, internal links and appropriate structured data.",
    points: [
      "Metadata and canonical management",
      "Internal linking architecture",
      "Indexability and structured data",
    ],
  },
  {
    icon: Database,
    title: "CMS & Content Operations",
    description:
      "Support managed content workflows for services, portfolios, articles, FAQs, media and other business website content.",
    points: [
      "Content model planning",
      "CMS and API integration",
      "Maintainable publishing workflows",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Web Security & Access Controls",
    description:
      "Build security considerations into web application design through validation, authentication, authorization and secure integration patterns.",
    points: [
      "Input validation",
      "Access-control design",
      "Secure API integration",
    ],
  },
];

const architectureAreas = [
  "Responsive Web Architecture",
  "React & TypeScript Frontends",
  "Reusable Component Systems",
  "REST API Integration",
  "CMS & Content Management",
  "Technical SEO Metadata",
  "Canonical URL Management",
  "JSON-LD Structured Data",
  "Responsive Image Optimization",
  "Caching & Asset Optimization",
  "Semantic HTML & Accessibility",
  "Application Security Controls",
];

const seoCapabilities = [
  "Title & Meta Description Planning",
  "Canonical URL Management",
  "Semantic Heading Hierarchy",
  "Breadcrumb Navigation",
  "Contextual Internal Linking",
  "Open Graph Metadata",
  "Relevant JSON-LD Schema",
  "XML Sitemap Compatibility",
  "Robots & Indexability Review",
  "Image Alt Text & Optimization",
  "Mobile-Friendly Page Layouts",
  "Search-Intent-Based Content",
];

const performancePriorities = [
  {
    icon: Gauge,
    title: "Loading & Runtime Performance",
    description:
      "Review asset sizes, rendering behavior, code delivery and caching opportunities based on the actual application and hosting setup.",
  },
  {
    icon: Accessibility,
    title: "Accessibility & Usability",
    description:
      "Use semantic HTML, keyboard-friendly interactions, accessible labels, visible focus indicators and appropriate contrast.",
  },
  {
    icon: LockKeyhole,
    title: "Security & Data Handling",
    description:
      "Consider validation, authorization, secure form processing, API permissions and safe handling of application errors.",
  },
];

const deliveryPhases = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Discovery & Information Architecture",
    description:
      "Define business objectives, target audiences, content hierarchy, navigation, required pages and integration requirements.",
  },
  {
    step: "02",
    icon: Layers3,
    title: "UI & Application Architecture",
    description:
      "Plan responsive layouts, component structure, frontend patterns, content models and application integration boundaries.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Development & Optimization",
    description:
      "Implement the agreed website or application features, responsive behavior, SEO foundations and performance improvements.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Testing & Production Handover",
    description:
      "Validate layouts, forms, navigation, metadata, accessibility and integrations within the agreed release scope.",
  },
];

const engagementModels = [
  {
    icon: Globe,
    title: "Corporate Website Projects",
    description:
      "Build or modernize a corporate website with service architecture, business messaging, responsive layouts and lead-generation journeys.",
  },
  {
    icon: Workflow,
    title: "Web Application Development",
    description:
      "Develop application interfaces, business workflows, dashboards and API-connected experiences around defined functional requirements.",
  },
  {
    icon: Search,
    title: "Technical SEO Improvements",
    description:
      "Review and improve metadata, canonicalization, semantic structure, internal navigation, structured data and indexability foundations.",
  },
  {
    icon: Handshake,
    title: "White-Label & Delivery Partnerships",
    description:
      "Discuss scoped frontend engineering, website implementation and technical support for agencies, IT providers and delivery partners.",
  },
];

const relatedLinks = [
  {
    to: "/services",
    title: "Software Services",
    description:
      "Explore software development and engineering services.",
  },
  {
    to: "/technology",
    title: "Technology",
    description:
      "Explore technology practices and implementation capabilities.",
  },
  {
    to: "/portfolio",
    title: "Portfolio",
    description:
      "Review available project and implementation examples.",
  },
  {
    to: "/contact",
    title: "Contact ADYANTA",
    description:
      "Discuss a website, application or technical SEO requirement.",
  },
];

export const WebTechHubPage: React.FC = () => {
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Corporate Web Development & Technical SEO Services",
    description:
      "ADYANTA Technologies provides corporate website development, React and TypeScript web application engineering, CMS integration, technical SEO architecture, performance optimization and web security engineering.",
    url: PAGE_URL,
    serviceType: [
      "Corporate Web Development",
      "Web Application Development",
      "React and TypeScript Development",
      "Technical SEO",
      "CMS Integration",
      "Web Performance Optimization",
      "Web Application Security",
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
      name: "Web Development Capabilities",
      itemListElement: [
        "Corporate Website Development",
        "React and TypeScript Applications",
        "Enterprise Web Applications",
        "Technical SEO Architecture",
        "Structured Data Implementation",
        "CMS and Content Integration",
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

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Corporate Web Development, React & Technical SEO | ADYANTA"
        description="ADYANTA Technologies delivers corporate website development, React and TypeScript applications, CMS integration, technical SEO, structured data, performance optimization and secure web architecture."
        canonicalPath="/web-development"
        schemaData={webSchema}
      />

      {/* Hero */}

      <BreadcrumbHero
        title="Corporate Web Development & Web Applications"
        subtitle="Build responsive corporate websites, enterprise web applications and search-friendly digital platforms with maintainable frontend architecture, technical SEO and practical security controls."
        badge="Web Engineering & Digital Architecture"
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

      <main id="main-content">
        {/* Overview */}

        <section
          aria-labelledby="web-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Web Engineering Practice
                </p>

                <h2
                  id="web-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Corporate Websites, Enterprise Applications & Technical SEO
                </h2>

                <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
                  ADYANTA Technologies develops web platforms around business
                  objectives, content architecture, usability, maintainability
                  and discoverability. Project scope can range from corporate
                  websites and service portals to React-based interfaces,
                  integrated business applications and content-managed
                  platforms.
                </p>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  The implementation approach depends on your requirements,
                  existing systems, content operations, integrations and
                  release environment. Technical SEO, responsive behavior,
                  accessibility and application security can be considered
                  throughout the delivery process.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    {
                      label: "Web Development",
                      icon: Globe,
                    },
                    {
                      label: "Technical SEO",
                      icon: Search,
                    },
                    {
                      label: "Performance",
                      icon: Gauge,
                    },
                    {
                      label: "Responsive UX",
                      icon: Smartphone,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
                      >
                        <Icon
                          className="h-3.5 w-3.5 text-amber-500"
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Discuss Your Web Project
                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Contact ADYANTA
                  </Link>
                </div>
              </div>

              <aside
                aria-labelledby="web-focus-heading"
                className="lg:col-span-4"
              >
                <div className="h-full rounded-xl border border-border bg-card p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Code2
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      id="web-focus-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      Web Engineering Focus
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {[
                      "Corporate websites and service platforms",
                      "React and TypeScript interfaces",
                      "Responsive component architecture",
                      "Technical SEO and structured data",
                      "CMS and API integrations",
                      "Performance and accessibility",
                      "Application security controls",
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
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Core capabilities */}

        <section
          aria-labelledby="web-capabilities-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="web-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Corporate Web & Application Development Services
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Plan the right web architecture for corporate communication,
                marketing operations, managed content, customer-facing
                experiences and application-driven business workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10 transition-colors group-hover:bg-amber-500/15">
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

                    <ul className="mt-5 space-y-2.5 border-t border-border pt-4">
                      {capability.points.map((point) => (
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

        {/* Architecture */}

        <section
          aria-labelledby="web-architecture-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Application Architecture
                </p>

                <h2
                  id="web-architecture-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Maintainable, Responsive Web Architecture
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  A well-structured website connects its frontend, content,
                  application logic and integrations without making future
                  maintenance unnecessarily difficult. Architecture choices
                  should reflect project complexity, expected usage and
                  operational needs.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {architectureAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-sm leading-5 text-foreground">
                        {area}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside
                aria-labelledby="web-flow-heading"
                className="lg:col-span-5"
              >
                <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <Workflow
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3
                      id="web-flow-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      How the Platform Fits Together
                    </h3>
                  </div>

                  <div className="mt-6 space-y-5">
                    {[
                      {
                        title: "Presentation Layer",
                        description:
                          "Responsive pages and interface components deliver the visitor or user experience.",
                      },
                      {
                        title: "Application Layer",
                        description:
                          "Frontend and backend logic support forms, workflows, validation and business rules.",
                      },
                      {
                        title: "Content & Data Layer",
                        description:
                          "CMS platforms, databases and APIs provide managed content and application data.",
                      },
                      {
                        title: "Discovery & Measurement",
                        description:
                          "Metadata, internal links, indexability settings and analytics integrations support ongoing site evaluation.",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.title}
                        className="flex gap-3"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                          0{index + 1}
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-foreground">
                            {item.title}
                          </h4>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Technical SEO */}

        <section
          aria-labelledby="web-seo-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Search Architecture
                </p>

                <h2
                  id="web-seo-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Technical SEO Built Into Website Structure
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Technical SEO establishes the foundations that help search
                  engines discover, understand and process relevant pages.
                  Implementation can include metadata, canonical URLs,
                  semantic structure, internal links, structured data and
                  indexability configuration.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {seoCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-lg border border-border bg-background p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-sm leading-5 text-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs leading-5 text-muted-foreground">
                  Technical SEO improvements help establish a search-friendly
                  foundation but do not guarantee rankings, indexing or
                  specific traffic outcomes.
                </p>
              </div>

              <aside
                aria-labelledby="seo-priorities-heading"
                className="lg:col-span-5"
              >
                <div className="rounded-xl border border-border bg-background p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <FileSearch
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3
                      id="seo-priorities-heading"
                      className="font-display text-lg font-bold text-foreground"
                    >
                      Search & Content Priorities
                    </h3>
                  </div>

                  <div className="mt-6 space-y-5">
                    {[
                      {
                        title: "Clear Page Purpose",
                        description:
                          "Give each important page a distinct purpose, useful content and appropriate metadata.",
                      },
                      {
                        title: "Crawlable Navigation",
                        description:
                          "Use descriptive internal links and meaningful page relationships.",
                      },
                      {
                        title: "Relevant Structured Data",
                        description:
                          "Describe supported entities and services using suitable schema types without inventing claims.",
                      },
                      {
                        title: "Content Quality",
                        description:
                          "Align page content with visitor needs and search intent instead of relying on keyword repetition.",
                      },
                    ].map((item) => (
                      <div key={item.title}>
                        <h4 className="text-sm font-bold text-foreground">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Performance, accessibility and security */}

        <section
          aria-labelledby="web-quality-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Quality & Reliability
              </p>

              <h2
                id="web-quality-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Performance, Accessibility & Security
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                A production-ready web platform should balance performance,
                usability, accessibility, security and maintainability
                according to its business context.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {performancePriorities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Delivery process */}

        <section
          aria-labelledby="web-delivery-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="web-delivery-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                From Discovery to Production Handover
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A structured delivery process helps align page architecture,
                development, integrations and validation with agreed
                requirements.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {deliveryPhases.map((phase) => {
                const Icon = phase.icon;

                return (
                  <li
                    key={phase.step}
                    className="rounded-xl border border-border bg-background p-6"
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
          aria-labelledby="web-engagement-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Engagement Options
                </p>

                <h2
                  id="web-engagement-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Web Engineering for Your Delivery Model
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Start with a new website, improve an existing platform or
                  discuss scoped engineering support for an ongoing delivery
                  pipeline.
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
                {engagementModels.map((model) => {
                  const Icon = model.icon;

                  return (
                    <article
                      key={model.title}
                      className="rounded-xl border border-border bg-card p-5 sm:p-6"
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
            </div>
          </div>
        </section>

        {/* Consultation CTA */}

        <section
          aria-labelledby="web-consultation-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-amber-500/20 bg-background">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-6 sm:p-9 lg:col-span-8 lg:p-10">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Web Platform Consultation
                  </p>

                  <h2
                    id="web-consultation-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    What Do You Need Your Website to Achieve?
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                    Share your business objectives, required pages,
                    application workflows, content requirements and
                    integration needs. The scope can then be discussed
                    against your project priorities.
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {[
                      "Corporate website or service platform",
                      "React application or business workflow",
                      "Technical SEO and performance improvements",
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
                    Request a Project Quote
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
                    Scope, dependencies and deliverables are agreed before
                    implementation begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related navigation */}

        <section
          aria-labelledby="web-navigation-heading"
          className="bg-background py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="web-navigation-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Explore related software engineering, technology and
                project information.
              </p>
            </div>

            <nav
              aria-label="Related technology pages"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {relatedLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-amber-500/50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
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
          aria-labelledby="web-final-cta-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="web-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Build a Better Digital Experience
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Plan a corporate website, React application, CMS integration
              or technical SEO initiative with ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                Start Your Web Project
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-md border border-amber-500 bg-background px-6 py-3 text-sm font-semibold text-amber-600 transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:text-amber-400 sm:w-auto"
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

export default WebTechHubPage;