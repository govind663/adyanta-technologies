import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Building2,
  Layers,
  Cpu,
  Workflow,
  HelpCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { VERIFIED_PORTFOLIO, COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = VERIFIED_PORTFOLIO.find((p) => p.slug === slug);

  const [form, setForm] = useState({ name: '', email: '', mobile: '', requirement: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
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
      service: `Case Study Consultation (${project.name})`,
      requirement: form.requirement || `Inquiring about similar solution to ${project.name}.`,
      source: 'Portfolio Enquiry',
      pageUrl: `/portfolio/${project.slug}`,
      status: 'New',
      priority: 'High',
    });
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Inquiry regarding ${project.name} received. Our technical team will reach out.`);
      setForm({ name: '', email: '', mobile: '', requirement: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${project.name} | Verified Case Study`}
        description={project.shortSummary}
        canonicalPath={`/portfolio/${project.slug}`}
      />

      {/* Case Study Header */}
      <BreadcrumbHero
        title={project.name}
        subtitle={`Client Entity: ${project.client}. ${project.shortSummary}`}
        badge={`${project.category} • Verified Deployment`}
        breadcrumbs={[
          { label: 'Portfolio', path: '/portfolio' },
          { label: project.name },
        ]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Detailed Case Study Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-12">
              {/* Problem & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-border bg-card space-y-2">
                  <h3 className="font-display text-base font-bold text-foreground">
                    Operational Challenge
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {project.businessProblem}
                  </p>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card space-y-2">
                  <h3 className="font-display text-base font-bold text-foreground">
                    Project Objective
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {project.projectObjective}
                  </p>
                </div>
              </div>

              {/* Solution Delivered */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Solution Architecture & Delivery
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.solutionDelivered}
                </p>
              </div>

              {/* Delivered Modules */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Delivered Functional Modules
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.modules.map((mod, i) => (
                    <div key={i} className="p-3.5 rounded-lg border border-border bg-muted/30 flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-xs text-foreground font-medium">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Workflow Description */}
              <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                  <Workflow className="w-4 h-4 text-accent" />
                  <span>Execution & Processing Workflow</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {project.workflow}
                </p>
              </div>

              {/* Technologies & Integrations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                  <h4 className="text-sm font-bold text-foreground">Technologies Employed</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded bg-muted text-foreground/80 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                  <h4 className="text-sm font-bold text-foreground">System Integrations</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.integrations.map((item) => (
                      <span key={item} className="text-xs px-2.5 py-1 rounded bg-muted text-foreground/80">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Contextual Form */}
            <div className="lg:col-span-4">
              <div className="bg-card border border-border rounded-xl p-6 shadow-md space-y-4 sticky top-28">
                <div className="space-y-1 pb-2 border-b border-border/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                    Inquire About Similar Work
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Discuss Architecture
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Interested in deploying a similar portal for your municipality or enterprise?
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
                    <label className="block font-medium text-foreground mb-1">Project Requirements</label>
                    <Textarea
                      rows={3}
                      placeholder={`Tell us about your requirements similar to ${project.name}...`}
                      value={form.requirement}
                      onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground h-10 font-medium">
                    {submitting ? 'Submitting...' : 'Request Project Scoping'}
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
