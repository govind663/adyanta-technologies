import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Phone,
  Mail,
  Building2,
  Compass,
  Cpu,
  Lock,
  Server,
  Code2,
  Award,
  Quote,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { COMPANY_INFO, VERIFIED_PORTFOLIO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";
const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const LEADERSHIP = [
  {
    id: "abhishek-g-jha",
    name: "Abhishek G Jha",
    role: "CEO",
    image:
      "https://api.dicebear.com/9.x/initials/svg?seed=Abhishek%20G%20Jha&backgroundColor=F59E0B&fontFamily=Arial&fontWeight=700",
    focus:
      "Executive leadership, software engineering strategy, enterprise technology and long-term digital transformation.",
  },
  {
    id: "priya-abhishek-jha",
    name: "Priya Abhishek Jha",
    role: "CEO",
    image:
      "https://api.dicebear.com/9.x/initials/svg?seed=Priya%20Abhishek%20Jha&backgroundColor=F59E0B&fontFamily=Arial&fontWeight=700",
    focus:
      "Executive leadership, corporate direction, client engagement and organizational growth at ADYANTA Technologies.",
  },
];

export const AboutPage: React.FC = () => {
  const testimonialProjects = useMemo(
    () => VERIFIED_PORTFOLIO.slice(0, 6),
    [],
  );

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (testimonialProjects.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveTestimonial(
        (current) => (current + 1) % testimonialProjects.length,
      );
    }, 6000);

    return () => window.clearInterval(interval);
  }, [testimonialProjects.length]);

  const goToPrevious = () => {
    setActiveTestimonial((current) =>
      current === 0 ? testimonialProjects.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActiveTestimonial(
      (current) => (current + 1) % testimonialProjects.length,
    );
  };

  const activeProject = testimonialProjects[activeTestimonial];

  const aboutSchema = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    alternateName: "ADYANTA",
    url: SITE_URL,
    logo: COMPANY_INFO.logo,
    slogan: "FROM ORIGIN TO INFINITY",
    description:
      "ADYANTA Technologies Pvt. Ltd. is a software engineering and digital transformation company based in Kamothe, Navi Mumbai, delivering custom software, enterprise applications, e-governance platforms, AI automation, cloud, cybersecurity and technology solutions.",
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mansarover Complex, Kamothe, Sector-34",
      addressLocality: "Navi Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    employee: LEADERSHIP.map((person) => ({
      "@type": "Person",
      "@id": `${SITE_URL}/about#${person.id}`,
      name: person.name,
      jobTitle: person.role,
      image: person.image,
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
    })),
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
    sameAs: [
      "https://www.linkedin.com/company/adyanta-technologies",
      "https://www.facebook.com/adyantatechnologies",
      "https://www.instagram.com/adyantatechnologies",
      "https://twitter.com/adyantatech",
      "https://www.youtube.com/@adyantatechnologies",
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="About ADYANTA Technologies | Leadership, Engineering & Corporate Profile"
        description="Learn about ADYANTA Technologies Pvt. Ltd., its leadership, engineering principles, verified project portfolio, corporate headquarters in Kamothe, Navi Mumbai, and approach to enterprise software, e-governance, AI and digital transformation."
        canonicalPath="/about"
        schemaData={aboutSchema}
      />

      <main>
        {/* Breadcrumb Hero */}
        <BreadcrumbHero
          title="About ADYANTA Technologies"
          subtitle="From Origin to Infinity: Engineering enterprise software, e-governance platforms, AI automation and mission-critical digital solutions from Kamothe, Navi Mumbai."
          badge="Corporate Profile & Leadership"
          breadcrumbs={[{ label: "About Us" }]}
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
        />

        {/* Company Philosophy & Mission */}
        <section
          aria-labelledby="company-philosophy-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Company Ethos &amp; Foundation
                </span>

                <h2
                  id="company-philosophy-heading"
                  className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl"
                >
                  Engineering Without Compromise: Rooted in Precision
                </h2>

                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    The name{" "}
                    <strong className="text-foreground">ADYANTA</strong>{" "}
                    reflects the philosophical concepts of{" "}
                    <em>Adi</em> and <em>Anta</em>, representing origin and
                    culmination. Our corporate tagline,{" "}
                    <strong className="font-bold text-amber-500">
                      FROM ORIGIN TO INFINITY
                    </strong>
                    , represents an engineering approach built on strong
                    foundations, maintainable architecture and future-focused
                    digital systems.
                  </p>

                  <p>
                    ADYANTA Technologies Pvt. Ltd. develops custom software,
                    enterprise platforms, civic technology, automation systems,
                    AI-enabled applications, cloud infrastructure and digital
                    products for organizations with complex operational needs.
                  </p>

                  <p>
                    Our corporate focus is centered on practical engineering:
                    understanding business processes, translating them into
                    software architecture, delivering maintainable systems and
                    supporting long-term digital transformation.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Button
                    asChild
                    className="bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
                  >
                    <Link
                      to="/portfolio"
                      aria-label="Explore ADYANTA verified software deployments"
                    >
                      Explore Verified Deployments
                      <ArrowRight
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-border hover:bg-muted"
                  >
                    <Link
                      to="/contact"
                      aria-label="Visit the ADYANTA Technologies contact page"
                    >
                      Visit Our Navi Mumbai Office
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Strategic Pillars */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <article className="space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                    aria-hidden="true"
                  >
                    <Compass className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-base font-bold text-foreground">
                    Our Mission
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    To deliver resilient digital platforms, enterprise
                    applications, e-governance systems and maintainable
                    software architectures for organizations.
                  </p>
                </article>

                <article className="space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                    aria-hidden="true"
                  >
                    <Cpu className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-base font-bold text-foreground">
                    Our Vision
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    To combine disciplined software engineering with modern
                    intelligence and automation for sustainable digital growth.
                  </p>
                </article>

                <article className="space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                    aria-hidden="true"
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-base font-bold text-foreground">
                    Data &amp; IP Responsibility
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Project ownership, documentation, deployment strategy and
                    infrastructure decisions are handled according to the
                    commercial and technical requirements of each engagement.
                  </p>
                </article>

                <article className="space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                    aria-hidden="true"
                  >
                    <Building2 className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-base font-bold text-foreground">
                    Verified Corporate Presence
                  </h3>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Corporate headquarters:
                    <strong className="ml-1 text-foreground">
                      {COMPANY_ADDRESS}
                    </strong>
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Board & Executive Leadership */}
        <section
          id="leadership"
          aria-labelledby="leadership-heading"
          className="border-y border-border bg-muted/20 py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Board &amp; Executive Leadership
              </span>

              <h2
                id="leadership-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Leadership Behind ADYANTA Technologies
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                ADYANTA Technologies is led by executive leadership focused on
                engineering quality, corporate growth, client relationships and
                long-term technology delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {LEADERSHIP.map((leader) => (
                <article
                  id={leader.id}
                  key={leader.id}
                  className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    {/* Dummy Profile Image */}
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-500/30 bg-amber-500/10 shadow-md">
                      <img
                        src={leader.image}
                        alt={`${leader.name}, ${leader.role} at ADYANTA Technologies`}
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                          Executive Leadership
                        </span>

                        <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                          {leader.name}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-amber-600 dark:text-amber-400">
                          {leader.role}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {leader.focus}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground/80">
                          ADYANTA Technologies
                        </span>

                        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                          Executive Leadership
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Rigor & Security Principles */}
        <section
          aria-labelledby="engineering-principles-heading"
          className="border-y border-border bg-muted/30 py-16"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Architectural Standards
              </span>

              <h2
                id="engineering-principles-heading"
                className="font-display text-3xl font-bold text-foreground"
              >
                Core Principles of ADYANTA Engineering
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Our engineering methodology focuses on maintainability,
                performance, application security, documented architecture and
                practical deployment requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="space-y-3 rounded-2xl border border-border bg-card p-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"
                  aria-hidden="true"
                >
                  <Lock className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Application Security
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Security-conscious architecture can include role-based
                  access control, secure authentication, input validation,
                  audit logging and OWASP-aligned application security
                  practices.
                </p>
              </article>

              <article className="space-y-3 rounded-2xl border border-border bg-card p-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"
                  aria-hidden="true"
                >
                  <Server className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Scalability &amp; Performance
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Systems can be designed around optimized database queries,
                  caching, queues, efficient APIs, scalable infrastructure and
                  performance-aware application architecture.
                </p>
              </article>

              <article className="space-y-3 rounded-2xl border border-border bg-card p-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500"
                  aria-hidden="true"
                >
                  <Code2 className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground">
                  Modern &amp; Maintainable Code
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Modular application structure, typed development, documented
                  APIs, reusable components and maintainable source code help
                  support long-term software ownership.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Client Feedback Carousel */}
        <section
          id="client-feedback"
          aria-labelledby="client-feedback-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Quote
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Client Feedback &amp; Project Perspectives</span>
              </div>

              <h2
                id="client-feedback-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Client &amp; Project Perspectives
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore representative project perspectives from the published
                ADYANTA portfolio. Verified client quotations can be added here
                later when approved testimonial content is available.
              </p>
            </div>

            {activeProject && (
              <div className="mx-auto max-w-5xl">
                <article
                  className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#071A3D] p-7 text-white shadow-xl sm:p-10"
                  aria-live="polite"
                >
                  <div
                    className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                    <div className="md:col-span-8">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                        <CheckCircle2
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        Published Portfolio Perspective
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                        {activeProject.name}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-amber-300">
                        {activeProject.client}
                      </p>

                      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                        <Quote
                          className="mb-3 h-8 w-8 text-amber-400/70"
                          aria-hidden="true"
                        />

                        <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                          {activeProject.shortSummary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-200">
                          {activeProject.category}
                        </span>

                        {activeProject.technologies
                          .slice(0, 3)
                          .map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300"
                            >
                              {technology}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                          Project Reference
                        </span>

                        <div className="mt-4 space-y-3 text-sm">
                          <div>
                            <span className="block text-xs text-slate-400">
                              Client
                            </span>

                            <span className="font-semibold text-white">
                              {activeProject.client}
                            </span>
                          </div>

                          <div>
                            <span className="block text-xs text-slate-400">
                              Category
                            </span>

                            <span className="font-semibold text-white">
                              {activeProject.category}
                            </span>
                          </div>

                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-1.5 font-semibold text-amber-400 hover:underline"
                              aria-label={`Visit the live ${activeProject.name} project`}
                            >
                              <span>Visit Live Project</span>

                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goToPrevious}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        aria-label="Previous client project perspective"
                      >
                        <ChevronLeft
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={goToNext}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        aria-label="Next client project perspective"
                      >
                        <ChevronRight
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div
                      className="flex items-center gap-2"
                      aria-label="Client project carousel navigation"
                    >
                      {testimonialProjects.map((project, index) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setActiveTestimonial(index)}
                          className={`h-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                            index === activeTestimonial
                              ? "w-8 bg-amber-400"
                              : "w-2.5 bg-white/30 hover:bg-white/50"
                          }`}
                          aria-label={`Show ${project.name} project perspective`}
                          aria-current={
                            index === activeTestimonial
                              ? "true"
                              : undefined
                          }
                        />
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            )}
          </div>
        </section>

        {/* Trust & Capability Verification */}
        <section
          aria-labelledby="track-record-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Award
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Verifiable Track Record</span>
              </div>

              <h2
                id="track-record-heading"
                className="font-display text-3xl font-bold text-foreground"
              >
                Trust Rooted in Operational Platforms
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                ADYANTA focuses on published project information and
                operational software work rather than synthetic ratings or
                unverified testimonials. Explore representative projects below
                and use the live links where available for direct reference.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_PORTFOLIO.slice(0, 6).map((proj) => (
                <article
                  key={proj.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/40"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {proj.category}
                      </span>

                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-500">
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Published Project
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-foreground">
                      <Link
                        to={`/portfolio/${proj.slug}`}
                        className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                        aria-label={`Read the ${proj.name} case study`}
                      >
                        {proj.name}
                      </Link>
                    </h3>

                    <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {proj.shortSummary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs">
                    <span className="font-medium text-muted-foreground">
                      {proj.client}
                    </span>

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-amber-600 hover:underline dark:text-amber-400"
                        aria-label={`Visit the live ${proj.name} website`}
                      >
                        Audit Live
                        <ArrowRight
                          className="h-3 w-3"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Headquarters */}
        <section
          aria-labelledby="headquarters-heading"
          className="border-t border-border bg-muted/30 py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 rounded-2xl border border-border bg-card p-8 text-center shadow-sm md:flex-row md:text-left">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Corporate Headquarters
                </span>

                <h2
                  id="headquarters-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  {COMPANY_NAME}
                </h2>

                <address className="text-sm not-italic text-muted-foreground">
                  {COMPANY_ADDRESS}
                </address>

                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-foreground md:justify-start">
                  <a
                    href="tel:+919004763926"
                    className="flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400"
                    aria-label={`Call ${COMPANY_NAME}`}
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    {COMPANY_INFO.phone}
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400"
                    aria-label={`Email ${COMPANY_NAME}`}
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    {COMPANY_INFO.email}
                  </a>

                  <span className="flex items-center gap-1.5">
                    <Clock
                      className="h-3.5 w-3.5 text-amber-500"
                      aria-hidden="true"
                    />
                    {COMPANY_INFO.hours}
                  </span>
                </div>
              </div>

              <Button
                asChild
                className="shrink-0 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
              >
                <Link
                  to="/contact"
                  aria-label="Open ADYANTA Technologies directions, map and contact details"
                >
                  Open Directions &amp; Map
                  <ArrowRight
                    className="ml-1.5 h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};