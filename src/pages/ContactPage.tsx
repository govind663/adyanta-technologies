import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const BUSINESS_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const BUSINESS_LATITUDE = 19.018535;
const BUSINESS_LONGITUDE = 73.086573;

interface ContactFormData {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  requirement: string;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  mobile: "",
  subject: "",
  requirement: "",
};

const GOOGLE_MAPS_URL =
  `https://www.google.com/maps/search/?api=1&query=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}`;

const GOOGLE_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}`;

const GOOGLE_MAPS_EMBED_URL =
  `https://www.google.com/maps?q=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}&z=16&output=embed`;

const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Mobile App Development",
  "ERP / CRM / HRMS",
  "AI Automation",
  "Cloud / DevOps",
  "Cybersecurity",
  "API Integration",
  "Digital Transformation",
  "Technical Consultation",
  "Other",
];

const RELATED_LINKS = [
  { label: "Software Services", to: "/services" },
  { label: "Technology Ecosystem", to: "/technology" },
  { label: "Industries We Serve", to: "/industries" },
  { label: "Verified Portfolio", to: "/portfolio" },
];

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const subject = form.subject.trim();
    const requirement = form.requirement.trim();

    if (!name || !email || !mobile || !requirement) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter your full name.");
      return;
    }

    if (name.length > 100) {
      toast.error("Your name must be 100 characters or fewer.");
      return;
    }

    if (
      email.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const mobileDigits = mobile.replace(/\D/g, "");

    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      toast.error(
        "Enter a valid phone number with 10–15 digits, including your country code if applicable.",
      );
      return;
    }

    if (subject.length > 150) {
      toast.error("Subject must be 150 characters or fewer.");
      return;
    }

    if (requirement.length < 10) {
      toast.error(
        "Please describe your requirement in at least 10 characters.",
      );
      return;
    }

    if (requirement.length > 3000) {
      toast.error("Your message must be 3,000 characters or fewer.");
      return;
    }

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        requirement: subject
          ? `[${subject}] ${requirement}`
          : requirement,
        source: "Contact Form",
        pageUrl: "/contact",
        status: "New",
        priority: "Medium",
      });

      setForm({ ...INITIAL_FORM });

      toast.success(
        "Your inquiry has been submitted successfully.",
      );
    } catch (error) {
      console.error("Contact form submission error:", error);

      toast.error(
        "We could not submit your inquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Contact-page business structured data.
   * PageMeta manages document metadata; this JSON-LD block
   * preserves the LocalBusiness schema previously passed to SeoHead.
   */
  const businessSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_NAME,
        url: `${SITE_URL}/`,
        telephone: COMPANY_INFO.phone,
        email: COMPANY_INFO.email,
        logo: `${SITE_URL}/assets/images/logo-dark.png`,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: COMPANY_NAME,
        alternateName: "ADYANTA Technologies",
        url: `${SITE_URL}/`,
        description:
          "ADYANTA Technologies provides custom software development, web and mobile applications, enterprise solutions, ERP, CRM, AI automation, cloud, DevOps, cybersecurity and digital transformation services.",
        telephone: COMPANY_INFO.phone,
        email: COMPANY_INFO.email,
        image: `${SITE_URL}/assets/images/logo-dark.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mansarover Complex, Sector-34, Kamothe",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "410209",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS_LATITUDE,
          longitude: BUSINESS_LONGITUDE,
        },
        areaServed: [
          { "@type": "City", name: "Navi Mumbai" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "State", name: "Maharashtra" },
          { "@type": "Country", name: "India" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        sameAs: [
          "https://www.linkedin.com/company/adyanta-technologies",
          "https://www.facebook.com/adyantatechnologies",
          "https://www.instagram.com/adyantatechnologies",
          "https://twitter.com/adyantatech",
          "https://www.youtube.com/@adyantatechnologies",
        ],
      },
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: "Contact ADYANTA Technologies",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#localbusiness`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  const businessSchemaJson = JSON.stringify(businessSchema).replace(
    /[<>&\u2028\u2029]/g,
    (character) => {
      const replacements: Record<string, string> = {
        "<": "\\u003c",
        ">": "\\u003e",
        "&": "\\u0026",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029",
      };

      return replacements[character];
    },
  );

  return (
    <div className="flex min-h-screen flex-col">
      <PageMeta
        title="Contact ADYANTA Technologies"
        description="Contact ADYANTA Technologies Pvt. Ltd. in Kamothe, Navi Mumbai for custom software, websites, mobile apps, ERP, CRM, AI automation, cloud, cybersecurity and digital transformation."
        canonicalPath="/contact"
        type="website"
        ogImage={`${SITE_URL}/assets/images/logo-dark.png`}
        ogImageAlt="ADYANTA Technologies Pvt. Ltd. - From Origin to Infinity"
      />

      <script
        id="adyanta-contact-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: businessSchemaJson }}
      />

      <BreadcrumbHero
        title="Contact ADYANTA Technologies"
        subtitle="Tell us about your business goals, technology challenges or upcoming project. Our team is ready to discuss the right solution for your requirements."
        badge="Let's Discuss Your Project"
        breadcrumbs={[{ label: "Contact Us" }]}
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* Contact overview */}
        <section
          aria-labelledby="contact-overview-heading"
          className="bg-background py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Company information */}
              <section className="space-y-7 lg:col-span-5">
                <header className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                    Get in Touch
                  </p>

                  <h1
                    id="contact-overview-heading"
                    className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    Let's Talk About Your Next Project
                  </h1>

                  <p className="text-sm leading-7 text-muted-foreground">
                    Whether you need a new digital product, business
                    automation or an enterprise software solution,
                    share your goals with us. We will help you identify
                    the next steps.
                  </p>
                </header>

                <div className="grid gap-3">
                  <article className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-foreground">
                          Visit Our Office
                        </h2>

                        <address className="mt-1 text-sm not-italic leading-6 text-muted-foreground">
                          {BUSINESS_ADDRESS}
                        </address>

                        <a
                          href={GOOGLE_DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400"
                        >
                          Get Directions
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>

                  <article className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-foreground">
                          Call Our Team
                        </h2>

                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(/[^\d+]/g, "")}`}
                          className="mt-1 inline-block break-words text-sm text-muted-foreground hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        >
                          {COMPANY_INFO.phone}
                        </a>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Discuss your project or request a consultation.
                        </p>
                      </div>
                    </div>
                  </article>

                  <article className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-amber-500/50">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-foreground">
                          Email Us
                        </h2>

                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="mt-1 inline-block break-all text-sm text-muted-foreground hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        >
                          {COMPANY_INFO.email}
                        </a>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Send us your requirements and project details.
                        </p>
                      </div>
                    </div>
                  </article>

                  <article className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-foreground">
                          Business Hours
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {COMPANY_INFO.hours}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Indian Standard Time (IST)
                        </p>
                      </div>
                    </div>
                  </article>
                </div>

                {/* WhatsApp consultation */}
                <article className="rounded-xl border border-emerald-600/20 bg-emerald-600/5 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-foreground">
                        Prefer WhatsApp?
                      </h2>

                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Start a conversation with our team about your
                        project or technical requirements.
                      </p>

                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        Chat on WhatsApp
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </section>

              {/* Inquiry form */}
              <section
                aria-labelledby="contact-form-heading"
                className="lg:col-span-7"
              >
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-9">
                  <header className="mb-7 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                      Project Enquiry
                    </p>

                    <h2
                      id="contact-form-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Tell Us What You Need
                    </h2>

                    <p className="text-sm leading-6 text-muted-foreground">
                      Complete the form below so we can understand
                      your requirements. Fields marked with{" "}
                      <span className="font-semibold text-amber-600">*</span>{" "}
                      are required.
                    </p>
                  </header>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="text-sm font-semibold text-foreground"
                        >
                          Full Name <span className="text-amber-600">*</span>
                        </label>

                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(event) =>
                            updateField("name", event.target.value)
                          }
                          autoComplete="name"
                          minLength={2}
                          maxLength={100}
                          required
                          disabled={submitting}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="text-sm font-semibold text-foreground"
                        >
                          Business Email <span className="text-amber-600">*</span>
                        </label>

                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(event) =>
                            updateField("email", event.target.value)
                          }
                          autoComplete="email"
                          maxLength={150}
                          required
                          disabled={submitting}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-mobile"
                          className="text-sm font-semibold text-foreground"
                        >
                          Phone / WhatsApp <span className="text-amber-600">*</span>
                        </label>

                        <Input
                          id="contact-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="+91 90000 00000"
                          value={form.mobile}
                          onChange={(event) =>
                            updateField("mobile", event.target.value)
                          }
                          autoComplete="tel"
                          maxLength={20}
                          required
                          disabled={submitting}
                        />

                        <p className="text-xs text-muted-foreground">
                          Include your country code if outside India.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-subject"
                          className="text-sm font-semibold text-foreground"
                        >
                          Service Required
                        </label>

                        <select
                          id="contact-subject"
                          name="subject"
                          value={form.subject}
                          onChange={(event) =>
                            updateField("subject", event.target.value)
                          }
                          disabled={submitting}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select a service (optional)</option>

                          {SERVICE_OPTIONS.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-requirement"
                        className="text-sm font-semibold text-foreground"
                      >
                        Project Details / Message{" "}
                        <span className="text-amber-600">*</span>
                      </label>

                      <Textarea
                        id="contact-requirement"
                        name="requirement"
                        rows={6}
                        placeholder="Tell us about your business challenge, required features, expected timeline or project goals..."
                        value={form.requirement}
                        onChange={(event) =>
                          updateField("requirement", event.target.value)
                        }
                        minLength={10}
                        maxLength={3000}
                        required
                        disabled={submitting}
                        className="resize-y"
                      />

                      <div className="flex justify-between gap-3 text-xs text-muted-foreground">
                        <span>Minimum 10 characters</span>
                        <span>{form.requirement.length}/3000</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />

                        <p className="text-xs leading-5 text-muted-foreground">
                          Please share only the information needed to
                          discuss your project. Do not include passwords,
                          payment details or other sensitive credentials.
                        </p>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-12 w-full bg-amber-500 text-sm font-bold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-52"
                    >
                      {submitting ? (
                        <>
                          <span
                            className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[#071A3D]/30 border-t-[#071A3D]"
                            aria-hidden="true"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                          Submit Project Enquiry
                        </>
                      )}
                    </Button>

                    <p
                      className="text-xs leading-5 text-muted-foreground"
                      aria-live="polite"
                    >
                      Your enquiry will be recorded for follow-up by
                      the ADYANTA team.
                    </p>
                  </form>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* Location and map */}
        <section
          aria-labelledby="location-map-heading"
          className="border-t border-border bg-muted/20 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Find Us
                </p>

                <h2
                  id="location-map-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  ADYANTA Technologies Office Location
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {BUSINESS_ADDRESS}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Open Map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={GOOGLE_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  Get Directions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <iframe
                title="Map showing the ADYANTA Technologies office location in Kamothe, Navi Mumbai"
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block w-full"
              />
            </div>

            <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />

              <p>
                <span className="font-semibold text-foreground">
                  Office address:
                </span>{" "}
                {BUSINESS_ADDRESS}
              </p>
            </div>
          </div>
        </section>

        {/* Related services */}
        <section
          aria-labelledby="contact-navigation-heading"
          className="bg-background py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-9">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Explore Our Capabilities
                </p>

                <h2
                  id="contact-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  How Can We Help Your Business?
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our services, technology capabilities,
                  industry solutions and project portfolio before
                  starting a conversation with our team.
                </p>
              </div>

              <nav
                aria-label="Related ADYANTA pages"
                className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                {RELATED_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-all hover:border-amber-500/60 hover:bg-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <span>{item.label}</span>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-amber-600 transition-transform group-hover:translate-x-1 dark:text-amber-400"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border bg-card py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to Move Your Project Forward?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Let's discuss your business goals and explore a practical
              technology solution that fits your requirements.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-emerald-600/50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ContactPage;
