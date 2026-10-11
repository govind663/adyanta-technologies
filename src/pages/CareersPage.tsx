
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  CheckCircle2,
  ArrowRight,
  Send,
  MapPin,
  ShieldCheck,
  Users,
  Code2,
  ExternalLink,
  Clock3,
  Sparkles,
  Laptop,
  Server,
  Bot,
  Check,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const OPENINGS = [
  {
    id: "laravel-architect",
    title: "Senior Laravel & PHP Systems Architect",
    type: "Full-time",
    location: "Kamothe, Navi Mumbai",
    department: "Enterprise Backend",
    description:
      "Design secure enterprise applications, statutory workflows, database architectures and scalable REST APIs.",
    skills: ["Laravel", "PHP", "MySQL", "REST APIs"],
    icon: Code2,
  },
  {
    id: "react-specialist",
    title: "Frontend React & TypeScript Specialist",
    type: "Full-time",
    location: "Navi Mumbai / Hybrid",
    department: "Web Applications",
    description:
      "Build responsive customer portals, accessible interfaces and high-performance administrative dashboards.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Accessibility"],
    icon: Laptop,
  },
  {
    id: "devops-engineer",
    title: "DevOps & Linux Infrastructure Engineer",
    type: "Full-time",
    location: "Navi Mumbai",
    department: "Cloud & Infrastructure",
    description:
      "Maintain Linux servers, Nginx deployments, monitoring, automated backups and reliable CI/CD pipelines.",
    skills: ["Linux", "Nginx", "CI/CD", "Cloud"],
    icon: Server,
  },
  {
    id: "ai-automation",
    title: "AI & Automation Solutions Lead",
    type: "Full-time",
    location: "Navi Mumbai",
    department: "Intelligent Systems",
    description:
      "Develop practical AI workflows, retrieval-augmented generation systems, business integrations and conversational agents.",
    skills: ["AI", "RAG", "API Integration", "Automation"],
    icon: Bot,
  },
] as const;

type Opening = (typeof OPENINGS)[number];

interface ApplicationForm {
  name: string;
  email: string;
  mobile: string;
  position: string;
  linkedin: string;
  experience: string;
}

const createEmptyForm = (position = OPENINGS[0].title): ApplicationForm => ({
  name: "",
  email: "",
  mobile: "",
  position,
  linkedin: "",
  experience: "",
});

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const isValidPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
};

