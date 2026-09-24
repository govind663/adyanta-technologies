import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    requirement: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.mobile || !form.requirement) {
      toast.error('Please fill in your name, email, mobile, and message.');
      return;
    }
    setSubmitting(true);
    storageService.createLead({
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      requirement: `[${form.subject || 'General Contact'}] ${form.requirement}`,
      source: 'Contact Form',
      pageUrl: '/contact',
      status: 'New',
      priority: 'Medium',
    });

    setTimeout(() => {
      setSubmitting(false);
      toast.success('Your message has been sent to our executive team in Navi Mumbai.');
      setForm({ name: '', email: '', mobile: '', subject: '', requirement: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Contact Us | Kamothe, Navi Mumbai Headquarters"
        description="Get in touch with ADYANTA Technologies Pvt. Ltd. Located in Kamothe, Sector-34, Navi Mumbai. Phone: +91 90047 63926. Mon-Sat 09:00 AM - 07:00 PM."
        canonicalPath="/contact"
        schemaData={{
          '@type': 'LocalBusiness',
          name: 'ADYANTA Technologies Pvt. Ltd.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Kamothe, Sector-34',
            addressLocality: 'Navi Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'India',
          },
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          openingHours: 'Mo-Sa 09:00-19:00',
        }}
      />

      {/* Hero */}
      <BreadcrumbHero
        title="Contact ADYANTA Technologies"
        subtitle="Reach our corporate engineering and delivery headquarters in Navi Mumbai for municipal consultations, enterprise proposals, or technical partnerships."
        badge="Connect With Senior Engineers"
        breadcrumbs={[{ label: 'Contact Us' }]}
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Main Grid: Details + Form */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Corporate Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold tracking-widest text-accent">
                  Registered Office
                </span>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Headquarters & Innovation Labs
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We welcome formal corporate delegations, government representatives, and prospective partners by appointment.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">Physical Address</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {COMPANY_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">Direct Telephony</h4>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-xs text-accent font-semibold hover:underline mt-0.5 block"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">Official Communications</h4>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-xs text-accent font-semibold hover:underline mt-0.5 block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">Operating Hours</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {COMPANY_INFO.hours} (Indian Standard Time)
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-700" />
                  Instant WhatsApp Consultation
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Need a rapid scoping discussion or technical clarification? Connect directly with our on-duty coordinator.
                </p>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Start WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="bg-card border border-border rounded-xl p-8 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Transmit Formal Inquiry
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    All inquiries are ingested directly into our CRM and reviewed within one business day.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-foreground mb-1">Full Name *</label>
                      <Input
                        placeholder="e.g. Rajesh Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-medium text-foreground mb-1">Corporate Email *</label>
                      <Input
                        type="email"
                        placeholder="name@organization.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-foreground mb-1">Mobile / WhatsApp Number *</label>
                      <Input
                        type="tel"
                        placeholder="+91 90047 00000"
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-medium text-foreground mb-1">Subject / Practice Area</label>
                      <Input
                        placeholder="e.g. Municipal Portal Scoping / ERP Migration"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Message / Project Requirements *</label>
                    <Textarea
                      rows={5}
                      placeholder="Please summarize your entity type, functional requirements, and expected timeline..."
                      value={form.requirement}
                      onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-primary text-primary-foreground font-semibold px-8 h-10"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    {submitting ? 'Transmitting...' : 'Submit Inquiry'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map Embed */}
      <section className="py-12 bg-muted/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Navi Mumbai Geographic Coordinates
              </h3>
              <p className="text-xs text-muted-foreground">
                Kamothe, Sector-34, Navi Mumbai, Maharashtra, India
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Kamothe+Sector-34+Navi+Mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent font-semibold hover:underline inline-flex items-center gap-1"
            >
              Open in Google Maps App
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-border shadow-sm">
            <iframe
              title="ADYANTA Technologies Kamothe Navi Mumbai Location Map"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyB_LJOYJL-84SMuxNB7LtRGhxEQLjswvy0&q=Sector+34+Kamothe+Navi+Mumbai+Maharashtra&language=en&region=cn"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
};
