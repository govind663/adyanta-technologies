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
  Building2,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    requirement: "",
  });

  const [submitting, setSubmitting] = useState(false);

  /**
   * ============================================================
   * BUSINESS LOCATION
   * ============================================================
   */

  const businessAddress =
    "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

  const businessLatitude = 19.018535;
  const businessLongitude = 73.086573;

  const businessCoordinates =
    `${businessLatitude},${businessLongitude}`;

  /**
   * ============================================================
   * GOOGLE MAP URLs
   * ============================================================
   */

  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      businessAddress,
    )}`;

  const googleDirectionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      businessAddress,
    )}`;

  const googleMapsEmbedUrl =
    `https://www.google.com/maps?q=${businessLatitude},${businessLongitude}&z=17&output=embed`;

  /**
   * ============================================================
   * FORM SUBMISSION
   * ============================================================
   */

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const mobile = form.mobile.trim();
    const subject = form.subject.trim();
    const requirement = form.requirement.trim();

    if (!name || !email || !mobile || !requirement) {
      toast.error(
        "Please fill in your name, email, mobile, and message.",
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

    if (requirement.length < 10) {
      toast.error(
        "Please provide a little more detail about your requirement.",
      );
      return;
    }

    setSubmitting(true);

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        requirement: `[${subject || "General Contact"}] ${requirement}`,
        source: "Contact Form",
        pageUrl: "/contact",
        status: "New",
        priority: "Medium",
      });

      setTimeout(() => {
        setSubmitting(false);

        toast.success(
          "Your inquiry has been submitted successfully.",
        );

        setForm({
          name: "",
          email: "",
          mobile: "",
          subject: "",
          requirement: "",
        });
      }, 400);
    } catch (error) {
      console.error("Contact form submission error:", error);

      setSubmitting(false);

      toast.error(
        "Unable to submit your inquiry. Please try again.",
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* ======================================================
          SEO
      ======================================================= */}

      <SeoHead
        title="Contact ADYANTA Technologies | Software Company in Kamothe, Navi Mumbai"
        description="Contact ADYANTA Technologies Pvt. Ltd. at Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India. Discuss custom software development, Laravel, React, ERP, CRM, AI automation, cloud, cybersecurity, mobile apps and digital transformation."
        canonicalPath="/contact"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/contact#localbusiness`,
          name: "ADYANTA Technologies Pvt. Ltd.",
          alternateName: "ADYANTA Technologies",
          url: `${SITE_URL}/contact`,
          description:
            "ADYANTA Technologies Pvt. Ltd. provides custom software development, web and mobile application development, Laravel, PHP, React, ERP, CRM, HRMS, AI automation, cloud, DevOps, cybersecurity, API integration and digital transformation services.",
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          image:
            "https://adyanta.shivshaktiequipments.com/assets/images/logo-mark.png",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Mansarover Complex, Sector-34, Kamothe",
            addressLocality: "Navi Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "410209",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: businessLatitude,
            longitude: businessLongitude,
          },
          areaServed: [
            {
              "@type": "City",
              name: "Navi Mumbai",
            },
            {
              "@type": "City",
              name: "Mumbai",
            },
            {
              "@type": "State",
              name: "Maharashtra",
            },
            {
              "@type": "Country",
              name: "India",
            },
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
            availableLanguage: [
              "English",
              "Hindi",
              "Marathi",
            ],
          },
          sameAs: [
            COMPANY_INFO.whatsappUrl,
          ],
        }}
      />

      {/* ======================================================
          BREADCRUMB HERO
      ======================================================= */}

      <BreadcrumbHero
        title="Contact ADYANTA Technologies"
        subtitle="Contact ADYANTA Technologies Pvt. Ltd. at Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra for custom software development, enterprise solutions, AI automation, ERP, CRM, cloud, cybersecurity and digital transformation."
        badge="Connect With Our Technology Team"
        breadcrumbs={[
          {
            label: "Contact Us",
          },
        ]}
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {/* ======================================================
            MAIN CONTACT SECTION
        ======================================================= */}

        <section
          aria-labelledby="contact-overview-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* ==================================================
                  COMPANY INFORMATION
              ================================================== */}

              <section
                aria-labelledby="contact-overview-heading"
                className="space-y-8 lg:col-span-5"
              >
                <header className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Office Location
                  </span>

                  <h1
                    id="contact-overview-heading"
                    className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    ADYANTA Technologies Office
                  </h1>

                  <p className="text-sm leading-7 text-muted-foreground">
                    Connect with ADYANTA Technologies for software
                    development, enterprise technology solutions,
                    digital transformation, AI automation and
                    technical partnerships in Kamothe, Navi Mumbai
                    and across India.
                  </p>
                </header>

                <div className="space-y-4">
                  {/* ADDRESS */}
                  <article className="rounded-xl border border-border bg-card p-4 transition-all hover:border-amber-500/40 hover:shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                        <MapPin
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h2 className="text-xs font-bold text-foreground">
                          Business Address
                        </h2>

                        <address className="mt-1 not-italic text-xs leading-relaxed text-muted-foreground">
                          {businessAddress}
                        </address>

                        <a
                          href={googleDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                        >
                          Get Directions
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* PHONE */}
                  <article className="rounded-xl border border-border bg-card p-4 transition-all hover:border-amber-500/40 hover:shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                        <Phone
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h2 className="text-xs font-bold text-foreground">
                          Phone / WhatsApp
                        </h2>

                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(
                            /\s+/g,
                            "",
                          )}`}
                          className="mt-1 block text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* EMAIL */}
                  <article className="rounded-xl border border-border bg-card p-4 transition-all hover:border-amber-500/40 hover:shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                        <Mail
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h2 className="text-xs font-bold text-foreground">
                          Official Email
                        </h2>

                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="mt-1 block break-all text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* HOURS */}
                  <article className="rounded-xl border border-border bg-card p-4 transition-all hover:border-amber-500/40 hover:shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                        <Clock
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h2 className="text-xs font-bold text-foreground">
                          Operating Hours
                        </h2>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {COMPANY_INFO.hours} (Indian Standard
                          Time)
                        </p>
                      </div>
                    </div>
                  </article>
                </div>

                {/* WHATSAPP */}
                <article className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <div className="space-y-3">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <MessageSquare
                        className="h-4 w-4 text-emerald-700"
                        aria-hidden="true"
                      />
                      Instant WhatsApp Consultation
                    </h2>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Need a project discussion, software consultation
                      or technical clarification? Connect directly
                      with our team through WhatsApp.
                    </p>

                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                    >
                      <MessageSquare
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Start WhatsApp Chat
                      <ExternalLink
                        className="h-3 w-3"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </section>

              {/* ==================================================
                  CONTACT FORM
              ================================================== */}

              <section
                aria-labelledby="contact-form-heading"
                className="lg:col-span-7"
              >
                <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <header className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Project Consultation
                    </span>

                    <h2
                      id="contact-form-heading"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Submit Your Project Inquiry
                    </h2>

                    <p className="text-xs leading-6 text-muted-foreground">
                      Tell us about your software, website, mobile
                      app, ERP, CRM, AI automation, cloud,
                      cybersecurity or digital transformation
                      requirements. Our team will review your inquiry.
                    </p>
                  </header>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 text-xs"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Full Name *
                        </label>

                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          placeholder="e.g. Rajesh Sharma"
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
                          htmlFor="contact-email"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Email *
                        </label>

                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="name@organization.com"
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
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-mobile"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Mobile / WhatsApp Number *
                        </label>

                        <Input
                          id="contact-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="+91 90047 00000"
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
                          htmlFor="contact-subject"
                          className="mb-1 block font-semibold text-foreground"
                        >
                          Subject / Practice Area
                        </label>

                        <Input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          placeholder="e.g. Website / ERP / AI Automation"
                          value={form.subject}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              subject: event.target.value,
                            })
                          }
                          maxLength={150}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-requirement"
                        className="mb-1 block font-semibold text-foreground"
                      >
                        Message / Project Requirements *
                      </label>

                      <Textarea
                        id="contact-requirement"
                        name="requirement"
                        rows={6}
                        placeholder="Describe your business, requirements, technology needs, expected timeline and other project details..."
                        value={form.requirement}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            requirement: event.target.value,
                          })
                        }
                        minLength={10}
                        maxLength={3000}
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="h-10 w-full bg-amber-500 px-8 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 sm:w-auto"
                      >
                        <Send
                          className="mr-2 h-3.5 w-3.5"
                          aria-hidden="true"
                        />

                        {submitting
                          ? "Submitting Inquiry..."
                          : "Submit Inquiry"}
                      </Button>

                      <span className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <ShieldCheck
                          className="h-3.5 w-3.5 text-amber-500"
                          aria-hidden="true"
                        />
                        Your requirements are reviewed by the
                        technology team.
                      </span>
                    </div>
                  </form>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* ======================================================
            GOOGLE MAP + LOCATION
        ======================================================= */}

        <section
          aria-labelledby="location-map-heading"
          className="border-t border-border bg-muted/20 py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="space-y-5">
              {/* MAP HEADER */}
              <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-5 w-5 text-amber-500"
                      aria-hidden="true"
                    />

                    <h2
                      id="location-map-heading"
                      className="font-display text-xl font-bold text-foreground"
                    >
                      ADYANTA Technologies Location
                    </h2>
                  </div>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {businessAddress}
                  </p>

                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Coordinates: {businessCoordinates}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Get Directions
                    <ExternalLink
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Open in Google Maps
                    <ExternalLink
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </header>

              {/* MAP */}
              <div className="relative h-80 w-full overflow-hidden rounded-xl border border-border bg-muted shadow-sm sm:h-96">
                <iframe
                  title="ADYANTA Technologies Pvt. Ltd. - Mansarover Complex, Sector 34, Kamothe, Navi Mumbai"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                  }}
                  src={googleMapsEmbedUrl}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />

                {/* RED LOCATION MARKER */}
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies location on Google Maps"
                  title="ADYANTA Technologies Pvt. Ltd."
                  className="group absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-full"
                >
                  <div className="relative flex flex-col items-center">
                    {/* PIN */}
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-red-600 shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-110">
                      <MapPin
                        className="h-6 w-6 text-white"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </div>

                    {/* PIN TIP */}
                    <div className="-mt-[7px] h-4 w-4 rotate-45 border-r-[3px] border-b-[3px] border-white bg-red-600" />

                    {/* LOCATION LABEL */}
                    <div className="pointer-events-none absolute left-1/2 top-[52px] -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-800 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      ADYANTA Technologies
                    </div>
                  </div>
                </a>
              </div>

              {/* LOCATION INFO */}
              <div className="flex flex-col gap-3 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />

                  <p>
                    <strong className="text-foreground">
                      ADYANTA Technologies Pvt. Ltd.
                    </strong>{" "}
                    — {businessAddress}
                  </p>
                </div>

                <a
                  href={googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  Navigate to Office
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            INTERNAL SEO NAVIGATION
        ======================================================= */}

        <section
          aria-labelledby="contact-navigation-heading"
          className="bg-background py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>

                <h2
                  id="contact-navigation-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our software services, technology
                  capabilities, industries, verified portfolio and
                  project consultation options.
                </p>
              </div>

              <nav
                aria-label="Contact related navigation"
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
                  to="/industries"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Industries We Serve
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
              </nav>
            </div>
          </div>
        </section>

        {/* ======================================================
            FINAL CTA
        ======================================================= */}

        <section className="border-t border-border/60 bg-card py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let's Build Your Next Digital System
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Discuss your custom software, enterprise application,
              AI automation, mobile app, cloud, cybersecurity or
              digital transformation requirements with ADYANTA
              Technologies.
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

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                WhatsApp ADYANTA
                <ExternalLink
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};