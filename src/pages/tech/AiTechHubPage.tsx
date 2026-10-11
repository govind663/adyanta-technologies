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
  Handshake,
  Building2,
  Layers,
  FileCheck2,
  Globe2,
  Code2,
  ChevronRight,
  Network,
  Target,
  RefreshCw,
  UserRoundCheck,
  Zap,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const PAGE_URL = `${SITE_URL}/ai`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const aiSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Enterprise AI Development, RAG & Business Automation",
  url: PAGE_URL,
  description:
    "ADYANTA Technologies provides AI application development, retrieval-augmented generation, enterprise knowledge retrieval, conversational AI, workflow automation and API/CRM integrations for business applications.",
  serviceType: [
    "Enterprise AI Development",
    "AI Application Integration",
    "Retrieval-Augmented Generation",
    "Conversational AI",
    "Business Workflow Automation",
    "Enterprise Knowledge Retrieval",
  ],
  provider: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY_NAME,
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
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Businesses, enterprise teams, software agencies and technology partners",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Engineering & Automation Capabilities",
    itemListElement: [
      "AI Assistants and Chatbots",
      "Retrieval-Augmented Generation (RAG)",
      "Enterprise Knowledge Retrieval",
      "AI Workflow Automation",
      "CRM and API Integration",
      "Document and FAQ Intelligence",
      "AI Application Security Design",
      "White-Label AI Development",
      "AI Engineering Subcontracting",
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
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: "Enterprise AI Development & Automation | ADYANTA Technologies",
  },
};

const capabilities = [
  {
    icon: Bot,
    title: "AI Assistants & Chatbots",
    description:
      "Develop conversational experiences for websites, customer support, internal teams and digital platforms, with defined responsibilities and escalation paths.",
    tags: ["Conversational UX", "Human handoff"],
  },
  {
    icon: BrainCircuit,
    title: "RAG & Knowledge Retrieval",
    description:
      "Connect language models to approved business documents, FAQs, technical content and structured knowledge to provide responses informed by relevant context.",
    tags: ["Retrieval pipelines", "Grounded responses"],
  },
  {
    icon: Database,
    title: "Enterprise Knowledge Systems",
    description:
      "Organize business information into searchable knowledge experiences with appropriate retrieval strategies, source handling and access boundaries.",
    tags: ["Document intelligence", "Knowledge search"],
  },
  {
    icon: Workflow,
    title: "AI Workflow Automation",
    description:
      "Integrate AI-assisted classification, request routing, content processing and repetitive operational tasks into existing business processes.",
    tags: ["Process automation", "Task orchestration"],
  },
  {
    icon: Network,
    title: "API, CRM & Application Integration",
    description:
      "Connect AI features with approved APIs, CRM platforms, websites and business applications through explicitly defined integration contracts.",
    tags: ["API integration", "Application logic"],
  },
  {
    icon: LockKeyhole,
    title: "AI Security & Guardrails",
    description:
      "Design for scoped access, controlled data sources, input validation, failure handling, human review and application-level security requirements.",
    tags: ["Access boundaries", "Validation"],
  },
];

const deliverySteps = [
  {
    number: "01",
    icon: Target,
    title: "Business Discovery",
    description:
      "Define the business problem, user groups, source data, success criteria and boundaries of the AI solution.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Solution Architecture",
    description:
      "Plan the retrieval approach, model integration, application components, permissions, APIs and workflow dependencies.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Engineering & Integration",
    description:
      "Build the required AI features and connect them to the target website, portal, CRM or business application.",
  },
  {
    number: "04",
    icon: FileCheck2,
    title: "Testing & Handover",
    description:
      "Validate representative scenarios, access controls, failure paths and integration behavior before agreed deployment and handover.",
  },
];

const useCases = [
  {
    title: "Website AI Assistants",
    description:
      "Guide visitors through services, FAQs and structured inquiry journeys.",
  },
  {
    title: "Internal Knowledge Search",
    description:
      "Help teams find relevant information in approved organizational content.",
  },
  {
    title: "Customer Support Workflows",
    description:
      "Classify common questions, retrieve support guidance and route unresolved cases.",
  },
  {
    title: "Lead Qualification",
    description:
      "Collect relevant inquiry details and support lead routing through defined business rules.",
  },
  {
    title: "Document Intelligence",
    description:
      "Extract, organize and retrieve information from suitable business documents.",
  },
  {
    title: "CRM & Operations Automation",
    description:
      "Connect approved AI-assisted actions with CRM records, APIs and operational workflows.",
  },
];

