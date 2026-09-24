import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import {
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  BLOG_ARTICLES,
  LOCATIONS_DATA,
} from '@/data/mockData';

export const SitemapPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Complete HTML Sitemap | ADYANTA Technologies"
        description="Comprehensive index of all corporate pages, services, verified case studies, dedicated tech hubs, and regional locations of ADYANTA Technologies."
        canonicalPath="/sitemap"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-accent">
            Architecture Index
          </span>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Complete Website Sitemap
          </h1>
          <p className="text-sm text-muted-foreground">
            Direct navigation across all verified public pages, services, case studies, and administrative entries.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Main Pages */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-2">
              Corporate & General
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/" className="hover:text-accent">Home Page</Link></li>
              <li><Link to="/about" className="hover:text-accent">About ADYANTA</Link></li>
              <li><Link to="/contact" className="hover:text-accent">Contact Us (Navi Mumbai Map)</Link></li>
              <li><Link to="/get-a-quote" className="hover:text-accent">Get a Quote Wizard</Link></li>
              <li><Link to="/careers" className="hover:text-accent">Careers & Openings</Link></li>
              <li><Link to="/faq" className="hover:text-accent">Frequently Asked Questions</Link></li>
              <li><Link to="/insights" className="hover:text-accent">Insights & Whitepapers</Link></li>
              <li><Link to="/admin/login" className="hover:text-accent font-semibold text-accent">Admin CMS & CRM Portal</Link></li>
            </ul>
          </div>

          {/* Technology Hubs */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-2">
              Technology Hubs
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/technology" className="hover:text-accent">Technology Landing</Link></li>
              <li><Link to="/ai" className="hover:text-accent">AI & Conversational Hub</Link></li>
              <li><Link to="/cloud" className="hover:text-accent">Cloud & DevOps Hub</Link></li>
              <li><Link to="/cybersecurity" className="hover:text-accent">Cybersecurity Hub</Link></li>
              <li><Link to="/erp-crm" className="hover:text-accent">ERP, CRM & HRMS Hub</Link></li>
              <li><Link to="/mobile-app-development" className="hover:text-accent">Mobile App Hub</Link></li>
              <li><Link to="/web-development" className="hover:text-accent">Web Development Hub</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-2">
              Services ({CORE_SERVICES.length})
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/services" className="font-medium text-foreground hover:text-accent">Services Directory</Link></li>
              {CORE_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`} className="hover:text-accent">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio (All 12) */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-2">
              Verified Case Studies ({VERIFIED_PORTFOLIO.length})
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/portfolio" className="font-medium text-foreground hover:text-accent">Portfolio Directory</Link></li>
              {VERIFIED_PORTFOLIO.map((p) => (
                <li key={p.id}>
                  <Link to={`/portfolio/${p.slug}`} className="hover:text-accent">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
