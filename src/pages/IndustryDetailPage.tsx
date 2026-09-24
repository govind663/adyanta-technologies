import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_INDUSTRIES, VERIFIED_PORTFOLIO, COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = CORE_INDUSTRIES.find((i) => i.slug === slug);

  const [form, setForm] = useState({ name: '', email: '', mobile: '', requirement: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  // Linked verified portfolio items
  const linkedProjects = VERIFIED_PORTFOLIO.filter((p) =>
    industry.verifiedCaseStudies.includes(p.slug)
  );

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
      industry: industry.name,
      requirement: form.requirement || `Inquiry for ${industry.name} practice.`,
      source: 'Industry Enquiry',
      pageUrl: `/industries/${industry.slug}`,
      status: 'New',
      priority: 'High',
    });
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Inquiry for ${industry.name} submitted. Our domain team will connect.`);
      setForm({ name: '', email: '', mobile: '', requirement: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${industry.name} Practice | Domain Engineering`}
        description={industry.overview}
        canonicalPath={`/industries/${industry.slug}`}
      />

      <BreadcrumbHero
        title={industry.name}
        subtitle={industry.overview}
        badge={industry.category}
        breadcrumbs={[
          { label: 'Industries', path: '/industries' },
          { label: industry.name },
        ]}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-12">
              {/* Challenges vs Opportunities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-destructive/20 bg-destructive/5 space-y-3">
                  <div className="flex items-center gap-2 text-destructive font-bold text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Sector Bottlenecks</span>
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {industry.challenges.map((c, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-destructive font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Digital Transformation Pathways</span>
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {industry.opportunities.map((opp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Workflow Example */}
              <div className="p-6 rounded-xl border border-border bg-card space-y-3">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Typical Operational Workflow
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {industry.workflowExample}
                </p>
              </div>

              {/* Verified Sector Case Studies */}
              {linkedProjects.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Verified Deployments in this Vertical
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {linkedProjects.map((p) => (
                      <div key={p.id} className="p-5 rounded-lg border border-border bg-card space-y-2">
                        <span className="text-[11px] font-semibold text-accent">{p.client}</span>
                        <h4 className="font-display text-base font-bold text-foreground">
                          <Link to={`/portfolio/${p.slug}`} className="hover:underline">
                            {p.name}
                          </Link>
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {p.shortSummary}
                        </p>
                        <div className="pt-2">
                          <Link to={`/portfolio/${p.slug}`} className="text-xs text-accent font-medium hover:underline flex items-center gap-1">
                            View Case Study <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-4">
              <div className="bg-card border border-border rounded-xl p-6 shadow-md space-y-4 sticky top-28">
                <div className="space-y-1 pb-2 border-b border-border/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                    Vertical Engagement
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Consult on {industry.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Discuss compliance, technical architecture, and implementation timelines.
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
                    <label className="block font-medium text-foreground mb-1">Scope or RFP Details</label>
                    <Textarea
                      rows={3}
                      placeholder="Describe your domain requirements..."
                      value={form.requirement}
                      onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground h-10 font-medium">
                    {submitting ? 'Submitting...' : 'Submit Vertical Inquiry'}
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
