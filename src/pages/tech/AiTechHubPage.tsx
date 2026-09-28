import React from "react";
import { Link } from "react-router-dom";
import {
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Bot,
  Database,
  Workflow,
  BrainCircuit,
  LockKeyhole,
  Sparkles,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const AiTechHubPage: React.FC = () => {
  const aiSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/ai#service`,
    name: "Enterprise AI Development & Automation Services",
    description:
      "ADYANTA Technologies provides grounded AI assistants, retrieval-augmented generation, knowledge retrieval, workflow automation, CRM integrations and conversational AI solutions for enterprise use cases.",
    url: `${SITE_URL}/ai`,
    serviceType: "Artificial Intelligence Development and Automation",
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Enterprise AI Capabilities",
      itemListElement: [
        "Grounded AI Assistants",
        "Retrieval-Augmented Generation",
        "Enterprise Knowledge Retrieval",
        "Workflow Automation",
        "CRM Lead Automation",
        "Conversational AI",
        "AI Security and Access Controls",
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
      "@id": `${SITE_URL}/ai#webpage`,
      url: `${SITE_URL}/ai`,
    },
  };

  const capabilities = [
    {
      icon: Bot,
      title: "Grounded Knowledge Retrieval",
      description:
        "Build AI assistants around approved enterprise knowledge sources such as FAQs, internal documentation, service catalogs, technical specifications and operational content.",
    },
    {
      icon: Database,
      title: "Enterprise Knowledge Systems",
      description:
        "Structure and retrieve relevant business information so conversational experiences can respond using controlled, organization-specific context.",
    },
    {
      icon: Workflow,
      title: "Workflow & Business Automation",
      description:
        "Connect AI with business workflows to route requests, trigger actions, classify inquiries, automate repetitive processes and improve operational handoffs.",
    },
    {
      icon: MessageSquare,
      title: "Conversational AI Interfaces",
      description:
        "Create website and application assistants that answer common questions, guide users through workflows and provide clear escalation paths to human teams.",
    },
    {
      icon: BrainCircuit,
      title: "RAG & Retrieval Pipelines",
      description:
        "Implement retrieval-augmented generation patterns that supply relevant context to language models before response generation.",
    },
    {
      icon: LockKeyhole,
      title: "AI Security & Access Controls",
      description:
        "Design AI systems with scoped data access, controlled knowledge sources, auditability and application-level security considerations.",
    },
  ];

  const engineeringApproach = [
    {
      step: "01",
      title: "Use-Case Discovery",
      description:
        "Identify the business process, target users, approved information sources and expected AI-assisted outcomes.",
    },
    {
      step: "02",
      title: "Knowledge Architecture",
      description:
        "Organize documents, FAQs, structured data and application content into a retrieval-ready knowledge architecture.",
    },
    {
      step: "03",
      title: "AI & Integration Layer",
      description:
        "Connect retrieval, model orchestration, application logic, APIs, CRM systems and business workflows.",
    },
    {
      step: "04",
      title: "Validation & Deployment",
      description:
        "Test response quality, business rules, access boundaries, failure handling and production integration before rollout.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="AI Development, RAG & Enterprise Automation | ADYANTA Technologies"
        description="Explore ADYANTA Technologies' enterprise AI development capabilities including grounded AI assistants, RAG, knowledge retrieval, conversational AI, workflow automation, CRM integrations and AI security."
        canonicalPath="/ai"
        schemaData={aiSchema}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Enterprise Artificial Intelligence & Automation"
        subtitle="Design grounded AI assistants, retrieval-backed knowledge systems and workflow automation solutions aligned with enterprise data, business rules and operational requirements."
        badge="AI & Automation Technology Practice"
        breadcrumbs={[
          {
            label: "Technology",
            path: "/technology",
          },
          {
            label: "AI & Automation",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            AI INTRO
        ======================================================= */}

        <section
          aria-labelledby="ai-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  AI Engineering Practice
                </p>

                <h1
                  id="ai-overview-heading"
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Grounded AI, RAG & Intelligent Workflow Automation
                </h1>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">
                  ADYANTA Technologies engineers AI-enabled business
                  systems around controlled knowledge sources, retrieval
                  pipelines, application workflows and human escalation
                  paths. The focus is on practical enterprise use cases
                  rather than unsupported or unverified AI output.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    <Sparkles
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    AI Automation
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-emerald-700"
                      aria-hidden="true"
                    />
                    Enterprise Focus
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                    <Database
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    Knowledge Retrieval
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
                      AI Delivery Focus
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Grounded conversational assistants",
                      "RAG and enterprise retrieval",
                      "CRM and API automation",
                      "Business workflow orchestration",
                      "Human handoff and escalation",
                      "Application-level AI security",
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
          aria-labelledby="ai-capabilities-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Core Capabilities
              </p>

              <h2
                id="ai-capabilities-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Enterprise AI Development Capabilities
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                AI components can be designed as standalone assistants or
                integrated directly into existing websites, enterprise
                applications, CRM systems, portals and business workflows.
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
          aria-labelledby="ai-approach-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Delivery Method
              </p>

              <h2
                id="ai-approach-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                AI Engineering & Implementation Approach
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                AI implementations are structured around the business
                process, knowledge architecture, integration requirements
                and validation criteria defined for each project.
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
            BUSINESS USE CASES
        ======================================================= */}

        <section
          aria-labelledby="ai-use-cases-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Practical Applications
                </p>

                <h2
                  id="ai-use-cases-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  AI Use Cases for Enterprise & Digital Platforms
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  AI can support user-facing and internal workflows where
                  the organization has defined data sources, business rules
                  and escalation procedures.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Website AI Assistants",
                    "Customer Support Automation",
                    "Internal Knowledge Search",
                    "Lead Qualification",
                    "CRM Workflow Assistance",
                    "Document & FAQ Retrieval",
                    "Citizen Service Guidance",
                    "Operational Process Automation",
                  ].map((useCase) => (
                    <div
                      key={useCase}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background p-3.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-medium text-foreground">
                        {useCase}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-foreground">
                      Grounded AI Principles
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        title: "Approved Knowledge",
                        text: "Responses can be constrained to defined enterprise content and application data.",
                      },
                      {
                        title: "Clear Escalation",
                        text: "Complex or sensitive requests can be routed to human teams instead of forcing an automated answer.",
                      },
                      {
                        title: "Controlled Integrations",
                        text: "CRM, APIs and workflows should operate through explicitly defined application permissions and business rules.",
                      },
                      {
                        title: "Validation First",
                        text: "Use-case-specific testing is required before AI functionality is introduced into production workflows.",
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
            LIVE AI ASSISTANT
        ======================================================= */}

        <section
          aria-labelledby="live-ai-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2">
                    <Bot
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Live Experience
                    </p>
                  </div>

                  <h2
                    id="live-ai-heading"
                    className="mt-2 font-display text-2xl font-bold text-foreground"
                  >
                    Try the ADYANTA AI Assistant
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Use the website AI assistant to explore service
                    capabilities, verified portfolio information, office
                    details and project consultation workflows.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-ai-chatbot"),
                    );
                  }}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Open AI Assistant
                  <MessageSquare
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            INTERNAL SEO NAVIGATION
        ======================================================= */}

        <section
          aria-labelledby="ai-navigation-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="ai-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore software engineering, technology, industry
                  solutions and verified production capabilities related to
                  enterprise AI delivery.
                </p>
              </div>

              <nav
                aria-label="AI related navigation"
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
                  to="/get-a-quote"
                  className="inline-flex items-center justify-between rounded-lg bg-amber-500 px-4 py-3 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Request AI Solution Quote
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
              Build an AI System Around Your Business
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Discuss grounded AI assistants, RAG pipelines, workflow
              automation, CRM integrations or enterprise conversational
              experiences with ADYANTA Technologies.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Request AI Solution Quote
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