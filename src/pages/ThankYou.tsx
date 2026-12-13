
import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  Home,
  MessageSquare,
  Mail,
  Clock,
  ShieldCheck,
  Phone,
  Sparkles,
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import PageMeta from "@/components/common/PageMeta";
import { COMPANY_INFO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const COMPANY_NAME = "ADYANTA Technologies Pvt. Ltd.";

const ThankYou: React.FC = () => {
  const phone = COMPANY_INFO.phone?.replace(/[^\d+]/g, "") || "";
  const whatsappNumber = phone.replace(/\D/g, "");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageMeta
        title="Thank You for Your Enquiry | ADYANTA Technologies"
        description="Your enquiry has been successfully received by ADYANTA Technologies. Our team will review your requirements and contact you shortly."
        canonicalPath="/thank-you"
        ogImage={`${SITE_URL}/assets/images/logo-dark.svg`}
        ogImageAlt={`${COMPANY_NAME} Logo`}
      />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl"
        />

        <div className="relative w-full max-w-3xl">
          {/* Success Header */}
          <section className="mb-10 text-center">
            <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10 shadow-sm">
              <CheckCircle2
                className="h-14 w-14 text-green-600"
                strokeWidth={1.7}
              />
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-700 dark:text-green-400">
              <ShieldCheck className="h-4 w-4" />
              Enquiry Successfully Submitted
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Thank You for
              <span className="mt-1 block text-amber-500">
                Reaching Out!
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Your enquiry has been received successfully. We appreciate
              your interest in ADYANTA Technologies and look forward to
              understanding your requirements.
            </p>

            <p className="mt-3 text-sm font-medium text-foreground">
              You can relax — our team will take it from here.
            </p>
          </section>

          {/* Confirmation Card */}
          <section className="mb-7 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10">
                <Sparkles className="h-5 w-5 text-amber-500" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground">
                  What Happens Next?
                </h2>
                <p className="text-sm text-muted-foreground">
                  Here is what you can expect from us.
                </p>
              </div>
            </div>

            <div className="space-y-7">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/10">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    1. Enquiry Received
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Your contact details and project requirements have
                    been submitted successfully.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                  <MessageSquare className="h-5 w-5 text-amber-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    2. Requirement Review
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Our team will review your requirements and identify
                    the most suitable approach for your project.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                  <Phone className="h-5 w-5 text-amber-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    3. Personal Follow-up
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    We will contact you using the email address or
                    phone number you provided to discuss the next steps.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Our Business Hours
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Monday to Saturday, 09:00 AM – 07:00 PM IST.
                  Enquiries received outside business hours will be
                  reviewed during working hours.
                </p>
              </div>
            </div>
          </section>

          {/* Helpful Contact Card */}
          <section className="mb-8 rounded-2xl border border-border bg-card p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                <Headphones className="h-5 w-5 text-amber-500" />
              </div>

              <div className="min-w-0">
                <h2 className="font-semibold text-foreground">
                  Need Immediate Assistance?
                </h2>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  If your requirement is urgent, feel free to contact
                  our team directly.
                </p>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-500"
                  >
                    <Mail className="h-4 w-4" />
                    Email Us
                  </a>

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-500"
                    >
                      <Phone className="h-4 w-4" />
                      Call Us
                    </a>
                  )}

                  {whatsappNumber && (
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-500"
                    >
                      <MessageSquare className="h-4 w-4" />
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Actions */}
          <section className="text-center">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link to="/">
                  <Home className="h-4 w-4" />
                  Back to Home
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="gap-2"
              >
                <Link to="/services">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Thank you for considering ADYANTA as your technology partner.
            </p>

            <div className="mt-7 border-t border-border pt-6">
              <p className="text-sm font-semibold text-foreground">
                {COMPANY_NAME}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                From Origin to Infinity
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ThankYou;
