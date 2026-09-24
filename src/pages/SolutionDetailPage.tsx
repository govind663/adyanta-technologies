import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Server,
  Lock,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_SOLUTIONS, COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = CORE_SOLUTIONS.find((s) => s.slug === slug);

  const [form, setForm] = useState({ name: '', email: '', mobile: '', requirement: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!solution) {
    return <Navigate to="/solutions" replace />;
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
      service: solution.title,
      requirement: form.requirement || `Solution consultation for ${solution.title}.`,
      source: 'Service Enquiry',
      pageUrl: `/solutions/${solution.slug}`,
      status: 'New',
      priority: 'High',
    });
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Consultation request for ${solution.title} submitted.`);
      setForm({ name: '', email: '', mobile: '', requirement: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${solution.title} | Enterprise Architecture Solution`}
        description={solution.overview}
        canonicalPath={`/solutions/${solution.slug}`}
      />

      <BreadcrumbHero
        title={solution.title}
        subtitle={solution.overview}
        badge={solution.category}
        breadcrumbs={[
          { label: 'Solutions', path: '/solutions' },
          { label: solution.title },
        ]}
        bgImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {/* Business Impact */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Measurable Business Impact
                </h2>
                <div className="space-y-3">
                  {solution.businessImpact.map((impact, i) => (
                    <div key={i} className="p-4 rounded-lg border border-border bg-card flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-xs text-foreground font-medium leading-relaxed">{impact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Functional Modules */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Delivered Functional Modules
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {solution.modules.map((mod, i) => (
                    <div key={i} className="p-3.5 rounded-lg border border-border bg-muted/30 flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-xs text-foreground font-medium">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deployment & Security */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                  <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                    <Server className="w-4 h-4 text-accent" />
                    <span>Deployment Models</span>
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {solution.deploymentModels.map((dep, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>{dep}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                  <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                    <Lock className="w-4 h-4 text-accent" />
                    <span>Security Standards</span>
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {solution.securityStandards.map((sec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>{sec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar Inquiry Form */}
            <div className="lg:col-span-4">
              <div className="bg-card border border-border rounded-xl p-6 shadow-md space-y-4 sticky top-28">
                <div className="space-y-1 pb-2 border-b border-border/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                    Solution Demonstration
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Request Solution Brief
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Review live demonstrations of {solution.title} with our systems team.
                  </p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-foreground mb-1">Your Name *</label>
                    <Input
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-foreground mb-1">Email *</label>
                    <Input
                      type="email"
                      placeholder="name@organization.com"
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
                    <label className="block font-medium text-foreground mb-1">Requirements</label>
                    <Textarea
                      rows={3}
                      placeholder="Specify your entity type, jurisdiction, or enterprise scope..."
                      value={form.requirement}
                      onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground h-10 font-medium">
                    {submitting ? 'Submitting...' : 'Request Technical Demo'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
