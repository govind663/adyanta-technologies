import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Send,
  Layers,
  Clock,
  DollarSign,
  UserCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const GetQuotePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [quoteData, setQuoteData] = useState({
    category: 'E-Governance & Citizen Portal',
    timeline: '1 to 3 Months',
    budget: '₹5L - ₹15L (Enterprise Standard)',
    name: '',
    email: '',
    mobile: '',
    company: '',
    location: '',
    scopeDetails: '',
  });

  const categories = [
    { title: 'E-Governance & Citizen Portal', desc: 'Municipal permits, certificates, licenses, and public welfare.' },
    { title: 'Custom Web Platform & Laravel', desc: 'High-performance web platforms, dashboards, and APIs.' },
    { title: 'Mobile App (iOS & Android)', desc: 'Cross-platform apps with offline caching and push notifications.' },
    { title: 'Enterprise ERP, CRM & Workflow', desc: 'End-to-end operational software, inventory, and sales pipelines.' },
    { title: 'AI Assistant & Automation', desc: 'Grounded retrieval chatbots, automated indexing, and CRM syncing.' },
    { title: 'Cybersecurity & Hardening', desc: 'Security audits, code reviews, and penetration vulnerability testing.' },
  ];

  const timelines = [
    'Urgent (< 1 Month)',
    '1 to 3 Months',
    '3 to 6 Months',
    'Long-Term Strategic Engagement',
  ];

  const budgetRanges = [
    '₹2L - ₹5L (Focused Project / MVP)',
    '₹5L - ₹15L (Enterprise Standard)',
    '₹15L - ₹30L (Municipal / Multi-Module System)',
    '₹30L+ (Large-Scale Enterprise Transformation)',
  ];

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteData.name || !quoteData.email || !quoteData.mobile) {
      toast.error('Please enter your name, email, and mobile number.');
      return;
    }
    setSubmitting(true);

    storageService.createLead({
      name: quoteData.name,
      email: quoteData.email,
      mobile: quoteData.mobile,
      company: quoteData.company,
      service: quoteData.category,
      budget: quoteData.budget,
      timeline: quoteData.timeline,
      requirement: `[Quote Request] Category: ${quoteData.category} | Timeline: ${quoteData.timeline} | Budget: ${quoteData.budget} | Location: ${quoteData.location} | Details: ${quoteData.scopeDetails}`,
      source: 'Quote Form',
      pageUrl: '/get-a-quote',
      status: 'New',
      priority: 'High',
    });

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success('Your quote scoping request has been recorded.');
    }, 450);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Get a Quote | Multi-Step Project Scoping Wizard"
        description="Receive an engineering proposal and transparent scoping for your software, e-governance, or cloud project from ADYANTA Technologies."
        canonicalPath="/get-a-quote"
      />

      <BreadcrumbHero
        title="Request an Enterprise Project Proposal"
        subtitle="Complete our structured 4-step wizard to outline your architectural requirements, timelines, and commercial parameters. Direct sync to CRM."
        badge="Multi-Step Scoping Wizard"
        breadcrumbs={[{ label: 'Get a Quote' }]}
        bgImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <div className="p-8 sm:p-12 rounded-2xl border border-border bg-card shadow-sm text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  Scoping Transmission Confirmed
                </h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Thank you, <strong className="text-foreground">{quoteData.name}</strong>. Your project parameter dossier has been assigned to a solutions architect.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/40 text-xs text-muted-foreground max-w-md mx-auto space-y-1 text-left">
                <div><strong>Category:</strong> {quoteData.category}</div>
                <div><strong>Timeline:</strong> {quoteData.timeline}</div>
                <div><strong>Estimated Range:</strong> {quoteData.budget}</div>
              </div>
              <Button onClick={() => { setSubmitted(false); setStep(1); }} variant="outline">
                Submit Another Project Scope
              </Button>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
              {/* Step indicator */}
              <div className="grid grid-cols-4 gap-2 border-b border-border/60 pb-6">
                {[
                  { n: 1, label: 'Service Category' },
                  { n: 2, label: 'Timeline' },
                  { n: 3, label: 'Budget' },
                  { n: 4, label: 'Contact' },
                ].map((s) => (
                  <div key={s.n} className="flex flex-col items-center text-center space-y-1">
                    <div
                      className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                        step === s.n
                          ? 'bg-primary text-primary-foreground'
                          : step > s.n
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {s.n}
                    </div>
                    <span className="text-[11px] font-medium hidden sm:inline text-muted-foreground">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step 1: Category */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Step 1: Select Primary Service or Domain
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Choose the closest architectural domain for your initiative.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {categories.map((c) => (
                      <div
                        key={c.title}
                        onClick={() => setQuoteData({ ...quoteData, category: c.title })}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          quoteData.category === c.title
                            ? 'border-accent bg-accent/5 ring-1 ring-accent'
                            : 'border-border bg-card hover:border-border/80'
                        }`}
                      >
                        <h4 className="text-sm font-bold text-foreground">{c.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{c.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button onClick={handleNext} className="bg-primary text-primary-foreground">
                      Next: Delivery Timeline <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Timeline */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Step 2: Projected Deployment Timeline
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      When does this system need to be live in production?
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {timelines.map((t) => (
                      <div
                        key={t}
                        onClick={() => setQuoteData({ ...quoteData, timeline: t })}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          quoteData.timeline === t
                            ? 'border-accent bg-accent/5 ring-1 ring-accent'
                            : 'border-border bg-card hover:border-border/80'
                        }`}
                      >
                        <h4 className="text-sm font-bold text-foreground">{t}</h4>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button onClick={handleBack} variant="outline">
                      <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                    </Button>
                    <Button onClick={handleNext} className="bg-primary text-primary-foreground">
                      Next: Budget Range <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Budget */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Step 3: Estimated Investment Range
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Helps us recommend appropriate architectures and engineering team configurations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {budgetRanges.map((b) => (
                      <div
                        key={b}
                        onClick={() => setQuoteData({ ...quoteData, budget: b })}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          quoteData.budget === b
                            ? 'border-accent bg-accent/5 ring-1 ring-accent'
                            : 'border-border bg-card hover:border-border/80'
                        }`}
                      >
                        <h4 className="text-sm font-bold text-foreground">{b}</h4>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button onClick={handleBack} variant="outline">
                      <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                    </Button>
                    <Button onClick={handleNext} className="bg-primary text-primary-foreground">
                      Next: Contact Information <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Contact & Submit */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-6 text-xs">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Step 4: Contact & Project Specifics
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Where should our solutions team send the formal scoping breakdown?
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-foreground mb-1">Your Full Name *</label>
                      <Input
                        placeholder="e.g. Vikram Joshi"
                        value={quoteData.name}
                        onChange={(e) => setQuoteData({ ...quoteData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-foreground mb-1">Corporate Email *</label>
                      <Input
                        type="email"
                        placeholder="name@organization.com"
                        value={quoteData.email}
                        onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-foreground mb-1">Mobile / WhatsApp *</label>
                      <Input
                        type="tel"
                        placeholder="+91 90000 00000"
                        value={quoteData.mobile}
                        onChange={(e) => setQuoteData({ ...quoteData, mobile: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-foreground mb-1">Organization / Department</label>
                      <Input
                        placeholder="e.g. Municipal Council / Private Ltd."
                        value={quoteData.company}
                        onChange={(e) => setQuoteData({ ...quoteData, company: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">City / Region</label>
                    <Input
                      placeholder="e.g. Navi Mumbai / Pune / International"
                      value={quoteData.location}
                      onChange={(e) => setQuoteData({ ...quoteData, location: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Scope Specifications or RFP Notes</label>
                    <Textarea
                      rows={4}
                      placeholder="Include any key integrations, user counts, or statutory mandates..."
                      value={quoteData.scopeDetails}
                      onChange={(e) => setQuoteData({ ...quoteData, scopeDetails: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button type="button" onClick={handleBack} variant="outline">
                      <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="bg-primary text-primary-foreground font-semibold px-8"
                    >
                      {submitting ? 'Transmitting Scope...' : 'Transmit Scoping Dossier'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
