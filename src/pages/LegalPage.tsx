import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { COMPANY_INFO } from "@/data/mockData";

interface LegalPageProps {
  type: "privacy" | "terms" | "refund" | "cookie";
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const contentMap = {
    privacy: {
      title: "Privacy Policy",
      path: "/privacy-policy",
      date: "Effective Date: September 2026",
      summary:
        "Read how ADYANTA Technologies Pvt. Ltd. collects, uses, protects and manages information submitted through its website, contact forms, quote workflows, career portal and support channels.",
      badge: "Privacy & Data Protection",
      body: [
        'ADYANTA Technologies Pvt. Ltd. (referred to as "ADYANTA", "we", "us", or "our") respects the privacy of our visitors, municipal clients, and enterprise partners.',
        "Information We Collect: We collect information submitted through our contact forms, quote wizards, career portal, and customer support chatbot, including names, corporate emails, phone numbers, and technical project scopes.",
        "Use of Information: Information collected is utilized strictly for technical project evaluation, commercial quotations, candidate screening, and customer support. We do not sell or rent personal information to commercial data brokers.",
        "Data Security: We implement TLS 1.3 encryption, firewalls, and strict role-based access to safeguard all submitted project dossiers.",
        "Contact: For privacy inquiries, please contact adyantatechnologiespvtltd@gmail.com.",
      ],
    },
    terms: {
      title: "Terms of Service",
      path: "/terms",
      date: "Effective Date: September 2026",
      summary:
        "Review the terms governing access to the ADYANTA Technologies website and the provision of software engineering, consulting and technology services.",
      badge: "Terms & Conditions",
      body: [
        "By accessing the ADYANTA Technologies corporate website or contracting our software engineering services, you agree to these Terms of Service.",
        "Intellectual Property: All source code, design assets, and case study documentation published on this portal are the intellectual property of ADYANTA Technologies Pvt. Ltd. and our respective municipal and corporate clients.",
        "Verifiable Case Studies: Case study descriptions reflect verified operational systems. Reproduction or misattribution of our client work is strictly prohibited.",
        "Governing Law: Any dispute arising out of or related to our website or technical engagements shall be governed by the laws of India and subject to the exclusive jurisdiction of the courts of Navi Mumbai / Mumbai.",
      ],
    },
    refund: {
      title: "Refund & Commercial Policy",
      path: "/refund-policy",
      date: "Effective Date: September 2026",
      summary:
        "Review the commercial and milestone-billing principles applicable to software engineering, e-governance systems and architectural consulting engagements.",
      badge: "Commercial Policy",
      body: [
        "Software Engineering Milestone Billing: ADYANTA Technologies contracts software development, e-governance systems, and architectural consulting based on mutually approved Statements of Work (SOW) and defined milestone deliverables.",
        "Advance Retainers: Retainers paid for initial discovery, architectural design, and server provisioning are non-refundable once engineering work has commenced.",
        "Dispute Resolution: In the event of a milestone delivery query, our executive committee coordinates formal code audits and remediation within 14 business days.",
      ],
    },
    cookie: {
      title: "Cookie & Tracking Policy",
      path: "/cookie-policy",
      date: "Effective Date: September 2026",
      summary:
        "Understand how ADYANTA Technologies uses essential browser storage and privacy-first first-party telemetry for website functionality, performance and visitor experience.",
      badge: "Cookies & Website Tracking",
      body: [
        "ADYANTA Technologies utilizes privacy-first, first-party visitor telemetry to monitor site performance, page popularity, and form completion rates.",
        "No Third-Party Ad Trackers: We do not deploy intrusive third-party cross-site advertising cookies or behavioral ad tracking pixels.",
        "Functional Storage: Essential browser local storage is utilized to maintain user session preferences, dark mode states, and chatbot conversation continuity.",
      ],
    },
  };

  const item = contentMap[type];

  const legalLinks = [
    {
      type: "privacy" as const,
      label: "Privacy Policy",
      path: "/privacy-policy",
    },
    {
      type: "terms" as const,
      label: "Terms of Service",
      path: "/terms",
    },
    {
      type: "refund" as const,
      label: "Refund & Commercial Policy",
      path: "/refund-policy",
    },
    {
      type: "cookie" as const,
      label: "Cookie & Tracking Policy",
      path: "/cookie-policy",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title={`${item.title} | ADYANTA Technologies`}
        description={item.summary}
        canonicalPath={item.path}
        schemaData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `https://adyanta.shivshaktiequipments.com${item.path}#webpage`,
          url: `https://adyanta.shivshaktiequipments.com${item.path}`,
          name: `${item.title} | ADYANTA Technologies`,
          description: item.summary,
          inLanguage: "en-IN",
          isPartOf: {
            "@type": "WebSite",
            name: "ADYANTA Technologies Pvt. Ltd.",
            url: "https://adyanta.shivshaktiequipments.com",
          },
          publisher: {
            "@type": "Organization",
            name: "ADYANTA Technologies Pvt. Ltd.",
            url: "https://adyanta.shivshaktiequipments.com",
          },
          about: {
            "@type": "Thing",
            name: item.title,
          },
        }}
      />

