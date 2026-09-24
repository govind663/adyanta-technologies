import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Zap, Search, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const WebTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Corporate Web Development Hub"
        description="High-performance corporate web platforms, React & TypeScript architectures, and deep technical SEO by ADYANTA Technologies."
        canonicalPath="/web-development"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Frontend & Web Architecture
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              High-Performance Corporate Web Development
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We design luxury corporate web presences that load in milliseconds, dominate organic search results, and convert qualified enterprise buyers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Sub-Second Core Web Vitals</h3>
              <p className="text-xs text-muted-foreground">
                Optimized asset bundling, responsive image formats (WebP/AVIF), and zero layout shift for elite Lighthouse scores.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Deep Structured Data (Schema.org)</h3>
              <p className="text-xs text-muted-foreground">
                Automated JSON-LD schemas for Organizations, LocalBusinesses, Services, Articles, and FAQs driving rich search snippets.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Dynamic Admin CMS Controls</h3>
              <p className="text-xs text-muted-foreground">
                Empower marketing teams to update content, case studies, and blog articles instantly through a secure administrative panel.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/get-a-quote">Request Web Platform Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
