import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Search, ArrowRight, MessageSquare } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { FAQ_ITEMS, COMPANY_INFO } from '@/data/mockData';

export const FaqPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];

  const filteredFaqs = FAQ_ITEMS.filter((f: { question: string; answer: string; category: string }) => {
    const matchesSearch =
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'all' || f.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Frequently Asked Questions (FAQ) | ADYANTA Technologies"
        description="Answers to common questions regarding ADYANTA's software development processes, e-governance compliance, data sovereignty, and technical engagement."
        canonicalPath="/faq"
        type="website"
        schemaData={{
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item: { question: string; answer: string }) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }}
      />

      <BreadcrumbHero
        title="Frequently Asked Questions"
        subtitle="Transparent answers regarding our software engineering standards, e-governance deployments, and contractual engagement terms."
        badge="Knowledge Repository"
        breadcrumbs={[{ label: 'FAQ' }]}
        bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Filter and Search */}
      <section className="py-8 bg-card border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c: string) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`text-xs px-3.5 py-1.5 rounded-full capitalize font-medium transition-colors cursor-pointer ${
                  activeCategory === c
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {c === 'all' ? 'All Questions' : c}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 text-xs"
            />
          </div>
        </div>
      </section>

      {/* FAQ Items List */}
      <section className="py-14 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          {filteredFaqs.map((faq: { id: string; category: string; question: string; answer: string }) => (
            <div
              key={faq.id}
              className="p-6 rounded-xl border border-border bg-card space-y-2.5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-xs text-accent font-semibold uppercase tracking-wider">
                <span>{faq.category}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {faq.question}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No questions found matching your query. Please contact our support team.
            </div>
          )}

          <div className="pt-8 text-center space-y-3">
            <p className="text-xs text-muted-foreground">
              Have a specific technical or compliance question not answered here?
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild className="bg-primary text-primary-foreground">
                <Link to="/contact">Contact Our Team</Link>
              </Button>
              <Button asChild variant="outline">
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Ask via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
