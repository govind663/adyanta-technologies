import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Server, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const CloudTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Cloud Solutions, Migration & DevOps Hub"
        description="Scalable cloud architectures, automated CI/CD pipelines, containerization, and high-availability Linux infrastructure engineered by ADYANTA Technologies."
        canonicalPath="/cloud"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Cloud & Infrastructure
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Enterprise Cloud Solutions & DevOps
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We design zero-downtime, auto-scaling cloud architectures for high-traffic civic portals and mission-critical enterprise applications.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Zero-Downtime CI/CD</h3>
              <p className="text-xs text-muted-foreground">
                Automated test runners, zero-downtime deployment pipelines, and instant rollbacks to ensure non-stop service availability.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">High-Availability Caching</h3>
              <p className="text-xs text-muted-foreground">
                Multi-layer Redis caching and database read replicas to absorb unexpected traffic surges during public notice announcements.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Sovereign Data Storage</h3>
              <p className="text-xs text-muted-foreground">
                Configured on client-controlled infrastructure, private VPS, or sovereign data centers complying with data residency regulations.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/get-a-quote">Consult Cloud Architects</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