const isValidProfileUrl = (value: string) => {
  if (!value) return true;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

const CareersPage: React.FC = () => {
  const [form, setForm] = useState<ApplicationForm>(() =>
    createEmptyForm(),
  );
  const [submitting, setSubmitting] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>(OPENINGS[0].id);
  const [formError, setFormError] = useState("");

  const updateField = <K extends keyof ApplicationForm>(
    field: K,
    value: ApplicationForm[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (formError) setFormError("");
  };

  const selectRole = (job: Opening) => {
    setSelectedRole(job.id);
    updateField("position", job.title);
  };

  const careersSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/careers#webpage`,
      url: `${SITE_URL}/careers`,
      name: "Careers at ADYANTA Technologies",
      description:
        "Explore software engineering and technology career opportunities at ADYANTA Technologies.",
      about: {
        "@type": "Organization",
        name: COMPANY_NAME,
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        name: "Engineering role categories",
        numberOfItems: OPENINGS.length,
        itemListElement: OPENINGS.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: job.title,
          description: job.description,
        })),
      },
    }),
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const position = form.position.trim();
    const linkedin = form.linkedin.trim();
    const experience = form.experience.trim();

    let error = "";

    if (!name || !email || !mobile || !position) {
      error = "Please complete all required fields.";
    } else if (name.length < 2 || name.length > 100) {
      error = "Name must contain between 2 and 100 characters.";
    } else if (!isValidEmail(email) || email.length > 150) {
      error = "Please enter a valid email address.";
    } else if (!isValidPhone(mobile)) {
      error = "Enter a valid mobile number with 10–15 digits.";
    } else if (position.length > 150) {
      error = "Position must not exceed 150 characters.";
    } else if (linkedin.length > 300 || !isValidProfileUrl(linkedin)) {
      error = "Please enter a valid HTTP or HTTPS profile URL.";
    } else if (experience.length > 2000) {
      error = "Experience summary must not exceed 2,000 characters.";
    }

    if (error) {
      setFormError(error);
      toast.error(error);
      return;
    }

    setSubmitting(true);
    setFormError("");

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        service: `Job Application: ${position}`,
        requirement: [
          "[Career Application]",
          `Position: ${position}`,
          `Experience: ${experience || "Not provided"}`,
          `LinkedIn/GitHub/Portfolio: ${linkedin || "Not provided"}`,
        ].join(" | "),
        source: "Career Form",
        pageUrl: "/careers",
        status: "New",
        priority: "Medium",
      });

      toast.success("Your application has been recorded successfully.");
      setForm(createEmptyForm());
      setSelectedRole(OPENINGS[0].id);
    } catch (error) {
      console.error("Career application submission failed:", error);
      setFormError(
        "We could not record your application. Please try again.",
      );
      toast.error("Unable to submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHead
        title="Careers | Join ADYANTA Technologies"
        description="Explore software engineering opportunities in Laravel, PHP, React, TypeScript, DevOps, Linux, AI and automation at ADYANTA Technologies."
        canonicalPath="/careers"
        schemaData={careersSchema}
      />

      <BreadcrumbHero
        title="Build Systems That Matter"
        subtitle="Bring your engineering skills to practical software, enterprise platforms, cloud infrastructure and intelligent automation."
        badge="Careers at ADYANTA"
        breadcrumbs={[{ label: "Careers" }]}
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Intro */}
        <section
          aria-label="Working at ADYANTA"
          className="relative overflow-hidden border-b border-border bg-background py-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Engineering with purpose
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <h1 className="max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Your next chapter starts with{" "}
                  <span className="text-amber-500">meaningful work.</span>
                </h1>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Explore opportunities to solve real engineering
                  challenges, improve digital experiences and build
                  dependable technology with a collaborative team.
                </p>

                <a
                  href="#open-positions"
                  className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                >
                  Explore open roles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    icon: Code2,
                    title: "Engineering first",
                    description:
                      "Thoughtful architecture and maintainable code.",
                  },
                  {
                    icon: Users,
                    title: "Team collaboration",
                    description:
                      "Work across disciplines and project teams.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Quality matters",
                    description:
                      "Secure, reliable and accessible solutions.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <h2 className="text-sm font-bold">{item.title}</h2>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Open positions */}
        <section
          id="open-positions"
          aria-labelledby="open-positions-heading"
          className="bg-card py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Opportunities
                </p>

                <h2
                  id="open-positions-heading"
                  className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  Find your role
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                  Select a role to prefill your application. You can also
                  enter another position in the form.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-muted-foreground">
                <BriefcaseBusiness
                  className="h-4 w-4 text-amber-500"
                  aria-hidden="true"
                />
                {OPENINGS.length} listed role categories
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              {/* Job cards */}
              <div className="space-y-4">
                {OPENINGS.map((job) => {
                  const selected = selectedRole === job.id;
                  const JobIcon = job.icon;

                  return (
                    <article
                      key={job.id}
                      className={`relative overflow-hidden rounded-2xl border bg-background p-5 transition-all duration-200 sm:p-6 ${
                        selected
                          ? "border-amber-500/70 shadow-lg shadow-amber-500/5"
                          : "border-border hover:border-amber-500/40 hover:shadow-md"
                      }`}
                    >
                      {selected && (
                        <div className="absolute inset-y-0 left-0 w-1 bg-amber-500" />
                      )}

                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                          <JobIcon className="h-6 w-6" aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-muted px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
                              {job.department}
                            </span>

                            {selected && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                                <Check className="h-3 w-3" aria-hidden="true" />
                                Selected
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 text-base font-bold leading-6 sm:text-lg">
                            {job.title}
                          </h3>

                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock3
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {job.type}
                            </span>

                            <span className="inline-flex items-center gap-1.5">
                              <MapPin
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {job.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-muted-foreground">
                        {job.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 border-t border-border pt-4">
                        <Button
                          type="button"
                          variant={selected ? "default" : "outline"}
                          onClick={() => selectRole(job)}
                          aria-pressed={selected}
                          className={
                            selected
                              ? "w-full border-amber-500 bg-amber-500 text-slate-950 hover:bg-amber-400 sm:w-auto"
                              : "w-full border-amber-500/60 hover:border-amber-500 hover:bg-amber-500/10 sm:w-auto"
                          }
                        >
                          {selected ? "Role selected" : "Apply for this role"}
                          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </article>
                  );
                })}

                <p className="px-1 text-xs leading-5 text-muted-foreground">
                  Role descriptions reflect the positions listed on this
                  page. Confirm availability with the recruitment team.
                </p>
              </div>

              {/* Application form */}
              <aside
                id="application-form"
                className="lg:sticky lg:top-24"
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-xl shadow-black/5">
                  <div className="relative overflow-hidden bg-slate-950 p-6 text-white sm:p-8">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/15 blur-2xl" />

                    <div className="relative">
                      <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                        <Send className="h-3 w-3" aria-hidden="true" />
                        Candidate application
                      </span>

                      <h2 className="mt-4 font-display text-2xl font-bold">
                        Let's get to know you.
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Share your details and professional background
                        with our team.
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-5 sm:p-7"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="career-position"
                        className="mb-2 block text-xs font-semibold"
                      >
                        Target position <span className="text-amber-500">*</span>
                      </label>

                      <Input
                        id="career-position"
                        name="position"
                        value={form.position}
                        onChange={(event) =>
                          updateField("position", event.target.value)
                        }
                        placeholder="Enter your target position"
                        maxLength={150}
                        autoComplete="organization-title"
                        required
                        aria-invalid={Boolean(formError)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-name"
                        className="mb-2 block text-xs font-semibold"
                      >
                        Full name <span className="text-amber-500">*</span>
                      </label>

                      <Input
                        id="career-name"
                        name="name"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="Your full name"
                        autoComplete="name"
                        minLength={2}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-email"
                          className="mb-2 block text-xs font-semibold"
                        >
                          Email address <span className="text-amber-500">*</span>
                        </label>

                        <Input
                          id="career-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          value={form.email}
                          onChange={(event) =>
                            updateField("email", event.target.value)
                          }
                          placeholder="you@example.com"
                          autoComplete="email"
                          maxLength={150}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="career-mobile"
                          className="mb-2 block text-xs font-semibold"
                        >
                          Mobile number <span className="text-amber-500">*</span>
                        </label>

                        <Input
                          id="career-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          value={form.mobile}
                          onChange={(event) =>
                            updateField("mobile", event.target.value)
                          }
                          placeholder="+91 90000 00000"
                          autoComplete="tel"
                          maxLength={20}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="career-profile"
                        className="mb-2 block text-xs font-semibold"
                      >
                        LinkedIn, GitHub or portfolio
                      </label>

                      <Input
                        id="career-profile"
                        name="linkedin"
                        type="url"
                        inputMode="url"
                        value={form.linkedin}
                        onChange={(event) =>
                          updateField("linkedin", event.target.value)
                        }
                        placeholder="https://..."
                        autoComplete="url"
                        maxLength={300}
                      />

                      <p className="mt-1.5 text-[11px] text-muted-foreground">
                        Use a complete URL starting with https:// or http://.
                      </p>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <label
                          htmlFor="career-experience"
                          className="text-xs font-semibold"
                        >
                          Experience summary
                        </label>

                        <span className="text-[10px] tabular-nums text-muted-foreground">
                          {form.experience.length}/2000
                        </span>
                      </div>

                      <Textarea
                        id="career-experience"
                        name="experience"
                        value={form.experience}
                        onChange={(event) =>
                          updateField("experience", event.target.value)
                        }
                        placeholder="Describe your skills, projects, experience and preferred technologies..."
                        rows={5}
                        maxLength={2000}
                        className="resize-y"
                      />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs leading-5 text-destructive"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{formError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-12 w-full bg-amber-500 font-bold text-slate-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <span
                            className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950"
                            aria-hidden="true"
                          />
                          Submitting application...
                        </>
                      ) : (
                        <>
                          Submit application
                          <ArrowRight
                            className="ml-2 h-4 w-4"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-[11px] leading-5 text-muted-foreground">
                      Please provide accurate contact and professional
                      information. Your submission will be recorded through
                      the site's configured lead-storage service.
                    </p>
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Engineering environment */}
        <section
          aria-labelledby="engineering-environment-heading"
          className="border-y border-border bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Our technology landscape
              </p>

              <h2
                id="engineering-environment-heading"
                className="mt-3 font-display text-2xl font-bold sm:text-3xl"
              >
                Practical engineering. Reliable outcomes.
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Explore work across custom software, enterprise systems,
                e-governance, infrastructure and intelligent automation.
                We value clear communication, maintainable code, secure
                implementation and continuous improvement.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Laravel & PHP",
                "React & TypeScript",
                "Linux & DevOps",
                "AI & Automation",
              ].map((technology) => (
                <div
                  key={technology}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/40"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold">{technology}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related navigation */}
        <section
          aria-labelledby="careers-explore-heading"
          className="bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-2xl border border-border bg-background p-6 sm:p-9">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Explore more
                </p>

                <h2
                  id="careers-explore-heading"
                  className="mt-3 font-display text-2xl font-bold sm:text-3xl"
                >
                  Discover ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Learn about our services, technology capabilities and
                  project work.
                </p>
              </div>

              <nav
                aria-label="Related pages"
                className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  { label: "Software Services", href: "/services" },
                  { label: "Technology Ecosystem", href: "/technology" },
                  { label: "Project Portfolio", href: "/portfolio" },
                  { label: "Contact Our Team", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold transition-all hover:border-amber-500/60 hover:bg-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              From Origin to Infinity
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Ready to build what's next?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Explore the listed opportunities and share your experience
              with the ADYANTA Technologies team.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#open-positions"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Explore opportunities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-amber-400/60 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Contact ADYANTA
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CareersPage;
