import React from 'react';
import { Link } from 'react-router-dom';
import { Database, FileSpreadsheet, Users, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const ErpCrmTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Custom ERP, CRM & HRMS Development Hub"
        description="Integrated enterprise resource planning, sales pipelines, and workflow operating systems by ADYANTA Technologies."
        canonicalPath="/erp-crm"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Enterprise Systems
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Custom ERP, CRM & HRMS Development
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Consolidate disconnected spreadsheets, manual approvals, and disparate SaaS subscriptions into one sovereign operating platform.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">End-to-End Pipeline Tracking</h3>
              <p className="text-xs text-muted-foreground">
                Visual kanban deal boards, activity histories, and multi-currency quotation engines for complex B2B sales cycles.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Shop-Floor & Inventory Control</h3>
              <p className="text-xs text-muted-foreground">
                Accurate batch tracking, raw material requisitions, and dispatch documentation for industrial manufacturing.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <h3 className="font-display text-base font-bold text-foreground">Centralized Document Vaults</h3>
              <p className="text-xs text-muted-foreground">
                Securely store signed contracts, statutory filings, and employee records with instantaneous search and export.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/get-a-quote">Request Custom ERP Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
