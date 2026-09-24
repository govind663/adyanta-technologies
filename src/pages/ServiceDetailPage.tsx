import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Phone,
  MessageSquare,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_SERVICES, VERIFIED_PORTFOLIO, COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = CORE_SERVICES.find((s) => s.slug === slug);

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    requirement: '',
  });
  const [submitting, setSubmitting] = useState(false);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.mobile) {
      toast.error('Please enter your name, email, and mobile number.');
      return;
    }
    setSubmitting(true);
    storageService.createLead({
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      service: service.title,
      requirement: form.requirement || `Inquiry specifically regarding ${service.title}.`,
      source: 'Service Enquiry',
      pageUrl: `/services/${service.slug}`,
      status: 'New',
      priority: 'High',
    });
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Inquiry for ${service.title} submitted. Senior consultants will respond.`);
      setForm({ name: '', email: '', mobile: '', requirement: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${service.title} Services | Enterprise Consulting`}
        description={service.shortDesc}
        canonicalPath={`/services/${service.slug}`}
        type="service"
        schemaData={{
          '@type': 'Service',
          name: service.title,
          description: service.overview,
          provider: {
            '@type': 'Organization',
            name: 'ADYANTA Technologies Pvt. Ltd.',
          },
        }}
      />

      {/* Service Hero */}
      <BreadcrumbHero
        title={service.title}
        subtitle={service.overview}
        badge={service.category}
        breadcrumbs={[
          { label: 'Services', path: '/services' },
          { label: service.title },
        ]}
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Content Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-12">
              {/* Business Problems & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-destructive/20 bg-destructive/5 space-y-3">
                  <div className="flex items-center gap-2 text-destructive font-bold text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>Common Business Challenges</span>
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {service.businessProblems.map((prob, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-destructive font-bold">•</span>
                        <span>{prob}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>The ADYANTA Solution</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {service.solution}
                  </p>
                </div>
              </div>

              {/* Core Features & Benefits */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Architectural Capabilities & Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, i) => (
                    <div key={i} className="p-3.5 rounded-lg border border-border bg-card flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-foreground">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Delivery Process */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Our Engineering & Delivery Process
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.process.map((p) => (
                    <div key={p.step} className="p-5 rounded-lg border border-border bg-card space-y-2">
                      <span className="font-mono text-xs font-bold text-accent">
                        PHASE {p.step}
                      </span>
                      <h4 className="font-display text-sm font-bold text-foreground">
                        {p.title}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Concrete Deliverables
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((del, i) => (
                    <div key={i} className="p-3.5 rounded-lg border border-border bg-muted/30 flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-xs text-foreground font-medium">{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, i) => (
                    <div key={i} className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                      <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                        {faq.question}
                      </h4>
                      <p className="text-xs text-muted-foreground pl-6 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Contextual Quote & Contact */}
            <div className="lg:col-span-4 space-y-6">
              {/* Contextual Form */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-md space-y-4 sticky top-28">
                <div className="space-y-1 pb-2 border-b border-border/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                    Dedicated Inquiry
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Consult on {service.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Connect directly with the specialized engineering lead for this domain.
                  </p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-foreground mb-1">Full Name *</label>
                    <Input
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Corporate Email *</label>
                    <Input
                      type="email"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Mobile Number *</label>
                    <Input
                      type="tel"
                      placeholder="+91 90000 00000"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Project Details</label>
                    <Textarea
                      rows={3}
                      placeholder={`Tell us about your requirements for ${service.title}...`}
                      value={form.requirement}
                      onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    />
                  </div>

                  <Button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground h-10 font-medium">
                    {submitting ? 'Submitting...' : 'Send Inquiry to Engineers'}
                  </Button>

                  <div className="pt-2 text-center">
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-800 font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Chat on WhatsApp Now
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