      {/* ======================================================
          HERO
      ======================================================= */}

      <BreadcrumbHero
        title={item.title}
        subtitle={item.summary}
        badge={item.badge}
        breadcrumbs={[
          {
            label: "Legal",
          },
          {
            label: item.title,
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            LEGAL CONTENT
        ======================================================= */}

        <section
          aria-labelledby="legal-content-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* MAIN DOCUMENT */}
              <article className="lg:col-span-8">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <FileText
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Legal Document
                    </span>

                    <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                      {item.date}
                    </span>
                  </div>

                  <div className="mt-7 space-y-6">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                        Legal & Compliance
                      </p>

                      <h1
                        id="legal-content-heading"
                        className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                      >
                        {item.title}
                      </h1>
                    </div>

                    <div className="space-y-5">
                      {item.body.map((paragraph, index) => {
                        const separatorIndex = paragraph.indexOf(":");

                        if (separatorIndex > 0) {
                          const heading = paragraph.slice(
                            0,
                            separatorIndex + 1,
                          );
                          const content = paragraph.slice(
                            separatorIndex + 1,
                          );

                          return (
                            <p
                              key={`${paragraph}-${index}`}
                              className="text-sm leading-7 text-muted-foreground"
                            >
                              <strong className="font-semibold text-foreground">
                                {heading}
                              </strong>
                              {content}
                            </p>
                          );
                        }

                        return (
                          <p
                            key={`${paragraph}-${index}`}
                            className="text-sm leading-7 text-muted-foreground"
                          >
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>

                    {/* Corporate Information */}
                    <section
                      aria-labelledby="corporate-information-heading"
                      className="border-t border-border pt-7"
                    >
                      <div className="mb-4 flex items-center gap-2">
                        <ShieldCheck
                          className="h-5 w-5 text-amber-500"
                          aria-hidden="true"
                        />

                        <h2
                          id="corporate-information-heading"
                          className="font-display text-lg font-bold text-foreground"
                        >
                          Corporate Information
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border bg-muted/30 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Corporate Entity
                          </span>

                          <p className="mt-1 text-xs font-semibold text-foreground">
                            ADYANTA Technologies Pvt. Ltd.
                          </p>
                        </div>

                        <div className="rounded-lg border border-border bg-muted/30 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Location
                          </span>

                          <p className="mt-1 text-xs leading-5 text-foreground">
                            {COMPANY_INFO.location ||
                              "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India"}
                          </p>
                        </div>

                        <div className="rounded-lg border border-border bg-muted/30 p-4 sm:col-span-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Official Email
                          </span>

                          <a
                            href={`mailto:${COMPANY_INFO.email}`}
                            className="mt-1 inline-block break-all text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                          >
                            {COMPANY_INFO.email}
                          </a>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </article>

              {/* SIDEBAR */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  {/* Legal Navigation */}
                  <section
                    aria-labelledby="legal-navigation-heading"
                    className="rounded-xl border border-border bg-card p-6 shadow-sm"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Legal Center
                      </span>

                      <h2
                        id="legal-navigation-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Legal & Compliance Documents
                      </h2>
                    </div>

                    <nav
                      aria-label="Legal document navigation"
                      className="mt-5 space-y-2"
                    >
                      {legalLinks.map((legalLink) => {
                        const isActive = legalLink.type === type;

                        return (
                          <Link
                            key={legalLink.type}
                            to={legalLink.path}
                            aria-current={
                              isActive ? "page" : undefined
                            }
                            className={
                              isActive
                                ? "inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                : "inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                            }
                          >
                            {legalLink.label}

                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </nav>
                  </section>

                  {/* Compliance Note */}
                  <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />

                      <div>
                        <h2 className="font-display text-lg font-bold text-foreground">
                          Policy Information
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-muted-foreground">
                          This page contains the currently published
                          policy information for ADYANTA Technologies
                          Pvt. Ltd. Service-specific agreements,
                          Statements of Work and commercial contracts
                          may contain additional terms applicable to a
                          particular engagement.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Contact CTA */}
                  <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Need Clarification?
                    </p>

                    <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                      Contact ADYANTA Technologies
                    </h2>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      For questions regarding this policy or related
                      technology engagements, contact our team directly.
                    </p>

                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      >
                        Contact ADYANTA
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                      >
                        Get a Project Quote
                      </Link>
                    </div>
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            INTERNAL NAVIGATION
        ======================================================= */}

        <section
          aria-labelledby="legal-explore-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="legal-explore-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our software services, verified portfolio,
                  technology capabilities and contact options.
                </p>
              </div>

              <nav
                aria-label="Legal page related navigation"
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
                  <ArrowRight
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
              Need Help With a Technology Engagement?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Connect with ADYANTA Technologies to discuss your software
              development, enterprise technology, AI automation, cloud,
              cybersecurity or digital transformation requirements.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Project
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