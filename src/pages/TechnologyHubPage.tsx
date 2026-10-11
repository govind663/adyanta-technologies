import React from "react";
import { Link } from "react-router-dom";
import {
  Cpu,
  Cloud,
  ShieldCheck,
  Database,
  Smartphone,
  Globe,
  ArrowRight,
  CheckCircle2,
  // Layers,
  Code2,
  Server,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
// const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

export const TechnologyHubPage: React.FC = () => {
  const hubs = [
    {
      id: "ai-automation",
      title: "Artificial Intelligence & Automation",
      path: "/ai",
      icon: Cpu,
      summary:
        "AI assistants, retrieval-based knowledge systems, conversational interfaces, document processing and workflow automation for practical enterprise use cases.",
      stack: [
        "Python",
        "OpenAI APIs",
        "Gemini APIs",
        "Vector Embeddings",
        "FastAPI",
        "Laravel Gateway",
      ],
      keywords:
        "AI development, AI automation, chatbot development, RAG, document AI",
    },
    {
      id: "cloud-devops",
      title: "Cloud Infrastructure & DevOps",
      path: "/cloud",
      icon: Cloud,
      summary:
        "Linux-based application infrastructure, CI/CD workflows, containerized deployments, reverse proxies, caching, monitoring and disaster-recovery planning.",
      stack: [
        "Ubuntu Linux",
        "Docker",
        "Nginx",
        "AWS",
        "DigitalOcean",
        "GitHub Actions",
        "Redis",
      ],
      keywords:
        "cloud infrastructure, DevOps, Docker, Linux, CI/CD, Nginx",
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity & Application Hardening",
      path: "/cybersecurity",
      icon: ShieldCheck,
      summary:
        "Application security architecture covering secure authentication, access control, vulnerability review, configuration hardening and security-conscious deployment.",
      stack: [
        "OWASP",
        "OWASP ZAP",
        "Argon2id",
        "Fail2ban",
        "TLS",
        "RBAC",
      ],
      keywords:
        "cybersecurity, application security, OWASP, secure software, RBAC",
    },
    {
      id: "erp-crm",
      title: "ERP, CRM & Business Systems",
      path: "/erp-crm",
      icon: Database,
      summary:
        "Custom business platforms combining operational workflows, inventory, sales pipelines, workforce management, reporting and business intelligence.",
      stack: [
        "Laravel",
        "MySQL",
        "React",
        "REST APIs",
        "PDF Engines",
        "Recharts",
      ],
      keywords:
        "ERP development, CRM development, business software, workflow automation",
    },
    {
      id: "mobile-development",
      title: "Mobile App Development",
      path: "/mobile-app-development",
      icon: Smartphone,
      summary:
        "Modern Android and iOS applications with API integrations, local storage, offline-first workflows, notifications and device-level capabilities.",
      stack: [
        "React Native",
        "TypeScript",
        "Expo",
        "SQLite",
        "Firebase",
        "REST APIs",
      ],
      keywords:
        "mobile app development, React Native, Android, iOS, TypeScript",
    },
    {
      id: "web-development",
      title: "Modern Web Development",
      path: "/web-development",
      icon: Globe,
      summary:
        "Responsive enterprise websites and web applications with modern frontend architecture, API integration, technical SEO, structured data and performance optimization.",
      stack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
        "REST APIs",
        "GraphQL",
      ],
      keywords:
        "web development, React development, TypeScript, technical SEO, web applications",
    },
  ];

  const technologySchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/technology#technology-page`,
    url: `${SITE_URL}/technology`,
    name: "Technology Stack & Engineering Competencies | ADYANTA Technologies",
    description:
      "Explore ADYANTA Technologies engineering capabilities across AI, cloud infrastructure, DevOps, cybersecurity, ERP, CRM, mobile applications and modern web development.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${SITE_URL}/technology#technology-list`,
      name: "ADYANTA Technologies Engineering Technology Hubs",
      numberOfItems: hubs.length,
      itemListElement: hubs.map((hub, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: hub.title,
        url: `${SITE_URL}${hub.path}`,
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Technology Stack & Engineering Competencies"
        description="Explore ADYANTA Technologies technology capabilities across AI, Laravel, React, cloud infrastructure, DevOps, cybersecurity, ERP, CRM, mobile application development and modern web engineering."
        canonicalPath="/technology"
        schemaData={technologySchema}
      />

      <main>
        {/* BREADCRUMB HERO */}
        <BreadcrumbHero
          title="Technology Ecosystem & Engineering Competencies"
          subtitle="Explore ADYANTA Technologies' software engineering capabilities across AI, cloud infrastructure, DevOps, cybersecurity, ERP, CRM, mobile applications and modern web development."
          badge="Engineering Architecture"
          breadcrumbs={[{ label: "Technology" }]}
          bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
        />

        {/* TECHNOLOGY HUBS */}
        <section
          aria-labelledby="technology-hubs-heading"
          className="bg-background py-16 md:py-20"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Code2
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Technology Domains</span>
              </div>

              <h2
                id="technology-hubs-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Explore ADYANTA Engineering Technology Hubs
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore dedicated technology capabilities for application
                development, infrastructure, enterprise systems, mobile
                applications, artificial intelligence and application
                security.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {hubs.map((hub) => {
                const Icon = hub.icon;

                return (
                  <article
                    key={hub.id}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-600 transition-transform group-hover:scale-105 dark:text-amber-400"
                          aria-hidden="true"
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Technology Hub
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link
                            to={hub.path}
                            aria-label={`Explore ${hub.title} at ADYANTA Technologies`}
                          >
                            {hub.title}
                          </Link>
                        </h3>

                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {hub.summary}
                        </p>
                      </div>

                      <div className="rounded-xl border border-border/60 bg-muted/30 p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <Server
                            className="h-3.5 w-3.5 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
                            Primary Technology Stack
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {hub.stack.map((technology) => (
                            <span
                              key={technology}
                              className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground/80"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {hub.keywords
                          .split(", ")
                          .slice(0, 4)
                          .map((keyword) => (
                            <span
                              key={keyword}
                              className="text-[10px] text-muted-foreground"
                            >
                              #{keyword.replace(/\s+/g, "-")}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-border/50 pt-6">
                      <Button
                        asChild
                        variant="outline"
                        className="w-full justify-between"
                      >
                        <Link
                          to={hub.path}
                          aria-label={`Explore ${hub.title} technology hub`}
                        >
                          Explore Tech Hub
                          <ArrowRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ENGINEERING APPROACH */}
        <section
          aria-labelledby="engineering-approach-heading"
          className="border-y border-border bg-muted/20 py-16 md:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <ShieldCheck
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Engineering Approach</span>
                </div>

                <h2
                  id="engineering-approach-heading"
                  className="font-display text-3xl font-bold text-foreground sm:text-4xl"
                >
                  Technology Choices Built Around the Project
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Technology selection should follow the application's
                  business requirements, integration landscape, security model
                  and operational constraints. ADYANTA uses modular,
                  maintainable technologies so systems can evolve with the
                  organization.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Backend frameworks selected for structured business
                      logic, APIs, authentication, queues and database-driven
                      applications.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Modern frontend frameworks for responsive interfaces,
                      reusable components and API-connected applications.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Deployment technologies selected for reliable hosting,
                      automation, observability, caching and infrastructure
                      management.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Security-conscious development practices across
                      authentication, authorization, configuration and
                      application lifecycle management.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                  <div className="mb-6 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                      aria-hidden="true"
                    >
                      <Lock className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Technology Priorities
                      </h3>

                      <p className="text-xs text-muted-foreground">
                        Core considerations across application architecture.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      "Maintainability",
                      "Application Security",
                      "Performance",
                      "Scalability",
                      "API Integration",
                      "Data Integrity",
                      "Accessibility",
                      "Technical SEO",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-lg border border-border/70 bg-muted/30 p-3"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-foreground">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERNAL SEO LINKS */}
        <section
          aria-labelledby="technology-resources-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Explore More
                </span>

                <h2
                  id="technology-resources-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Software Engineering Capabilities
                </h2>

                <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
                  Explore related service areas, industry solutions and
                  technical resources to understand how ADYANTA Technologies
                  approaches software development and digital transformation.
                </p>
              </div>

              <nav
                aria-label="ADYANTA technology related resources"
                className="mt-6 flex flex-wrap gap-x-6 gap-y-3"
              >
                <Link
                  to="/services"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Software Development Services
                </Link>

                <Link
                  to="/web-development"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Web Development
                </Link>

                <Link
                  to="/mobile-app-development"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Mobile App Development
                </Link>

                <Link
                  to="/ai"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  AI &amp; Automation
                </Link>

                <Link
                  to="/cloud"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cloud &amp; DevOps
                </Link>

                <Link
                  to="/cybersecurity"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Cybersecurity
                </Link>

                <Link
                  to="/erp-crm"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  ERP &amp; CRM
                </Link>

                <Link
                  to="/portfolio"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Verified Portfolio
                </Link>

                <Link
                  to="/get-a-quote"
                  className="text-xs font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  Get a Quote
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};