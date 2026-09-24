import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, ArrowRight, Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const CareersPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    position: 'Full Stack Laravel / React Engineer',
    linkedin: '',
    experience: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const openings = [
    {
      title: 'Senior Laravel & PHP Systems Architect',
      type: 'Full-time',
      location: 'Kamothe, Navi Mumbai',
      dept: 'E-Governance & Enterprise Backend',
      desc: 'Architect secure statutory workflow systems, database schemas, and REST APIs for municipal corporations.',
    },
    {
      title: 'Frontend React & TypeScript Specialist',
      type: 'Full-time',
      location: 'Kamothe, Navi Mumbai / Hybrid',
      dept: 'Web & Client Applications',
      desc: 'Build high-performance citizen interfaces, administrative dashboards, and responsive accessibility-compliant portals.',
    },
    {
      title: 'DevOps & Linux Infrastructure Engineer',
      type: 'Full-time',
      location: 'Navi Mumbai',
      dept: 'Cloud & Infrastructure',
      desc: 'Maintain high-availability Ubuntu clusters, automated backup scripts, Nginx configurations, and CI/CD pipelines.',
    },
    {
      title: 'AI & Automation Solutions Lead',
      type: 'Full-time',
      location: 'Navi Mumbai',
      dept: 'Intelligent Systems',
      desc: 'Implement grounded retrieval-augmented generation pipelines, CRM connectors, and conversational agents.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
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
      service: `Job Application: ${form.position}`,
      requirement: `[Career Application] Position: ${form.position} | Experience: ${form.experience} | LinkedIn/Portfolio: ${form.linkedin}`,
      source: 'Career Form',
      pageUrl: '/careers',
      status: 'New',
      priority: 'Medium',
    });

    setTimeout(() => {
      setSubmitting(false);
      toast.success('Your job application has been submitted to ADYANTA HR.');
      setForm({ name: '', email: '', mobile: '', position: 'Full Stack Laravel / React Engineer', linkedin: '', experience: '' });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Careers & Engineering Opportunities | Join ADYANTA"
        description="Build sovereign e-governance systems and mission-critical enterprise software. Explore engineering roles at ADYANTA Technologies in Navi Mumbai."
        canonicalPath="/careers"
      />

      <BreadcrumbHero
        title="Build Systems That Millions Depend On"
        subtitle="Join our engineering team in Kamothe, Navi Mumbai. We build verifiable public-facing software without superficial shortcuts."
        badge="Engineering Careers"
        breadcrumbs={[{ label: 'Careers' }]}
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Openings */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Current Engineering Openings
              </h2>

              <div className="space-y-4">
                {openings.map((job) => (
                  <div
                    key={job.title}
                    className="p-6 rounded-xl border border-border bg-card space-y-3 hover:border-accent/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs px-2.5 py-0.5 rounded bg-muted text-foreground/80 font-medium">
                        {job.dept}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-foreground">
                      {job.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {job.desc}
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setForm({ ...form, position: job.title });
                          toast.info(`Selected ${job.title} for application form.`);
                        }}
                        className="text-xs text-accent font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        Apply for this Role <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-5">
              <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-sm space-y-6 sticky top-28">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Direct Candidate Submission
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Submit your profile directly to our engineering leadership.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-foreground mb-1">Target Position</label>
                    <Input
                      value={form.position}
                      onChange={(e) => setForm({ ...form, position: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Full Name *</label>
                    <Input
                      placeholder="Candidate Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Email *</label>
                    <Input
                      type="email"
                      placeholder="name@gmail.com"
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
                    <label className="block font-medium text-foreground mb-1">LinkedIn or GitHub URL</label>
                    <Input
                      placeholder="https://linkedin.com/in/..."
                      value={form.linkedin}
                      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-foreground mb-1">Summary of Experience</label>
                    <Textarea
                      rows={3}
                      placeholder="Briefly describe your core stack, projects built, and years of experience..."
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary text-primary-foreground font-semibold h-10"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    {submitting ? 'Submitting...' : 'Submit Job Application'}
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
