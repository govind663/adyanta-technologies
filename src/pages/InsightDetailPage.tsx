import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, Share2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { BLOG_ARTICLES } from '@/data/mockData';

export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${article.title} | ADYANTA Insights`}
        description={article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
        type="article"
        schemaData={{
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: {
            '@type': 'Person',
            name: article.author,
          },
          datePublished: article.publishedDate,
        }}
      />

      {/* Hero */}
      <BreadcrumbHero
        title={article.title}
        subtitle={`Published on ${article.publishedDate} by ${article.author} • ${article.readTime} read`}
        badge={article.category}
        breadcrumbs={[
          { label: 'Insights', path: '/insights' },
          { label: article.title },
        ]}
        bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="p-4 rounded-xl border border-accent/20 bg-accent/5 text-xs text-muted-foreground italic">
            "{article.excerpt}"
          </div>

          <div className="prose prose-neutral max-w-none text-sm text-muted-foreground leading-relaxed space-y-4">
            <p>
              In contemporary digital engineering, institutional systems cannot afford the fragility typical of consumer software. When an application accepts citizen statutory affidavits, handles public fire brigade safety audits, or routes marriage certificates, every state transition must be deterministic, auditable, and mathematically secure.
            </p>
            <h3 className="font-display text-lg font-bold text-foreground pt-4">
              Deterministic Software Architecture Principles
            </h3>
            <p>
              At ADYANTA Technologies, our core engineering philosophy begins with absolute data sovereignty. Rather than trapping clients inside proprietary third-party subscriptions, we construct architectures using open, battle-tested foundations: PHP 8.3/Laravel 13 for strict backend integrity, MariaDB/MySQL with foreign-key referential constraints, and typed React frontends with verified accessibility standards.
            </p>
            <h3 className="font-display text-lg font-bold text-foreground pt-4">
              Real-World Governance Outcomes
            </h3>
            <p>
              Through our deployments across Panvel Municipal Corporation (PMC) and Ulhasnagar Municipal Corporation (UMC), we have demonstrated how sovereign software eliminates clerical paper bottlenecks, enforces transparent statutory timelines (RTS Act), and establishes immutable audit trails for municipal governance.
            </p>
          </div>

          <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded bg-muted text-foreground/80">
                  #{t}
                </span>
              ))}
            </div>

            <Button asChild variant="outline" size="sm">
              <Link to="/contact">Discuss with Authors</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
