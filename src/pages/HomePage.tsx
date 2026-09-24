import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Phone,
  MessageSquare,
  Building2,
  Cpu,
  Layers,
  Sparkles,
  Server,
  Lock,
  Globe,
  Database,
  Smartphone,
  Workflow,
  Search,
  Code2,
  Settings,
  Flame,
  Award,
  Clock,
  Compass,
  FileCheck,
  Check,
  ChevronRight,
  MapPin,
  Mail,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SeoHead } from '@/components/common/SeoHead';
import { HeroSlider } from '@/components/home/HeroSlider';
import {
  COMPANY_INFO,
  VERIFIED_PORTFOLIO,
  CORE_SERVICES,
  CORE_INDUSTRIES,
  CORE_SOLUTIONS,
  INSIGHTS_ARTICLES,
  FAQ_ITEMS,
} from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const HomePage: React.FC = () => {
  const [quickForm, setQuickForm] = useState({
    name: '',
    email: '',
    mobile: '',
    service: 'Custom Software Development',
    requirement: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickForm.name || !quickForm.email || !quickForm.mobile) {
      toast.error('Please enter your full name, email, and mobile number.');
      return;
    }
    setSubmitting(true);
    storageService.createLead({
      name: quickForm.name,
      email: quickForm.email,
      mobile: quickForm.mobile,
      service: quickForm.service,
      requirement: quickForm.requirement || 'Homepage consultation inquiry.',
      source: 'Contact Form',
      pageUrl: '/',
      status: 'New',
      priority: 'High',
    });

    setTimeout(() => {
      setSubmitting(false);
      toast.success('Your consultation request has been routed to our Kamothe, Navi Mumbai engineering team.');
      setQuickForm({
        name: '',
        email: '',
        mobile: '',
        service: 'Custom Software Development',
        requirement: '',
      });
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SeoHead
        title="ADYANTA Technologies | From Origin to Infinity — Enterprise Software, E-Governance & AI"
        description="Official corporate platform of ADYANTA Technologies Pvt. Ltd., Kamothe, Navi Mumbai. Specializing in sovereign civic e-governance systems, custom Laravel/React enterprise platforms, AI automation, and cloud engineering."
        canonicalPath="/"
        schemaData={{
          '@type': 'Organization',
          name: COMPANY_INFO.name,
          url: 'https://adyanta.shivshaktiequipments.com/',
          logo: COMPANY_INFO.logo,
          slogan: COMPANY_INFO.tagline,
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Sector-34, Kamothe',
            addressLocality: 'Navi Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'India',
          },
        }}
      />

      {/* 1. HERO SLIDER */}
      <HeroSlider />

      {/* 2. CAPABILITY METRIC STRIP */}
      <section className="bg-[#0B2A5B] text-white py-6 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-white">12 Verified</div>
                <div className="text-xs text-slate-300">Live Production Portals</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-white">PMC & UMC</div>
                <div className="text-xs text-slate-300">Municipal Deployments</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-white">100% Sovereign</div>
                <div className="text-xs text-slate-300">Data Integrity & Security</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-white">Navi Mumbai</div>
                <div className="text-xs text-slate-300">Kamothe, Sector-34 HQ</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SUMMARY */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>Our Heritage & Purpose</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-foreground leading-tight">
                Architecting Resilient Technology{' '}
                <span className="text-gradient-saffron italic">FROM ORIGIN TO INFINITY</span>
              </h2>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                ADYANTA Technologies Pvt. Ltd. was founded with a singular conviction: critical enterprise and municipal operations demand software that never falters. Headquartered in Kamothe, Navi Mumbai, our engineering division crafts deterministic web applications, high-concurrency Laravel platforms, and AI-driven automation systems.
              </p>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                From automating fire brigade safety approvals for the Panvel Municipal Corporation (PMC) to providing accessible digital welfare for disabled citizens in Ulhasnagar (UMC) and technical catalogs for global engineering exporters, our platforms operate at the intersection of architectural elegance and public accountability.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-border bg-card shadow-sm space-y-1">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    <span>Zero Intellectual Property Compromise</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-6">
                    Clients retain 100% source code ownership, database schemas, and architectural blueprints.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card shadow-sm space-y-1">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    <span>Verified Real-World Deployments</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-6">
                    Every listed project is accessible online on verified civic or commercial production domains.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold">
                  <Link to="/about">
                    Discover Our Leadership & Values
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/technology">Explore Technology Hub</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl p-8 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#071A3D] text-white shadow-xl space-y-6 border border-amber-500/20">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-bold font-mono">
                    Official Corporate Profile
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white">
                    ADYANTA Technologies Pvt. Ltd.
                  </h3>
                  <p className="text-xs text-slate-300">
                    Registration & Corporate Engineering Center
                  </p>
                </div>

                <div className="space-y-3 pt-2 text-xs border-t border-slate-700/80">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Headquarters</span>
                    <span className="font-medium text-white text-right">Kamothe, Sector-34, Navi Mumbai</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Operating Hours</span>
                    <span className="font-medium text-white">Mon–Sat, 09:00 AM–07:00 PM IST</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Engineering Desk</span>
                    <a href="tel:+919004763926" className="font-medium text-amber-400 hover:underline">
                      +91 90047 63926
                    </a>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Official Email</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="font-medium text-amber-400 hover:underline truncate max-w-[200px]">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Direct WhatsApp</span>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                    <strong className="text-amber-400 block mb-1">Corporate Commitment:</strong>
                    We do not use stock mockups or unverified client logos. Every case study and metric published is 100% verified.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE SERVICES GRID (Key 8 Featured with link to all 22) */}
      <section className="py-20 md:py-28 bg-muted/30 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Code2 className="w-3.5 h-3.5" />
                <span>Comprehensive Technical Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                Core Engineering Services
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                From sovereign civic platforms and high-speed Laravel backends to AI conversational agents and mobile applications, our 22 core service disciplines deliver complete operational control.
              </p>
            </div>

            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold shrink-0">
              <Link to="/services">
                Explore All 22 Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.slice(0, 8).map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-2xl border border-border bg-card shadow-sm hover-lift flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-lg group-hover:bg-amber-500 group-hover:text-[#071A3D] transition-colors">
                    <Cpu className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {srv.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      <Link to={`/services/${srv.slug}`}>{srv.title}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {srv.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/60 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="text-foreground hover:text-amber-500 flex items-center gap-1"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      to={`/get-a-quote?service=${encodeURIComponent(srv.title)}`}
                      className="text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      Get Quote
                    </Link>
                  </div>

                  <a
                    href={`https://wa.me/919004763926?text=${encodeURIComponent(`Hello ADYANTA, I would like to inquire about ${srv.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI & DIGITAL TRANSFORMATION HIGHLIGHT */}
      <section className="py-20 md:py-28 bg-[#071A3D] text-white relative overflow-hidden border-b border-amber-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Deterministic Enterprise AI</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                AI That Works With Your Business—Not Against It
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                We reject speculative AI hype. ADYANTA engineers practical, retrieval-grounded intelligence directly linked to your verified data, internal ERPs, and municipal records.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Grounded Retrieval-Augmented Generation (RAG)</h4>
                    <p className="text-xs text-slate-300">
                      Chatbots and virtual assistants strictly bound to company policies, catalog specifications, and verified legal guidelines with zero hallucination.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Automated Document Parsing & OCR</h4>
                    <p className="text-xs text-slate-300">
                      Digitizing civic proofs, technical test certificates, and complex commercial invoices with automated field extraction and ledger verification.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Direct WhatsApp Sales & Support Bridges</h4>
                    <p className="text-xs text-slate-300">
                      When visitor inquiries require human nuance or quotation negotiation, conversations seamlessly transition to assigned account managers on WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold">
                  <Link to="/ai">
                    Explore AI Capabilities
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="border border-white/60 text-white hover:bg-white/10">
                  <Link to="/get-a-quote">Schedule AI Feasibility Audit</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                    ADYANTA Grounded Bot Architecture
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    Active on Public Pages
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-300">
                    <strong className="text-amber-400 block mb-1">Step 1: Visitor Inquiry</strong>
                    "What municipal e-governance systems have you built in Maharashtra?"
                  </div>
                  <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-slate-200">
                    <strong className="text-amber-300 block mb-1">Step 2: Grounded Retrieval</strong>
                    Scans verified database: PMC Fire NOC, UMC Disability Welfare, UMC Marriage, PMC Marriage, UMC Pandal, and pet licensing portals.
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">
                    <strong className="text-emerald-400 block mb-1">Step 3: Verifiable Response + Lead Gate</strong>
                    Presents live links, answers citizen flow, and prompts for contact info or offers direct WhatsApp handoff to +91 90047 63926.
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <p className="text-xs text-slate-400">
                    Click the floating assistant icon at the bottom-right corner of any page to test the system live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SOLUTIONS ARCHITECTURE */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Modular Frameworks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
              Pre-Engineered Enterprise Solutions
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              We leverage battle-tested architectural blueprints that significantly reduce time-to-production while preserving complete customization for your unique organizational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="p-8 rounded-2xl border border-border bg-card shadow-sm hover-lift flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {sol.category}
                    </span>
                    <h3 className="text-xl font-bold font-display text-foreground">
                      <Link to={`/solutions/${sol.slug}`}>{sol.title}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {sol.overview}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <span className="text-[11px] font-semibold text-foreground uppercase tracking-wider">
                      Business Outcomes:
                    </span>
                    <ul className="space-y-1.5">
                      {sol.businessImpact.slice(0, 3).map((impact, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/60">
                  <Button asChild variant="outline" className="w-full justify-between">
                    <Link to={`/solutions/${sol.slug}`}>
                      <span>Explore Solution Specs</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRY VERTICALS */}
      <section className="py-20 md:py-28 bg-muted/20 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Sector Specialization</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                Domain-Tuned Industry Verticals
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Every sector possesses discrete regulatory codes, approval gates, and compliance standards. We engineer purpose-built systems across 21 distinct industries.
              </p>
            </div>

            <Button asChild variant="outline" className="shrink-0">
              <Link to="/industries">
                View All 21 Industry Verticals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_INDUSTRIES.slice(0, 6).map((ind) => (
              <div
                key={ind.id}
                className="p-6 rounded-2xl border border-border bg-card shadow-sm hover-lift flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-muted text-[11px] font-semibold text-foreground/80">
                      {ind.category}
                    </span>
                    <span className="text-xs text-amber-600 dark:text-amber-400 font-bold">
                      {ind.verifiedCaseStudies ? `${ind.verifiedCaseStudies.length} Case Studies` : 'Specialized'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-display text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      <Link to={`/industries/${ind.slug}`}>{ind.name}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {ind.overview}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-border/50">
                    <div className="text-[11px] font-semibold text-foreground">Operational Focus:</div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {ind.challenges[0]}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-border/60">
                  <Button asChild variant="ghost" size="sm" className="w-full justify-between hover:text-amber-600 dark:hover:text-amber-400">
                    <Link to={`/industries/${ind.slug}`}>
                      <span>Explore Sector Blueprints</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERIFIED 12 PORTFOLIO SHOWCASE */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero Fictional Data</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                Verified Production Portfolio (12 Systems)
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                We believe engineering authority is proved solely through live systems. Below are our 12 verified public, municipal, and commercial deployments with direct URLs.
              </p>
            </div>

            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold shrink-0">
              <Link to="/portfolio">
                Explore All 12 Case Studies
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_PORTFOLIO.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border border-border bg-card shadow-sm hover-lift flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-muted text-foreground/80 font-medium text-[11px]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Live Production
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      <Link to={`/portfolio/${item.slug}`}>{item.name}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      <strong className="text-foreground">Client:</strong> {item.client}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {item.shortSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-muted/70 text-[10px] text-muted-foreground font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-border/50 flex items-center justify-between text-xs">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 dark:text-amber-400 hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Visit Live Domain</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground text-[11px]">Municipal Gov Portal</span>
                  )}

                  <Link
                    to={`/portfolio/${item.slug}`}
                    className="font-medium text-foreground hover:text-amber-600 dark:hover:text-amber-400 flex items-center gap-1"
                  >
                    <span>Read Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TECHNOLOGY ECOSYSTEM */}
      <section className="py-20 md:py-28 bg-muted/30 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>Technology Stacks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
              Our Sovereign Engineering Ecosystem
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              We select robust, battle-tested technologies that balance development velocity, cryptographic security, and decades of reliable maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Backend & Data</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Laravel 13, PHP 8.3, PostgreSQL, MySQL/MariaDB, Redis Caching, and Docker containers.
              </p>
              <div className="pt-2">
                <Link to="/technology" className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
                  Backend Architecture Specs →
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Frontend & Web</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                React 18, TypeScript, Tailwind CSS, Vite, WCAG 2.1 AA Accessibility, and responsive viewports.
              </p>
              <div className="pt-2">
                <Link to="/web-development" className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
                  Web Engineering Hub →
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Mobile & Hybrid</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                React Native, Expo, SQLite offline caching, native GPS/Camera bridges, and biometric auth.
              </p>
              <div className="pt-2">
                <Link to="/mobile-app-development" className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
                  Mobile Hub Architecture →
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Security & Cloud</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                CERT-In readiness, OWASP Top 10 remediation, Linux systemd, Nginx, and Sovereign Indian Clouds.
              </p>
              <div className="pt-2">
                <Link to="/cybersecurity" className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
                  Cybersecurity Standards →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. HOW WE WORK (METHODOLOGY) */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Workflow className="w-3.5 h-3.5" />
              <span>5-Stage Delivery Cycle</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
              How ADYANTA Delivers High-Stakes Software
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Transparent milestones, continuous stakeholder reviews, and rigorous automated testing ensure zero surprises on deployment day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3 relative">
              <span className="text-2xl font-bold font-mono text-amber-500">01</span>
              <h3 className="font-bold text-foreground text-base">Discovery & Blueprinting</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Mapping exact operational workflows, regulatory constraints, and database relationships on paper before writing a line of code.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3 relative">
              <span className="text-2xl font-bold font-mono text-amber-500">02</span>
              <h3 className="font-bold text-foreground text-base">Architecture & Security</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Designing normalized schemas, REST contracts, role matrices, and CERT-In-aligned cryptographic boundaries.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3 relative">
              <span className="text-2xl font-bold font-mono text-amber-500">03</span>
              <h3 className="font-bold text-foreground text-base">Agile Engineering</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Two-week development sprints with automated test suites, staging demonstrations, and immediate client feedback loops.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3 relative">
              <span className="text-2xl font-bold font-mono text-amber-500">04</span>
              <h3 className="font-bold text-foreground text-base">Quality Verification</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Automated regression testing, peak load simulation, vulnerability penetration audits, and cross-browser certification.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3 relative">
              <span className="text-2xl font-bold font-mono text-amber-500">05</span>
              <h3 className="font-bold text-foreground text-base">Deployment & Scale</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Zero-downtime cutover, complete IP handoff, comprehensive staff training, and 24/7 SLA monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. WHY ADYANTA */}
      <section className="py-20 md:py-28 bg-[#071A3D] text-white border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Our Uncompromising Standards</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                Why Enterprise & Municipal Leaders Trust Us
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                In an industry crowded with superficial templates and unfulfilled promises, ADYANTA delivers engineering stability, verifiable civic track records, and complete commercial transparency.
              </p>

              <div className="pt-2">
                <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold">
                  <Link to="/get-a-quote">
                    Start a Technical Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-amber-400 font-bold text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>100% IP & Code Ownership</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You never get locked into proprietary clouds. You own every line of code, migration file, and database schema upon project completion.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-amber-400 font-bold text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Public Sector Rigor</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our systems handle sensitive civic applications for municipal corporations like Panvel and Ulhasnagar, adhering strictly to Right to Public Services acts.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-amber-400 font-bold text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Dedicated Navi Mumbai Engineers</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Work directly with full-time senior engineers at our Kamothe, Navi Mumbai headquarters. No anonymous sub-contractors or outsourced code.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-amber-400 font-bold text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Sovereign Cloud Compliance</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Engineered to deploy inside Indian sovereign data centers (SDCs) and private VPCs meeting all national cybersecurity guidelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. PAN-INDIA & GLOBAL DELIVERY REACH */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>Geographic Footprint</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                Pan-India & International Delivery Reach
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                From municipal urban local bodies in Maharashtra to commercial enterprises across all 28 Indian States and international clients across the GCC, North America, and Europe.
              </p>
            </div>

            <Button asChild variant="outline" className="shrink-0">
              <Link to="/locations">
                Browse Locations Directory
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                Primary Regional Hub
              </span>
              <h3 className="font-display font-bold text-xl text-foreground">
                Navi Mumbai & Maharashtra
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Kamothe, Panvel, Ulhasnagar, Thane, Mumbai Metropolitan Region (MMR), Pune, and statewide civic authorities.
              </p>
              <div className="pt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Physical HQ & Active Government Deployments</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                National Delivery
              </span>
              <h3 className="font-display font-bold text-xl text-foreground">
                All 28 States & 8 Union Territories
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Serving industrial manufacturing belts, smart cities, and growing SMEs in Gujarat, Delhi NCR, Karnataka, Tamil Nadu, and across India.
              </p>
              <div className="pt-2 text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Remote & On-Site Hybrid Delivery Model</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                International Clients
              </span>
              <h3 className="font-display font-bold text-xl text-foreground">
                GCC, North America & Europe
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Export manufacturing catalogs, engineering B2B portals, and bespoke SaaS platforms for global partners adhering to international standards.
              </p>
              <div className="pt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>ASME, PED, CE & US FDA 21 CFR Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. AI CHATBOT INTERACTIVE TEASER */}
      <section id="ai-chatbot-teaser" className="py-16 bg-muted/40 border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="p-8 sm:p-10 rounded-2xl bg-card border border-amber-500/30 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>24/7 Grounded Consultation</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground">
                  Test the ADYANTA AI Assistant Live
                </h3>
              </div>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold text-xs hover:bg-emerald-600 transition-colors shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Our on-site assistant uses zero-hallucination retrieval to answer your exact questions regarding our 12 verified municipal deployments, 22 core services, Kamothe office location, and engagement models.
            </p>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Popular Verification Prompts:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-ai-chatbot', { detail: { prompt: 'Show me all verified municipal portals built by ADYANTA.' } }));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-muted hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 border border-border text-xs text-foreground/80 transition-colors cursor-pointer"
                >
                  "Show me all verified municipal portals built by ADYANTA"
                </button>
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-ai-chatbot', { detail: { prompt: 'Where is your physical office located in Navi Mumbai?' } }));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-muted hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 border border-border text-xs text-foreground/80 transition-colors cursor-pointer"
                >
                  "Where is your physical office located in Navi Mumbai?"
                </button>
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-ai-chatbot', { detail: { prompt: 'How do you engineer custom Laravel platforms?' } }));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-muted hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 border border-border text-xs text-foreground/80 transition-colors cursor-pointer"
                >
                  "How do you engineer custom Laravel platforms?"
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. LATEST INSIGHTS & WHITEPAPERS */}
      <section className="py-20 md:py-28 bg-background border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Engineering Perspectives</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                Technical Insights & Field Notes
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Architectural patterns, security frameworks, and lessons learned while deploying high-concurrency civic systems across India.
              </p>
            </div>

            <Button asChild variant="outline" className="shrink-0">
              <Link to="/insights">
                View All Articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_ARTICLES.slice(0, 3).map((article) => (
              <div
                key={article.id}
                className="p-6 rounded-2xl border border-border bg-card shadow-sm hover-lift flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded bg-muted text-[11px] font-semibold text-foreground/80">
                      {article.category}
                    </span>
                    <span className="text-muted-foreground font-mono text-[11px]">
                      {article.readTime}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-display text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-border/50 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{article.publishedDate}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ ACCORDION */}
      <section className="py-20 md:py-28 bg-muted/20 border-b border-border/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Clarity & Governance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Transparent answers regarding our verified deployments, contracts, code ownership, and technical standards.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <AccordionItem
                key={faq.id}
                value={`faq-${idx}`}
                className="border border-border rounded-xl bg-card px-5 py-1 shadow-sm"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-base text-foreground hover:text-amber-600 dark:hover:text-amber-400 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center pt-4">
            <p className="text-xs text-muted-foreground">
              Have a specific technical or municipal procurement question?{' '}
              <Link to="/contact" className="text-amber-600 dark:text-amber-400 font-semibold underline">
                Speak directly with an ADYANTA systems architect.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 16. FINAL HIGH-IMPACT LEAD CTA BANNER */}
      <section className="py-20 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#040F24] text-white border-b border-amber-500/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for Sovereign Engineering?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white leading-tight max-w-3xl mx-auto">
            Build Smarter. Transform Faster. Scale Further.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Whether you require an e-governance citizen platform, a modern ERP migration, an industrial B2B portal, or grounded AI automation, ADYANTA delivers with zero compromises.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold px-8 h-12 shadow-lg shadow-amber-500/30">
              <Link to="/get-a-quote">
                Request Detailed Project Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-500/20"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us: +91 90047 63926</span>
            </a>

            <a
              href="tel:+919004763926"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-lg border border-slate-600 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Direct Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* 17. INTERACTIVE KAMOTHE GOOGLE MAP & CONTACT BLOCK */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Corporate Headquarters</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
              Visit Us in Kamothe, Navi Mumbai
            </h2>
            <p className="text-sm text-muted-foreground">
              Located in Sector-34, Kamothe, Navi Mumbai, Maharashtra. Open Monday through Saturday for in-person project scoping.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Embedded Google Map */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-border shadow-md bg-card">
              <div className="p-4 bg-muted/60 border-b border-border flex items-center justify-between text-xs font-medium">
                <span className="flex items-center gap-1.5 text-foreground">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span>Kamothe, Sector-34, Navi Mumbai, Maharashtra, India</span>
                </span>
                <a
                  href="https://maps.google.com/?q=Sector+34+Kamothe+Navi+Mumbai+Maharashtra+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="w-full h-[380px] bg-muted relative">
                <iframe
                  title="ADYANTA Technologies Kamothe Navi Mumbai Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0 }}
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyB_LJOYJL-84SMuxNB7LtRGhxEQLjswvy0&q=Sector+34+Kamothe+Navi+Mumbai+Maharashtra+India&language=en&region=cn"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Quick Consultation Form */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-md space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-foreground">
                  Schedule an Engineering Consultation
                </h3>
                <p className="text-xs text-muted-foreground">
                  Connect with our Navi Mumbai development team within 2 business hours.
                </p>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Full Name *</label>
                  <Input
                    placeholder="e.g. Rajesh Sharma"
                    value={quickForm.name}
                    onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                    className="h-10 text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Email Address *</label>
                    <Input
                      type="email"
                      placeholder="name@company.com"
                      value={quickForm.email}
                      onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                      className="h-10 text-sm"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Mobile / Phone *</label>
                    <Input
                      placeholder="+91 98765 43210"
                      value={quickForm.mobile}
                      onChange={(e) => setQuickForm({ ...quickForm, mobile: e.target.value })}
                      className="h-10 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Service Required</label>
                  <select
                    value={quickForm.service}
                    onChange={(e) => setQuickForm({ ...quickForm, service: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {CORE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Project Scope / Requirements</label>
                  <Textarea
                    rows={3}
                    placeholder="Briefly describe your requirements or timeline..."
                    value={quickForm.requirement}
                    onChange={(e) => setQuickForm({ ...quickForm, requirement: e.target.value })}
                    className="text-sm resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold h-11"
                >
                  {submitting ? 'Transmitting Ingestion...' : 'Submit Consultation Request'}
                </Button>
              </form>

              <div className="pt-2 text-center">
                <span className="text-[11px] text-muted-foreground block">
                  All requests automatically populate our secure lead pipeline and dispatch an instant alert to our team.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
