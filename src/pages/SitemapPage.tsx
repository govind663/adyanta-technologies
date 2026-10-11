import { useMemo, useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FolderKanban,
  Globe2,
  HelpCircle,
  Layers3,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

import { SeoHead } from '@/components/common/SeoHead';
import { Input } from '@/components/ui/input';

import {
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  BLOG_ARTICLES,
  LOCATIONS_DATA,
} from '@/data/mockData';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type SitemapItem = {
  id: string;
  title: string;
  to: string;
  description?: string;
};

type SitemapSection = {
  id: string;
  title: string;
  description: string;
  icon: typeof FolderKanban;
  items: SitemapItem[];
};

type DataRecord = {
  id?: string | number;
  slug?: string;
  title?: string;
  name?: string;
  city?: string;
  state?: string;
  country?: string;
  description?: string;
  shortDesc?: string;
  shortSummary?: string;
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function normalizeText(value: unknown): string {
  return typeof value === 'string' || typeof value === 'number'
    ? String(value).trim()
    : '';
}

function toSitemapItems(
  data: readonly unknown[],
  basePath: string,
  fallbackPrefix: string,
): SitemapItem[] {
  return (data as readonly DataRecord[])
    .map((item, index) => {
      const title =
        normalizeText(item.title) ||
        normalizeText(item.name) ||
        normalizeText(item.city) ||
        `${fallbackPrefix} ${index + 1}`;

      const slug = normalizeText(item.slug);

      return {
        id: String(item.id ?? slug ?? `${fallbackPrefix}-${index}`),
        title,
        to: slug ? `${basePath}/${slug}` : basePath,
        description:
          normalizeText(item.shortSummary) ||
          normalizeText(item.shortDesc) ||
          normalizeText(item.description),
      };
    })
    .filter((item) => item.title.length > 0);
}

function matchesQuery(item: SitemapItem, query: string): boolean {
  if (!query) return true;

  const searchText = `${item.title} ${item.description ?? ''} ${item.to}`;

  return searchText.toLowerCase().includes(query.toLowerCase());
}

/* -------------------------------------------------------------------------- */
/* Static Pages                                                               */
/* -------------------------------------------------------------------------- */

const CORPORATE_ITEMS: SitemapItem[] = [
  {
    id: 'home',
    title: 'Home',
    to: '/',
    description: 'Explore ADYANTA Technologies and our capabilities.',
  },
  {
    id: 'about',
    title: 'About ADYANTA',
    to: '/about',
    description: 'Learn about our company, approach and engineering expertise.',
  },
  {
    id: 'contact',
    title: 'Contact Us',
    to: '/contact',
    description: 'Get in touch with our team.',
  },
  {
    id: 'quote',
    title: 'Request a Quote',
    to: '/get-a-quote',
    description: 'Share your project requirements with our team.',
  },
  {
    id: 'careers',
    title: 'Careers',
    to: '/careers',
    description: 'Explore career opportunities and openings.',
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    to: '/faq',
    description: 'Find answers to common questions.',
  },
  {
    id: 'insights',
    title: 'Insights & Articles',
    to: '/insights',
    description: 'Read our articles, insights and technical resources.',
  },
  {
    id: 'sitemap',
    title: 'Website Sitemap',
    to: '/sitemap',
    description: 'Browse the available sections of our website.',
  },
];

const TECHNOLOGY_ITEMS: SitemapItem[] = [
  {
    id: 'technology',
    title: 'Technology Overview',
    to: '/technology',
    description: 'Explore our technology capabilities.',
  },
  {
    id: 'ai',
    title: 'AI & Conversational Solutions',
    to: '/ai',
    description: 'AI-enabled applications and conversational experiences.',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    to: '/cloud',
    description: 'Cloud infrastructure, automation and DevOps.',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    to: '/cybersecurity',
    description: 'Security-focused technology and engineering.',
  },
  {
    id: 'erp-crm',
    title: 'ERP, CRM & HRMS',
    to: '/erp-crm',
    description: 'Business systems and enterprise workflows.',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    to: '/mobile-app-development',
    description: 'Mobile application design and engineering.',
  },
  {
    id: 'web',
    title: 'Web Development',
    to: '/web-development',
    description: 'Modern web applications and digital platforms.',
  },
];

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export const SitemapPage: FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const sections = useMemo<SitemapSection[]>(() => {
    return [
      {
        id: 'corporate',
        title: 'Corporate & General',
        description: 'Company information and essential pages.',
        icon: Globe2,
        items: CORPORATE_ITEMS,
      },
      {
        id: 'technology',
        title: 'Technology Hubs',
        description: 'Explore our technology capabilities.',
        icon: Layers3,
        items: TECHNOLOGY_ITEMS,
      },
      {
        id: 'services',
        title: 'Services',
        description: 'Our services and engineering expertise.',
        icon: Sparkles,
        items: [
          {
            id: 'services-directory',
            title: 'All Services',
            to: '/services',
            description: 'Browse our complete services directory.',
          },
          ...toSitemapItems(
            CORE_SERVICES,
            '/services',
            'Service',
          ),
        ],
      },
      {
        id: 'portfolio',
        title: 'Portfolio & Case Studies',
        description: 'Explore projects and verified portfolio entries.',
        icon: FolderKanban,
        items: [
          {
            id: 'portfolio-directory',
            title: 'All Case Studies',
            to: '/portfolio',
            description: 'Browse the portfolio directory.',
          },
          ...toSitemapItems(
            VERIFIED_PORTFOLIO,
            '/portfolio',
            'Case Study',
          ),
        ],
      },
      {
        id: 'solutions',
        title: 'Solutions',
        description: 'Browse our solution categories.',
        icon: CheckCircle2,
        items: [
          {
            id: 'solutions-directory',
            title: 'All Solutions',
            to: '/solutions',
            description: 'Explore the solutions directory.',
          },
          ...toSitemapItems(
            CORE_SOLUTIONS,
            '/solutions',
            'Solution',
          ),
        ],
      },
      {
        id: 'industries',
        title: 'Industries',
        description: 'Industry-specific expertise and services.',
        icon: Building2,
        items: [
          {
            id: 'industries-directory',
            title: 'All Industries',
            to: '/industries',
            description: 'Explore the industries we serve.',
          },
          ...toSitemapItems(
            CORE_INDUSTRIES,
            '/industries',
            'Industry',
          ),
        ],
      },
      {
        id: 'insights',
        title: 'Insights & Resources',
        description: 'Articles, ideas and technical resources.',
        icon: BookOpen,
        items: [
          {
            id: 'insights-directory',
            title: 'All Insights',
            to: '/insights',
            description: 'Browse all published insights.',
          },
          ...toSitemapItems(
            BLOG_ARTICLES,
            '/insights',
            'Article',
          ),
        ],
      },
      {
        id: 'locations',
        title: 'Locations',
        description: 'Location information and contact details.',
        icon: MapPin,
        items: toSitemapItems(
          LOCATIONS_DATA,
          '/contact',
          'Location',
        ).map((item) => ({
          ...item,
          to: '/contact',
          description: item.description || 'Contact ADYANTA Technologies.',
        })),
      },
      {
        id: 'support',
        title: 'Help & Support',
        description: 'Find assistance and answers to your questions.',
        icon: HelpCircle,
        items: [
          {
            id: 'support-faq',
            title: 'FAQs',
            to: '/faq',
            description: 'Answers to frequently asked questions.',
          },
          {
            id: 'support-contact',
            title: 'Contact Support',
            to: '/contact',
            description: 'Reach out to our team for assistance.',
          },
        ],
      },
    ];
  }, []);

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim();

    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          matchesQuery(item, query),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, searchQuery]);

  const totalLinks = sections.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  const visibleLinks = filteredSections.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections((current) =>
      current.includes(sectionId)
        ? current.filter((id) => id !== sectionId)
        : [...current, sectionId],
    );
  };

  const expandAll = () => {
    setExpandedSections(filteredSections.map((section) => section.id));
  };

  const collapseAll = () => {
    setExpandedSections([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHead
        title="Website Sitemap | ADYANTA Technologies"
        description="Navigate the ADYANTA Technologies website, including services, solutions, industries, portfolio, insights and company information."
        canonicalPath="/sitemap"
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border bg-muted/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Website Directory
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Find your way around{' '}
              <span className="text-accent">ADYANTA.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Explore our website in one place. Discover services,
              technology capabilities, solutions, case studies,
              industry expertise and insights.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#sitemap-directory"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Explore directory
                <ArrowDown className="h-4 w-4" />
              </a>

              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
              >
                Contact our team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Summary stats */}
          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-border bg-background/80 p-5 shadow-sm">
              <p className="text-3xl font-bold tracking-tight">
                {sections.length}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Website sections
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/80 p-5 shadow-sm">
              <p className="text-3xl font-bold tracking-tight">
                {totalLinks}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Directory entries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section
        id="sitemap-directory"
        className="scroll-mt-8 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Explore the website
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Complete sitemap
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Search the directory or expand a section to discover
                its available pages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold transition hover:bg-muted"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                Expand all
              </button>

              <button
                type="button"
                onClick={collapseAll}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold transition hover:bg-muted"
              >
                <ChevronDown className="h-3.5 w-3.5" />
                Collapse all
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search services, pages, industries..."
                  aria-label="Search sitemap"
                  className="h-12 pl-10 pr-10"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div
                className="shrink-0 text-sm text-muted-foreground"
                aria-live="polite"
              >
                <span className="font-semibold text-foreground">
                  {visibleLinks}
                </span>{' '}
                {visibleLinks === 1 ? 'result' : 'results'}
              </div>
            </div>
          </div>

          {/* Section cards */}
          {filteredSections.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {filteredSections.map((section) => {
                const Icon = section.icon;
                const isExpanded =
                  searchQuery.trim().length > 0 ||
                  expandedSections.includes(section.id);

                return (
                  <article
                    key={section.id}
                    className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-200 hover:border-accent/40 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`sitemap-panel-${section.id}`}
                      className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-bold sm:text-lg">
                          {section.title}
                        </span>
                        <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                          {section.description}
                        </span>
                      </span>

                      <span className="flex shrink-0 flex-col items-end gap-2">
                        <span className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold tabular-nums">
                          {section.items.length}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-muted-foreground transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {isExpanded && (
                      <div
                        id={`sitemap-panel-${section.id}`}
                        className="border-t border-border px-5 pb-5 pt-3 sm:px-6 sm:pb-6"
                      >
                        <ul className="divide-y divide-border/70">
                          {section.items.map((item) => (
                            <li key={item.id}>
                              <Link
                                to={item.to}
                                className="group flex items-start gap-3 rounded-lg py-3 transition hover:text-accent"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50 transition group-hover:bg-accent" />

                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-medium leading-5">
                                    {item.title}
                                  </span>

                                  {item.description && (
                                    <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                                      {item.description}
                                    </span>
                                  )}
                                </span>

                                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Search className="h-5 w-5 text-muted-foreground" />
              </span>

              <h3 className="mt-4 font-display text-lg font-bold">
                No pages found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                No sitemap entries match “{searchQuery}”. Try another
                keyword or clear your search.
              </p>

              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <X className="h-4 w-4" />
                Clear search
              </button>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-muted/30 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  <Sparkles className="h-4 w-4" />
                  Have a project in mind?
                </span>

                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Let&apos;s build something meaningful.
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                  Tell us what you are planning. Our team can help you
                  explore the right technology and approach.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/get-a-quote"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Request a quote
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
                >
                  Contact us
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SitemapPage;