const engineeringPrinciples = [
  {
    title: "Approved information sources",
    description:
      "Define which documents, databases and application sources the AI experience is allowed to use.",
  },
  {
    title: "Appropriate access controls",
    description:
      "Enforce permissions at the application and data layers instead of relying on prompts alone.",
  },
  {
    title: "Human review and escalation",
    description:
      "Provide a route to human support when requests are uncertain, sensitive or outside the system's intended scope.",
  },
  {
    title: "Testing before release",
    description:
      "Evaluate representative questions, retrieval quality, edge cases, failure handling and integration behavior.",
  },
];

const engagementModels = [
  {
    icon: Handshake,
    title: "White-Label AI Delivery",
    description:
      "Support agencies and technology providers that need AI capabilities delivered behind their own client-facing brand.",
    points: [
      "Agreed delivery scope and responsibilities",
      "Integration with the partner's workflow",
      "Project-specific handover arrangements",
    ],
  },
  {
    icon: Building2,
    title: "Subcontracting & Team Extension",
    description:
      "Contribute AI engineering and application integration capacity to a larger implementation led by another company.",
    points: [
      "Defined technical deliverables",
      "Coordination with existing teams",
      "Milestone-based implementation",
    ],
  },
  {
    icon: Globe2,
    title: "Direct Business Engagements",
    description:
      "Work with organizations evaluating a new AI solution or integrating AI into an existing digital product.",
    points: [
      "Use-case and requirements discovery",
      "Architecture and implementation planning",
      "Deployment and support scope agreed in advance",
    ],
  },
];

const faqs = [
  {
    question: "Can ADYANTA integrate AI into an existing website or application?",
    answer:
      "Yes. The proposed approach can include integration with an existing website, portal, CRM or business application, subject to the available architecture, APIs, access permissions and project scope.",
  },
  {
    question: "Can you work as a white-label or subcontracting technology partner?",
    answer:
      "Yes. White-label delivery and subcontracting can be discussed with software agencies, consultancies and technology providers. Responsibilities, branding, communication, delivery milestones and handover requirements should be agreed before work begins.",
  },
  {
    question: "What is retrieval-augmented generation (RAG)?",
    answer:
      "RAG is an approach that retrieves relevant information from designated sources and supplies that context to a language model when generating a response. The implementation needs appropriate source quality, access controls and testing.",
  },
  {
    question: "How do you approach AI security and response quality?",
    answer:
      "The design can include approved knowledge sources, application-level permissions, input and output validation, human escalation, failure handling and use-case-specific testing. Exact controls depend on the solution requirements and deployment environment.",
  },
  {
    question: "How can we discuss an AI project?",
    answer:
      "Use the project inquiry page or contact ADYANTA Technologies with the business objective, target users, existing systems, expected integrations and preferred delivery model.",
  },
];

const primaryCtaClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const secondaryCtaClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/60 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

