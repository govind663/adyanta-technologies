import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Building2,
  Compass,
  Cpu,
  Lock,
  Server,
  Code2,
  Award,
  Zap,
  Globe2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { COMPANY_INFO, VERIFIED_PORTFOLIO } from '@/data/mockData';

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SeoHead
        title="About ADYANTA Technologies | Corporate Profile & Heritage"
        description="Learn about ADYANTA Technologies Pvt. Ltd., our engineering methodology, our commitment to verifiable technical excellence, and our corporate base in Kamothe, Navi Mumbai."
        canonicalPath="/about"
      />

      {/* Breadcrumb Hero */}
      <BreadcrumbHero
        title="About ADYANTA Technologies"
        subtitle="From Origin to Infinity: Engineering sovereign e-governance systems, custom enterprise software platforms, and mission-critical cloud solutions."
        badge="Corporate Profile & Heritage"
        breadcrumbs={[{ label: 'About Us' }]}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Company Philosophy & Mission */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Ethos & Foundation
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Engineering Without Compromise: Rooted in Precision
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  The name <strong className="text-foreground">ADYANTA</strong> fuses the ancient Sanskrit philosophical concepts of <em>Adi</em> (the beginning or origin) and <em>Anta</em> (the culmination, extending to infinity). Our corporate tagline, <strong className="text-amber-500 font-bold">FROM ORIGIN TO INFINITY</strong>, reflects our methodology: grounding every project in deep, rigorous engineering fundamentals while creating software architectures that can scale boundlessly into the future.
                </p>
                <p>
                  In an era dominated by superficial agency templates and unverified claims, ADYANTA distinguishes itself through verifiable software deliverables. We have engineered and deployed live civic and enterprise systems for statutory bodies including Panvel Municipal Corporation (PMC) and Ulhasnagar Municipal Corporation (UMC), alongside heavy manufacturing platforms such as Shiv Shakkti Process Equipment and critical infrastructure leaders like Jett4.
                </p>
                <p>
                  We do not make unverified claims, fabricate artificial employee metrics, or invent client accolades. Our credibility resides in operational platforms that serve municipal officers, citizens, and industrial engineers every single day.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold">
                  <Link to="/portfolio">Explore 12 Verified Deployments</Link>
                </Button>
                <Button asChild variant="outline" className="border-border hover:bg-muted">
                  <Link to="/contact">Visit Our Navi Mumbai Office</Link>
                </Button>
              </div>
            </div>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-foreground">Our Mission</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  To deliver resilient digital platforms, sovereign e-governance systems, and maintainable software architectures that endure for decades.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-foreground">Our Vision</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  To bridge foundational software discipline with forward-looking intelligence, driving sustainable digital independence for our clients.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-foreground">Data Sovereignty</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Full IP ownership, clean documentation, zero proprietary vendor lock-in, and sovereign hosting on client-controlled infrastructure.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-foreground">Verified Presence</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Physical headquarters located in Kamothe, Sector-34, Navi Mumbai, supporting pan-India and international clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Rigor & Security Principles */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Architectural Standards
            </span>
            <h2 className="text-3xl font-display font-bold text-foreground">
              Core Principles of ADYANTA Engineering
            </h2>
            <p className="text-sm text-muted-foreground">
              We reject fragile shortcuts. Every line of backend and frontend code is audited for performance, cryptographic integrity, and maintainability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display text-foreground">Zero-Trust & Compliance</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Adhering to CERT-In guidelines, OWASP Top 10 mitigations, role-based access control (RBAC), and end-to-end encrypted audit logging across civic and financial pipelines.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display text-foreground">High-Availability Scalability</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Horizontal container scaling, automated database connection pooling, edge caching, and failover redundancy engineered to support millions of citizen requests.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display text-foreground">Modern & Clean Codebases</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Strict TypeScript type safety, automated CI/CD unit testing, modular microservices contracts, and clean RESTful/GraphQL API documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Capability Verification (Zero Fake Reviews Principle) */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Verifiable Track Record</span>
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground">
              Trust Rooted in Operational Platforms
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In accordance with our strict corporate governance standards, ADYANTA does not publish synthetic star ratings or unverified testimonials. Our track record is validated through live operational portals across public municipal bodies and premier private enterprises:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_PORTFOLIO.slice(0, 6).map((proj) => (
              <div
                key={proj.id}
                className="p-6 rounded-2xl border border-border bg-card shadow-sm hover:border-amber-500/40 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      {proj.category}
                    </span>
                    <span className="text-emerald-500 font-bold flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Live & Verified
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-foreground">
                    {proj.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {proj.shortSummary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-muted-foreground font-medium">{proj.client}</span>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 dark:text-amber-400 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      Audit Live
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Headquarters Card */}
      <section className="py-14 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-600 dark:text-amber-400">
                Registered Corporate Office
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground">
                ADYANTA Technologies Pvt. Ltd.
              </h3>
              <p className="text-sm text-muted-foreground">
                {COMPANY_INFO.location}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-foreground font-medium pt-1">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-500" />
                  {COMPANY_INFO.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-amber-500" />
                  {COMPANY_INFO.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  {COMPANY_INFO.hours}
                </span>
              </div>
            </div>

            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold shrink-0">
              <Link to="/contact">
                Open Directions & Map
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

