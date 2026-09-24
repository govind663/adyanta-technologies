import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Cloud,
  ShieldCheck,
  Database,
  Smartphone,
  Globe,
  Terminal,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const TechnologyHubPage: React.FC = () => {
  const hubs = [
    {
      title: 'Artificial Intelligence & Automation',
      path: '/ai',
      icon: Cpu,
      summary: 'Grounded retrieval-augmented LLM assistants, conversational chatbots, and automated document analysis pipelines.',
      stack: ['Python', 'OpenAI & Gemini APIs', 'Vector Embeddings', 'FastAPI', 'Laravel Gateway'],
    },
    {
      title: 'Cloud Infrastructure & DevOps',
      path: '/cloud',
      icon: Cloud,
      summary: 'High-availability Linux cloud clusters, automated CI/CD runners, containerized deployments, and disaster recovery.',
      stack: ['Ubuntu Linux', 'Docker', 'Nginx', 'AWS / DigitalOcean', 'GitHub Actions', 'Redis'],
    },
    {
      title: 'Cybersecurity & Application Hardening',
      path: '/cybersecurity',
      icon: ShieldCheck,
      summary: 'OWASP Top 10 mitigation, static security audits, cryptographic identity verification, and role authorization matrices.',
      stack: ['OWASP ZAP', 'Argon2id', 'Fail2ban', 'TLS 1.3', 'Role-Based Access Control'],
    },
    {
      title: 'ERP, CRM & Business Systems',
      path: '/erp-crm',
      icon: Database,
      summary: 'Unified business operating platforms combining real-time inventory, sales pipeline progression, and workforce attendance.',
      stack: ['Laravel 13', 'MySQL 8', 'React 18', 'PDF Engines', 'Recharts Visualizations'],
    },
    {
      title: 'Mobile App Development',
      path: '/mobile-app-development',
      icon: Smartphone,
      summary: 'Native and cross-platform mobile apps for Android and iOS featuring offline data sync and biometric authentication.',
      stack: ['React Native', 'TypeScript', 'Expo', 'SQLite', 'Firebase Cloud Messaging'],
    },
    {
      title: 'Modern Web Development',
      path: '/web-development',
      icon: Globe,
      summary: 'Sub-second luxury corporate web portals, headless architectures, deep SEO structured data, and responsive UI.',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST / GraphQL APIs'],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Technology Stack & Engineering Competencies"
        description="Explore the technological capabilities of ADYANTA Technologies: AI chatbots, Laravel 13, React, Cloud DevOps, Cybersecurity, Mobile, and ERP systems."
        canonicalPath="/technology"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Engineering Architecture
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Technology Ecosystem & Dedicated Frameworks
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We employ strictly-typed, modern, battle-tested software engineering stacks that guarantee security, high concurrency, and long-term maintainability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hubs.map((hub) => {
              const Icon = hub.icon;
              return (
                <div
                  key={hub.path}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                      <Link to={hub.path}>{hub.title}</Link>
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {hub.summary}
                    </p>

                    <div className="pt-2">
                      <span className="text-[11px] font-semibold text-foreground block mb-2">
                        Primary Components:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {hub.stack.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] px-2 py-0.5 rounded bg-muted text-foreground/80 font-mono"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border/50">
                    <Button asChild variant="outline" className="w-full justify-between">
                      <Link to={hub.path}>
                        Explore Tech Hub
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
