import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { LOCATIONS_DATA, COMPANY_INFO } from '@/data/mockData';

export const LocationsPage: React.FC = () => {
  const { country, state, city } = useParams<{ country?: string; state?: string; city?: string }>();

  // If specific city requested
  const matchedLocation = city
    ? LOCATIONS_DATA.find((l) => l.city.toLowerCase() === city.toLowerCase())
    : null;

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={
          matchedLocation
            ? `Software Development in ${matchedLocation.city}, ${matchedLocation.state || matchedLocation.stateOrRegion}`
            : 'Locations & Service Footprint | Pan-India & Global'
        }
        description={
          matchedLocation?.description ||
          'Explore ADYANTA Technologies corporate presence and delivery footprint across Navi Mumbai, Maharashtra, Pan-India, and global clients.'
        }
        canonicalPath={
          matchedLocation
            ? `/locations/${matchedLocation.country.toLowerCase()}/${(matchedLocation.state || matchedLocation.stateOrRegion).toLowerCase()}/${matchedLocation.city.toLowerCase()}`
            : '/locations'
        }
      />

      <BreadcrumbHero
        title={
          matchedLocation
            ? `Technology Engineering in ${matchedLocation.city}`
            : 'Corporate Footprint & Delivery Centers'
        }
        subtitle={
          matchedLocation
            ? matchedLocation.description
            : 'Anchored by our corporate headquarters in Kamothe, Navi Mumbai, we engineer and deliver mission-critical software solutions across Maharashtra, Pan-India, and international corridors.'
        }
        badge="Physical & Regional Delivery Nodes"
        breadcrumbs={
          matchedLocation
            ? [
                { label: 'Locations', path: '/locations' },
                { label: `${matchedLocation.city}, ${matchedLocation.country}` },
              ]
            : [{ label: 'Locations' }]
        }
        bgImage="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {matchedLocation ? (
            /* City Detail View */
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="p-8 rounded-xl border border-border bg-card space-y-6">
                <div className="flex items-center gap-2 text-xs text-accent font-semibold uppercase tracking-wider">
                  <Link to="/locations" className="hover:underline">
                    All Locations
                  </Link>
                  <span>/</span>
                  <span>{matchedLocation.state}</span>
                  <span>/</span>
                  <span className="text-foreground">{matchedLocation.city}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {matchedLocation.city} Service Overview
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {matchedLocation.address}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-muted/30 border border-border/60">
                    <span className="text-xs font-semibold text-foreground block mb-1">
                      Phone Contact
                    </span>
                    <a
                      href={`tel:${matchedLocation.phone.replace(/\s+/g, '')}`}
                      className="text-xs text-accent font-medium hover:underline"
                    >
                      {matchedLocation.phone}
                    </a>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30 border border-border/60">
                    <span className="text-xs font-semibold text-foreground block mb-1">
                      Corporate Email
                    </span>
                    <a
                      href={`mailto:${matchedLocation.email}`}
                      className="text-xs text-accent font-medium hover:underline"
                    >
                      {matchedLocation.email}
                    </a>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <Button asChild className="bg-primary text-primary-foreground">
                    <Link to="/contact">Schedule Regional Briefing</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/portfolio">Explore Verified Deployments</Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            /* Locations Directory View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LOCATIONS_DATA.map((loc) => (
                <div
                  key={loc.id}
                  className="p-6 rounded-xl border border-border bg-card space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-1 rounded bg-muted text-foreground/80 font-medium">
                        {loc.country}
                      </span>
                      {loc.isHQ && (
                        <span className="text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent/10">
                          Corporate HQ
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold text-foreground">
                      {loc.city}, {loc.state}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {loc.description}
                    </p>

                    <p className="text-xs text-foreground/90 font-mono">
                      {loc.address}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <Button asChild variant="outline" size="sm" className="w-full justify-between">
                      <Link
                        to={`/locations/${loc.country.toLowerCase()}/${(loc.state || loc.stateOrRegion).toLowerCase()}/${loc.city.toLowerCase()}`}
                      >
                        <span>Regional Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
