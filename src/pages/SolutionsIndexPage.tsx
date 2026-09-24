import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_SOLUTIONS } from '@/data/mockData';

export const SolutionsIndexPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Enterprise Solutions & Architectural Frameworks"
        description="Comprehensive enterprise solutions: E-Governance platforms, workflow automation, and industrial B2B commerce engineered by ADYANTA Technologies."
        canonicalPath="/solutions"
      />

      <BreadcrumbHero
        title="Enterprise Solution Frameworks"
        subtitle="Integrated architectures that eliminate operational bottlenecks, enforce compliance, and digitize mission-critical enterprise and government workflows."
        badge="Enterprise Architectural Blueprints"
        breadcrumbs={[{ label: 'Solutions' }]}
        bgImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded bg-muted text-foreground/80 font-medium">
                      {sol.category}
                    </span>
                    <span className="text-[11px] text-accent font-mono font-medium">
                      Production Ready
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    <Link to={`/solutions/${sol.slug}`}>{sol.title}</Link>
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {sol.overview}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-semibold text-foreground block">
                      Target Audience:
                    </span>
                    <p className="text-xs text-muted-foreground">
                      {sol.targetAudience}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/50">
                  <Button asChild variant="outline" className="w-full justify-between">
                    <Link to={`/solutions/${sol.slug}`}>
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
