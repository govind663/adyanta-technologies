import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Search,
  CheckCircle2,
  Building2,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { VERIFIED_PORTFOLIO } from '@/data/mockData';

export const PortfolioIndexPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'all',
    'Government & Municipal',
    'Industrial & Engineering',
    'Real Estate & Infrastructure',
    'Corporate',
  ];

  const filteredPortfolio = VERIFIED_PORTFOLIO.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.client.toLowerCase().includes(search.toLowerCase()) ||
      item.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
      item.shortSummary.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Verified Portfolio & Case Studies | 12 Live Deployments"
        description="Review all 12 verified public sector e-governance portals, municipal licensing platforms, and industrial systems engineered by ADYANTA Technologies."
        canonicalPath="/portfolio"
      />

      <BreadcrumbHero
        title="Real Work. Verifiable Systems. Zero Fabrication."
        subtitle="In accordance with our strict governance principles, we do not invent client logos, awards, or fake metrics. Every case study represents a live, verified system engineered or maintained by ADYANTA Technologies."
        badge="12 Verified Production Deployments"
        breadcrumbs={[{ label: 'Portfolio' }]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Search & Category Tabs */}
      <section className="py-8 bg-card border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat === 'all' ? 'All 12 Verified Systems' : cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search projects, clients, tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 text-xs"
            />
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-border/80 hover:border-accent/40 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded bg-muted text-foreground/80 font-medium">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    <Link to={`/portfolio/${item.slug}`}>
                      {item.name}
                    </Link>
                  </h3>

                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Client:</span> {item.client}
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {item.shortSummary}
                  </p>

                  <div className="pt-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block mb-1.5">
                      Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.technologies.slice(0, 4).map((tech) => (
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
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-accent hover:underline font-semibold"
                    >
                      <span>Live Production</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-muted-foreground">Internal Civic System</span>
                  )}

                  <Link
                    to={`/portfolio/${item.slug}`}
                    className="inline-flex items-center text-xs font-semibold text-foreground hover:text-accent"
                  >
                    View Case Study <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredPortfolio.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No verified projects match your filter. Reset your filters to see all 12 case studies.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
