
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  service: string;
  requirement: string;
}

interface ContactApiResponse {
  success?: boolean;
  message?: string;
  data?: {
    lead_id?: number;
  };
  errors?: Record<string, string[]>;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  mobile: "",
  service: "",
  requirement: "",
};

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

const GOOGLE_MAPS_URL =
  `https://www.google.com/maps/search/?api=1&query=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}`;

const GOOGLE_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}`;

const GOOGLE_MAPS_EMBED_URL =
  `https://www.google.com/maps?q=${BUSINESS_LATITUDE},${BUSINESS_LONGITUDE}&z=16&output=embed`;

/**
 * Automatically collect marketing attribution.
 *
 * No extra fields are displayed to the visitor.
 */
const getTrackingData = () => {
  const params = new URLSearchParams(window.location.search);

  const getValue = (key: string) => {
    const value = params.get(key)?.trim();
    return value ? value.slice(0, 255) : null;
  };

  return {
    source: "Contact Form",
    page_url: `${window.location.origin}${window.location.pathname}`,
    utm_source: getValue("utm_source"),
    utm_medium: getValue("utm_medium"),
    utm_campaign: getValue("utm_campaign"),
  };
};

export const ContactPage: React.FC = () => {
  const navigate = useNavigate();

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

  /**
   * Submit contact inquiry to Laravel.
   *
   * POST /api/v1/contact
   */
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const mobile = form.mobile.trim();
    const service = form.service.trim();
    const requirement = form.requirement.trim();

    // Required field validation.
    if (!name || !email || !mobile || !requirement) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (name.length < 2 || name.length > 100) {
      toast.error("Please enter a valid full name.");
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
        "Enter a valid phone number with 10–15 digits, including country code if applicable.",
      );
      return;
    }

    if (service.length > 255) {
      toast.error("Please select a valid service.");
      return;
    }

    if (requirement.length < 10 || requirement.length > 3000) {
      toast.error("Message must contain 10–3000 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const tracking = getTrackingData();

      const payload = {
        name,
        email,
        mobile,

        // Optional visitor information.
        company: null,
        service: service || null,
        industry: null,
        budget: null,
        timeline: null,
        location: null,
        requirement,

        // Automatically collected attribution.
        ...tracking,
      };

      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: ContactApiResponse = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || result.success !== true) {
        const validationMessage = result.errors
          ? Object.values(result.errors).flat()[0]
          : undefined;

        throw new Error(
          validationMessage ||
            result.message ||
            `Unable to submit inquiry. HTTP ${response.status}`,
        );
      }

      /**
       * SUCCESSFUL SUBMISSION
       *
       * Laravel has confirmed successful processing.
       * Reset the form and redirect to Thank You page.
       */
      setForm({ ...INITIAL_FORM });

      toast.success(
        result.message ||
          "Your inquiry has been submitted successfully.",
      );

      navigate("/thank-you");

    } catch (error) {
      console.error("Contact form API error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "We could not submit your inquiry. Please try again.",
      );

    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Business structured data.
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
        logo: `${SITE_URL}/assets/images/logo-dark.svg`,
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
        image: `${SITE_URL}/assets/images/logo-dark.svg`,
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
          "https://www.linkedin.com/in/adyanta-technologies/",
          "https://www.instagram.com/adyantatechnologies",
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
        ogImage={`${SITE_URL}/assets/images/logo-dark.svg`}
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

                  {/* Address */}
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

                  {/* Phone */}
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
                          className="mt-1 inline-block break-words text-sm text-muted-foreground hover:text-amber-600"
                        >
                          {COMPANY_INFO.phone}
                        </a>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Discuss your project or request a consultation.
                        </p>
                      </div>
                    </div>
                  </article>

                  {/* Email */}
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
                          className="mt-1 inline-block break-all text-sm text-muted-foreground hover:text-amber-600"
                        >
                          {COMPANY_INFO.email}
                        </a>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Send us your requirements and project details.
                        </p>
                      </div>
                    </div>
                  </article>

                  {/* Business hours */}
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
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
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
                      Just share your contact details and a brief
                      description of your project. Our team will
                      contact you to discuss the remaining details.
                    </p>
                  </header>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      {/* Full Name */}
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

                      {/* Email */}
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

                      {/* Phone */}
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

                      {/* Optional service */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-service"
                          className="text-sm font-semibold text-foreground"
                        >
                          Service Required
                          <span className="ml-1 text-xs font-normal text-muted-foreground">
                            (Optional)
                          </span>
                        </label>

                        <select
                          id="contact-service"
                          name="service"
                          value={form.service}
                          onChange={(event) =>
                            updateField("service", event.target.value)
                          }
                          disabled={submitting}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">
                            Select a service
                          </option>

                          {SERVICE_OPTIONS.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Project requirement */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-requirement"
                        className="text-sm font-semibold text-foreground"
                      >
                        How Can We Help You?{" "}
                        <span className="text-amber-600">*</span>
                      </label>

                      <Textarea
                        id="contact-requirement"
                        name="requirement"
                        rows={5}
                        placeholder="Briefly describe your project, business challenge or what you want to build..."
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

                    {/* Privacy note */}
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />

                        <p className="text-xs leading-5 text-muted-foreground">
                          Your enquiry details will be securely submitted
                          to our team for follow-up. Please do not include
                          passwords, payment details or sensitive credentials.
                        </p>
                      </div>
                    </div>

                    {/* Submit */}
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
                          Submit Enquiry
                        </>
                      )}
                    </Button>

                    <p
                      className="text-xs leading-5 text-muted-foreground"
                      aria-live="polite"
                    >
                      Our team will contact you using the details provided.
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
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Open Map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={GOOGLE_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600"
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
                    className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-all hover:border-amber-500/60 hover:bg-amber-500/5"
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
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-[#071A3D] transition-colors hover:bg-amber-600"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-emerald-600/50 hover:text-emerald-700"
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
