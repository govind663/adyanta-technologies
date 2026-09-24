import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_INDUSTRIES } from '@/data/mockData';

export const IndustriesIndexPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Industry Practices & Domain Expertise"
        description="Explore ADYANTA Technologies' industry-specific software practices: Municipal & Government, Process Equipment Manufacturing, and Real Estate Infrastructure."
        canonicalPath="/industries"
      />

      <BreadcrumbHero
        title="Specialized Industry Practices"
        subtitle="Domain-specific architectures engineered for statutory compliance, high data confidentiality, and industry-tailored operational workflows."
        badge="21+ Industry Practice Verticals"
        breadcrumbs={[{ label: 'Industries' }]}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded bg-muted text-foreground/80 font-medium">
                      {ind.category}
                    </span>
                    <span className="text-[11px] text-accent font-mono font-medium">
                      Verified Case Studies
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    <Link to={`/industries/${ind.slug}`}>{ind.name}</Link>
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {ind.overview}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] font-semibold text-foreground block mb-1">
                      Key Opportunity:
                    </span>
                    <p className="text-xs text-muted-foreground">
                      {ind.opportunities[0]}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/50">
                  <Button asChild variant="outline" className="w-full justify-between">
                    <Link to={`/industries/${ind.slug}`}>
                      <span>Industry Practice Details</span>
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