export const AiTechHubPage: React.FC = () => {
  const openAiAssistant = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-ai-chatbot"));
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Enterprise AI Development, RAG & Automation | ADYANTA"
        description="Explore ADYANTA Technologies' AI development services: RAG, grounded AI assistants, enterprise knowledge retrieval, workflow automation, CRM/API integration, white-label AI delivery and technology partnerships."
        canonicalPath="/ai"
        schemaData={aiSchema}
      />

      <BreadcrumbHero
        title="Enterprise AI Development & Automation"
        subtitle="Build practical AI-powered experiences around your business data, applications and workflows—with a clear approach to integration, validation and delivery."
        badge="AI Engineering & Technology Partnerships"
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

      <main id="main-content" className="flex-1">
        {/* INTRODUCTION */}

        <section
          aria-labelledby="ai-overview-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Applied AI Engineering
                </p>

                <h1
                  id="ai-overview-heading"
                  className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Turn Business Knowledge Into Useful AI Experiences
                </h1>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                  ADYANTA Technologies helps businesses explore AI assistants,
                  retrieval-augmented generation (RAG), knowledge search and
                  workflow automation. Solutions are designed around the
                  intended business use case, available information sources,
                  application integrations and operational requirements.
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Whether you are developing a new digital product, enhancing
                  an existing platform or looking for an implementation
                  partner, the starting point is a clearly defined scope—not
                  AI for its own sake.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link to="/get-a-quote" className={primaryCtaClass}>
                    Discuss an AI Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link to="/contact" className={secondaryCtaClass}>
                    Talk to Our Team
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    { icon: Sparkles, label: "AI Application Development" },
                    { icon: Database, label: "RAG & Knowledge Retrieval" },
                    { icon: Workflow, label: "Workflow Integration" },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground"
                    >
                      <Icon
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <div className="border-b border-border bg-[#071A3D] p-6 text-white sm:p-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-[#071A3D]">
                        <Cpu className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
                          Solution Focus
                        </p>
                        <h2 className="mt-1 text-lg font-bold">
                          AI That Fits Your Workflow
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-slate-200">
                      Connect the right information, application logic and
                      user experience to a defined business outcome.
                    </p>
                  </div>

                  <div className="space-y-4 p-6">
                    {[
                      "AI assistants grounded in approved content",
                      "RAG and enterprise knowledge retrieval",
                      "CRM, API and application integrations",
                      "Workflow automation and request routing",
                      "Human escalation and validation planning",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-6 text-muted-foreground">
                          {item}
                        </span>
                      </div>
                    ))}

                    <div className="border-t border-border pt-4">
                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                      >
                        Share your requirements
                        <ArrowRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}

        <section
          aria-labelledby="ai-capabilities-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                What We Can Build
              </p>

              <h2
                id="ai-capabilities-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              >
                Enterprise AI Capabilities
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Select the components that address your use case. Depending on
                requirements, capabilities can be developed independently or
                integrated into a larger digital solution.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <article
                    key={capability.title}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10">
                      <Icon
                        className="h-5 w-5 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {capability.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {capability.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-9 text-center">
              <Link
                to="/get-a-quote"
                className={primaryCtaClass}
              >
                Explore a Solution for Your Business
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* BUSINESS USE CASES */}

        <section
          aria-labelledby="ai-use-cases-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Business Applications
                </p>

                <h2
                  id="ai-use-cases-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Practical AI Use Cases
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  AI is most useful when it supports a defined task, works
                  with suitable information and fits into the way people
                  already operate. The right scope depends on your data,
                  systems, users and business requirements.
                </p>

                <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/5 p-5">
                  <div className="flex items-start gap-3">
                    <Zap
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Start with one valuable workflow
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Identify a repeatable task, define the expected
                        outcome and validate the solution before expanding
                        into additional workflows.
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/get-a-quote"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  Discuss your use case
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {useCases.map((useCase, index) => (
                  <article
                    key={useCase.title}
                    className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <h3 className="font-display text-base font-bold text-foreground">
                          {useCase.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {useCase.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECURITY AND QUALITY */}

        <section
          aria-labelledby="ai-trust-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <ShieldCheck
                    className="h-6 w-6 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                </div>

                <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Responsible Engineering
                </p>

                <h2
                  id="ai-trust-heading"
                  className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Build for Control, Validation & Human Oversight
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  AI output should not automatically be treated as correct.
                  The implementation needs appropriate source data, access
                  permissions, testing and clear rules for handling
                  uncertainty or requests outside its intended scope.
                </p>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Security and reliability controls are selected for the
                  specific architecture and risk profile. Their actual
                  coverage should be validated as part of the project.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {engineeringPrinciples.map((principle) => (
                  <article
                    key={principle.title}
                    className="rounded-xl border border-border bg-background p-5"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {principle.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DELIVERY APPROACH */}

        <section
          aria-labelledby="ai-approach-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                From Requirements to Release
              </p>

              <h2
                id="ai-approach-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                A Structured AI Delivery Approach
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Establish the scope, architecture, integrations and acceptance
                criteria before moving toward deployment. Delivery stages
                can be adjusted to the size and complexity of the project.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((phase, index) => {
                const Icon = phase.icon;

                return (
                  <article
                    key={phase.number}
                    className="relative rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                        STEP {phase.number}
                      </span>
                      <Icon
                        className="h-5 w-5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                      {phase.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {phase.description}
                    </p>

                    {index < deliverySteps.length - 1 && (
                      <ChevronRight
                        className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full border border-border bg-background p-1 text-amber-500 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PARTNER / SUBCONTRACTING SECTION */}

        <section
          aria-labelledby="ai-partnerships-heading"
          className="border-y border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-background">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="bg-[#071A3D] p-7 text-white sm:p-9 lg:col-span-5 lg:p-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-[#071A3D]">
                    <Handshake className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                    Technology Partnerships
                  </p>

                  <h2
                    id="ai-partnerships-heading"
                    className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    Your AI Engineering Partner Behind the Delivery
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Are you a software agency, digital consultancy, IT
                    services company or technology provider looking to expand
                    your AI delivery capabilities?
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Discuss white-label implementation, subcontracting or
                    project-based collaboration with ADYANTA Technologies.
                    Engagement details can be aligned with your client
                    commitments, delivery process and technical requirements.
                  </p>

                  <Link
                    to="/contact"
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
                  >
                    Discuss a Partnership
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-7 lg:p-10">
                  {engagementModels.map((model) => {
                    const Icon = model.icon;

                    return (
                      <article
                        key={model.title}
                        className="rounded-xl border border-border p-5"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                          <Icon
                            className="h-5 w-5 text-amber-600 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-4 font-display text-base font-bold text-foreground">
                          {model.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {model.description}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {model.points.map((point) => (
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

                  <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-5 sm:col-span-2">
                    <div className="flex items-start gap-3">
                      <UserRoundCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">
                          Clear scope. Coordinated delivery.
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          Project ownership, communication channels,
                          confidentiality, milestones, intellectual property
                          and support responsibilities should be defined in
                          the engagement agreement.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LIVE AI ASSISTANT */}

        <section
          aria-labelledby="live-ai-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-9 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl"
              />

              <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                    Interactive Website Experience
                  </div>

                  <h2
                    id="live-ai-heading"
                    className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                  >
                    Explore the ADYANTA AI Assistant
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                    Use the website assistant, where available, to explore
                    service information and prepare for a project discussion.
                    For requirements, estimates or implementation decisions,
                    contact the team directly.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAiAssistant}
                  className={`${primaryCtaClass} shrink-0`}
                  aria-label="Open the ADYANTA website AI assistant"
                >
                  Open AI Assistant
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section
          aria-labelledby="ai-faq-heading"
          className="border-t border-border/60 bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Common Questions
              </p>

              <h2
                id="ai-faq-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Enterprise AI: Frequently Asked Questions
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                A few practical considerations before planning an AI
                implementation or technology partnership.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-border bg-background p-5 open:border-amber-500/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>

                  <p className="mt-4 border-t border-border pt-4 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNAL NAVIGATION */}

        <section
          aria-labelledby="ai-navigation-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-7 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Explore More
              </p>

              <h2
                id="ai-navigation-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Explore ADYANTA Technologies
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Learn more about our software services, technology
                capabilities and project engagement options.
              </p>
            </div>

            <nav
              aria-label="Related ADYANTA Technologies pages"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <Link
                to="/services"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Software Services
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/technology"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Technology Ecosystem
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/portfolio"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50"
              >
                <span className="text-sm font-semibold text-foreground">
                  Project Portfolio
                </span>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-amber-500"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/get-a-quote"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-xl bg-amber-500 p-4 transition-colors hover:bg-amber-400"
              >
                <span className="text-sm font-bold text-[#071A3D]">
                  Request a Quote
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#071A3D] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </nav>
          </div>
        </section>

        {/* FINAL CONVERSION CTA */}

        <section
          aria-labelledby="ai-final-cta-heading"
          className="border-t border-border/60 bg-card py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
              <RefreshCw
                className="h-6 w-6 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
            </div>

            <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2
              id="ai-final-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Have an AI Project or Delivery Partnership in Mind?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Share your business objective, existing systems, expected
              integrations and delivery model. ADYANTA Technologies can
              discuss the requirements and the appropriate next steps.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/get-a-quote" className={primaryCtaClass}>
                Start a Project Discussion
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link to="/contact" className={secondaryCtaClass}>
                Contact ADYANTA
              </Link>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              AI scope, delivery timelines, security controls and ongoing
              support are defined according to project requirements.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AiTechHubPage;