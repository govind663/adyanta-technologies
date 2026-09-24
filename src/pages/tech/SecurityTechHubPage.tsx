import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, AlertTriangle, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const SecurityTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Cybersecurity & Application Hardening Hub"
        description="Comprehensive application security audits, OWASP Top 10 mitigation, rate limiting, and regulatory compliance by ADYANTA Technologies."
        canonicalPath="/cybersecurity"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Security & Compliance
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Cybersecurity & Application Hardening
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We protect mission-critical statutory databases, corporate intellectual property, and public citizen records against unauthorized exploitation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">OWASP Top 10 Hardening</h3>
              <p className="text-xs text-muted-foreground">
                Strict input sanitization, parameterized database queries, and CSRF protection to neutralize common threat vectors.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Role-Based Access Control</h3>
              <p className="text-xs text-muted-foreground">
                Granular permission matrices separating citizen submissions, clerical scrutiny, and executive signing authority.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Tamper-Proof Audit Logging</h3>
              <p className="text-xs text-muted-foreground">
                Immutable activity records tracking every status transition, document download, and administrative decision.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/get-a-quote">Request Security Assessment</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
