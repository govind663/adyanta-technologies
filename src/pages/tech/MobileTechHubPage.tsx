import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, WifiOff, Bell, Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const MobileTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Mobile App Development (Android & iOS) Hub"
        description="Cross-platform and native mobile apps with offline-first synchronization, push alerts, and biometric security by ADYANTA Technologies."
        canonicalPath="/mobile-app-development"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Mobile Engineering
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Mobile App Development (Android & iOS)
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We engineer dependable mobile solutions that empower field operators, streamline citizen grievance filings, and maintain flawless offline performance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Offline-First Caching</h3>
              <p className="text-xs text-muted-foreground">
                Local SQLite queues guarantee that field workers can capture inspection data even in remote areas without signal.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Unified React Native Codebase</h3>
              <p className="text-xs text-muted-foreground">
                High-performance shared codebases delivering 60fps native performance across Android and iOS platforms.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Hardware Sensor Integration</h3>
              <p className="text-xs text-muted-foreground">
                Precision GPS tracking, camera barcode scanning, and biometric fingerprint/FaceID authentication.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/get-a-quote">Request Mobile App Scope</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
