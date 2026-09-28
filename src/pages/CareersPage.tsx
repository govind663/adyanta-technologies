import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Send,
  MapPin,
  ShieldCheck,
  Users,
  Code2,
  Building2,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const CareersPage: React.FC = () => {
  const openings = useMemo(
    () => [
      {
        title: "Senior Laravel & PHP Systems Architect",
        type: "Full-time",
        location: "Kamothe, Navi Mumbai",
        dept: "E-Governance & Enterprise Backend",
        desc: "Architect secure statutory workflow systems, database schemas, and REST APIs for municipal corporations.",
      },
      {
        title: "Frontend React & TypeScript Specialist",
        type: "Full-time",
        location: "Kamothe, Navi Mumbai / Hybrid",
        dept: "Web & Client Applications",
        desc: "Build high-performance citizen interfaces, administrative dashboards, and responsive accessibility-compliant portals.",
      },
      {
        title: "DevOps & Linux Infrastructure Engineer",
        type: "Full-time",
        location: "Navi Mumbai",
        dept: "Cloud & Infrastructure",
        desc: "Maintain high-availability Ubuntu clusters, automated backup scripts, Nginx configurations, and CI/CD pipelines.",
      },
      {
        title: "AI & Automation Solutions Lead",
        type: "Full-time",
        location: "Navi Mumbai",
        dept: "Intelligent Systems",
        desc: "Implement grounded retrieval-augmented generation pipelines, CRM connectors, and conversational agents.",
      },
    ],
    [],
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    position: openings[0].title,
    linkedin: "",
    experience: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const careersSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/careers#webpage`,
      url: `${SITE_URL}/careers`,
      name: "Careers & Engineering Opportunities | ADYANTA Technologies",
      description:
        "Explore engineering career opportunities at ADYANTA Technologies in Navi Mumbai across Laravel, PHP, React, TypeScript, DevOps, Linux, AI and automation.",
      about: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: openings.length,
        itemListElement: openings.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "JobPosting",
            title: job.title,
            description: job.desc,
            employmentType: job.type === "Full-time" ? "FULL_TIME" : job.type,
            hiringOrganization: {
              "@type": "Organization",
              name: "ADYANTA Technologies Pvt. Ltd.",
              sameAs: SITE_URL,
            },
            jobLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Navi Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
            },
            industry: job.dept,
          },
        })),
      },
    }),
    [openings],
  );

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const position = form.position.trim();
    const linkedin = form.linkedin.trim();
    const experience = form.experience.trim();

    if (!name || !email || !mobile || !position) {
      toast.error(
        "Please enter your name, email, mobile number, and target position.",
      );
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (mobile.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: `Job Application: ${position}`,
        requirement:
          `[Career Application] Position: ${position} | ` +
          `Experience: ${experience || "Not provided"} | ` +
          `LinkedIn/Portfolio: ${linkedin || "Not provided"}`,
        source: "Career Form",
        pageUrl: "/careers",
        status: "New",
        priority: "Medium",
      });

      setTimeout(() => {
        setSubmitting(false);

        toast.success(
          "Your job application has been submitted to ADYANTA HR.",
        );

        setForm({
          name: "",
          email: "",
          mobile: "",
          position: openings[0].title,
          linkedin: "",
          experience: "",
        });
      }, 400);
    } catch (error) {
      console.error("Career form submission error:", error);

      setSubmitting(false);

      toast.error(
        "Unable to submit your application right now. Please try again.",
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title="Careers & Engineering Opportunities | Join ADYANTA Technologies"
        description="Explore engineering opportunities at ADYANTA Technologies in Navi Mumbai across Laravel, PHP, React, TypeScript, DevOps, Linux, AI and automation. Submit your profile directly to the team."
        canonicalPath="/careers"
        schemaData={careersSchema}
      />

      <BreadcrumbHero
        title="Build Systems That Matter"
        subtitle="Join the ADYANTA Technologies engineering team in Kamothe, Navi Mumbai and work across enterprise software, e-governance, cloud, AI and modern web technologies."
        badge="Engineering Careers"
        breadcrumbs={[
          {
            label: "Careers",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            CAREER INTRO
        ======================================================= */}

        <section
          aria-labelledby="careers-overview-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg">
                <Code2
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h2 className="mt-4 font-display text-lg font-bold text-foreground">
                  Engineering Focus
                </h2>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Work across Laravel, PHP, React, TypeScript, APIs,
                  enterprise applications, cloud infrastructure and
                  intelligent automation.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg">
                <Users
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h2 className="mt-4 font-display text-lg font-bold text-foreground">
                  Collaborative Delivery
                </h2>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Collaborate with engineering, delivery and technology
                  teams on real-world software and digital transformation
                  projects.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg">
                <ShieldCheck
                  className="h-6 w-6 text-amber-500"
                  aria-hidden="true"
                />

                <h2 className="mt-4 font-display text-lg font-bold text-foreground">
                  Quality & Reliability
                </h2>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Build maintainable, secure and performance-conscious
                  systems with practical engineering standards.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================================================
            OPENINGS + APPLICATION FORM
        ======================================================= */}

        <section
          aria-labelledby="careers-overview-heading"
          className="bg-card py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* ==================================================
                  OPENINGS
              ================================================== */}

              <section
                aria-labelledby="current-openings-heading"
                className="space-y-6 lg:col-span-7"
              >
                <header className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Open Positions
                  </p>

                  <h1
                    id="current-openings-heading"
                    className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    Current Engineering Openings
                  </h1>

                  <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                    Explore current roles across backend engineering,
                    frontend development, infrastructure and AI
                    automation.
                  </p>
                </header>

                <div className="space-y-4">
                  {openings.map((job) => {
                    const isSelected = form.position === job.title;

                    return (
                      <article
                        key={job.title}
                        className={`rounded-xl border bg-background p-6 transition-all ${
                          isSelected
                            ? "border-amber-500/60 shadow-md"
                            : "border-border hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded bg-muted px-2.5 py-1 text-[10px] font-semibold text-foreground/80">
                            {job.dept}
                          </span>

                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <MapPin
                              className="h-3.5 w-3.5 text-amber-500"
                              aria-hidden="true"
                            />
                            {job.location}
                          </span>
                        </div>

                        <div className="mt-4 flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                            <Briefcase
                              className="h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <h2 className="font-display text-lg font-bold text-foreground">
                              {job.title}
                            </h2>

                            <p className="mt-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                              {job.type}
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                          {job.desc}
                        </p>

                        <div className="mt-5 border-t border-border/60 pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setForm({
                                ...form,
                                position: job.title,
                              });

                              toast.info(
                                `${job.title} selected for application.`,
                              );
                            }}
                            aria-pressed={isSelected}
                            className={
                              isSelected
                                ? "inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                : "inline-flex items-center gap-2 rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                            }
                          >
                            {isSelected
                              ? "Selected Role"
                              : "Apply for this Role"}

                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* ==================================================
                  APPLICATION FORM
              ================================================== */}

              <aside className="lg:col-span-5">
                <section
                  aria-labelledby="application-form-heading"
                  className="sticky top-28 rounded-xl border border-border bg-background p-6 shadow-md sm:p-8"
                >
                  <div className="space-y-2 border-b border-border/60 pb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Candidate Submission
                    </span>

                    <h2
                      id="application-form-heading"
                      className="font-display text-xl font-bold text-foreground"
                    >
                      Apply to ADYANTA Technologies
                    </h2>

                    <p className="text-xs leading-5 text-muted-foreground">
                      Submit your profile directly to our engineering and
                      HR team for the selected role.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="mt-5 space-y-3 text-xs"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="career-position"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Target Position *
                      </label>

                      <Input
                        id="career-position"
                        name="position"
                        type="text"
                        value={form.position}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            position: event.target.value,
                          })
                        }
                        maxLength={150}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-name"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Full Name *
                      </label>

                      <Input
                        id="career-name"
                        name="name"
                        type="text"
                        placeholder="Candidate Name"
                        value={form.name}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            name: event.target.value,
                          })
                        }
                        autoComplete="name"
                        minLength={2}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-email"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Email *
                      </label>

                      <Input
                        id="career-email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            email: event.target.value,
                          })
                        }
                        autoComplete="email"
                        maxLength={150}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-mobile"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Mobile Number *
                      </label>

                      <Input
                        id="career-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 90000 00000"
                        value={form.mobile}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            mobile: event.target.value,
                          })
                        }
                        autoComplete="tel"
                        minLength={10}
                        maxLength={20}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-linkedin"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        LinkedIn / GitHub / Portfolio URL
                      </label>

                      <Input
                        id="career-linkedin"
                        name="linkedin"
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={form.linkedin}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            linkedin: event.target.value,
                          })
                        }
                        autoComplete="url"
                        maxLength={300}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-experience"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Summary of Experience
                      </label>

                      <Textarea
                        id="career-experience"
                        name="experience"
                        rows={4}
                        placeholder="Briefly describe your core stack, projects built, and years of experience..."
                        value={form.experience}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            experience: event.target.value,
                          })
                        }
                        maxLength={2000}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-10 w-full rounded-md bg-amber-500 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                      <Send
                        className="mr-2 h-3.5 w-3.5"
                        aria-hidden="true"
                      />

                      {submitting
                        ? "Submitting..."
                        : "Submit Job Application"}
                    </Button>

                    <p className="pt-1 text-[10px] leading-5 text-muted-foreground">
                      Please submit accurate professional information.
                      Candidate screening and selection depend on role
                      requirements and the application review process.
                    </p>
                  </form>
                </section>
              </aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            CAREER VALUE / ENGINEERING ENVIRONMENT
        ======================================================= */}

        <section
          aria-labelledby="career-environment-heading"
          className="border-t border-border/60 bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Engineering Environment
              </p>

              <h2
                id="career-environment-heading"
                className="font-display text-2xl font-bold text-foreground sm:text-3xl"
              >
                Technology, Ownership & Practical Engineering
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                ADYANTA Technologies works across custom software
                development, enterprise systems, e-governance, AI
                automation, cloud engineering and cybersecurity. Engineers
                contribute to practical software delivery, system
                architecture, integrations and ongoing product
                improvements.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                "Laravel & PHP Engineering",
                "React & TypeScript Applications",
                "Cloud, Linux & DevOps",
                "AI & Workflow Automation",
              ].map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-4"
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
        </section>

        {/* ======================================================
            INTERNAL SEO NAVIGATION
        ======================================================= */}

        <section
          aria-labelledby="careers-navigation-heading"
          className="bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="careers-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Learn more about our engineering services, technology
                  capabilities, industries and verified project work.
                </p>
              </div>

              <nav
                aria-label="Career related navigation"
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
              Build Your Career With ADYANTA
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Explore current engineering opportunities and submit your
              profile for software development, enterprise technology,
              infrastructure, AI and automation roles.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#current-openings-heading"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                View Open Positions
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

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