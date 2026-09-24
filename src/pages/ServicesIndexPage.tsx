import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, ArrowRight, Search, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { CORE_SERVICES } from '@/data/mockData';

export const ServicesIndexPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(CORE_SERVICES.map((s) => s.category)))];

  const filteredServices = CORE_SERVICES.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
      s.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Enterprise Services & Software Engineering Solutions"
        description="Browse the complete catalog of engineering and digital transformation services offered by ADYANTA Technologies: Custom software, Laravel, React, AI, Cloud, and Cybersecurity."
        canonicalPath="/services"
      />

      <BreadcrumbHero
        title="End-to-End Enterprise Services"
        subtitle="Precision software development, e-governance systems, and architectural consulting built for reliability, data sovereignty, and measurable business impact."
        badge="22 Core Engineering Disciplines"
        breadcrumbs={[{ label: 'Services' }]}
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Filter and Search Bar */}
      <section className="py-8 bg-card border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full capitalize font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat === 'all' ? 'All Services' : cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search services or tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 text-xs"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-card border border-border/80 hover:border-accent/40 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded bg-muted text-foreground/80 font-medium">
                      {service.category}
                    </span>
                    <span className="text-[11px] text-accent font-mono font-medium">
                      Enterprise Tier
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    <Link to={`/services/${service.slug}`}>
                      {service.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {service.overview}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-foreground/90 block">
                      Core Technologies:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] px-2 py-0.5 rounded bg-muted/60 text-muted-foreground font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-border/50 flex items-center justify-between">
                  <Button asChild variant="outline" size="sm" className="w-full justify-between">
                    <Link to={`/services/${service.slug}`}>
                      <span>Full Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
