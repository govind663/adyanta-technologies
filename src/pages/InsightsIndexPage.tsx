import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { BLOG_ARTICLES } from '@/data/mockData';

export const InsightsIndexPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Insights, Engineering Whitepapers & Tech Articles"
        description="Technical perspectives, architectural deep-dives, and e-governance engineering insights from ADYANTA Technologies."
        canonicalPath="/insights"
      />

      <BreadcrumbHero
        title="Insights & Engineering Whitepapers"
        subtitle="In-depth analyses of high-concurrency civic portal design, cloud security, and deterministic business software architecture."
        badge="Technical Perspectives & Case Studies"
        breadcrumbs={[{ label: 'Insights' }]}
        bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="px-2.5 py-0.5 rounded bg-muted text-foreground/80 font-medium">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {article.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{article.publishedDate}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="font-semibold text-foreground hover:text-accent inline-flex items-center gap-1"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
