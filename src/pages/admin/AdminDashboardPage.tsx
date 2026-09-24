import React, { useState, useEffect } from 'react';
import {
  Users,
  Eye,
  CheckCircle2,
  TrendingUp,
  Globe,
  Smartphone,
  Laptop,
  ArrowUpRight,
  MessageSquare,
  FileText,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { storageService } from '@/services/storageService';
import { LeadRecord, VisitorAnalytics } from '@/types/adyanta';

export const AdminDashboardPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<VisitorAnalytics>(storageService.getVisitorAnalytics());
  const [leads, setLeads] = useState<LeadRecord[]>(storageService.getLeads());

  useEffect(() => {
    setAnalytics(storageService.getVisitorAnalytics());
    setLeads(storageService.getLeads());
  }, []);

  const totalPageviews = analytics.pageviews.reduce((acc, p) => acc + p.count, 0);
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const qualifiedLeadsCount = leads.filter((l) => l.status === 'Qualified').length;
  const wonCount = leads.filter((l) => l.status === 'Won').length;

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Operations & Intelligence Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Real-time pipeline metrics, first-party privacy-respecting telemetry, and inquiry attribution.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-medium text-muted-foreground">
              Live System Telemetry Active
            </span>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl border border-border bg-card shadow-sm space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Total Qualified Leads</span>
              <Users className="w-4 h-4 text-accent" />
            </div>
            <div className="font-display text-2xl font-bold text-foreground">
              {leads.length}
            </div>
            <p className="text-[11px] text-emerald-600 font-medium">
              +{newLeadsCount} awaiting contact
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card shadow-sm space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Verified Pageviews</span>
              <Eye className="w-4 h-4 text-accent" />
            </div>
            <div className="font-display text-2xl font-bold text-foreground">
              {totalPageviews.toLocaleString()}
            </div>
            <p className="text-[11px] text-muted-foreground">
              First-party cookie-free telemetry
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card shadow-sm space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Won Deals</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-display text-2xl font-bold text-foreground">
              {wonCount}
            </div>
            <p className="text-[11px] text-muted-foreground">
              Enterprise & Municipal contracts
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card shadow-sm space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Active Pipeline</span>
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
            <div className="font-display text-2xl font-bold text-foreground">
              {qualifiedLeadsCount}
            </div>
            <p className="text-[11px] text-muted-foreground">
              Proposals in negotiation
            </p>
          </div>
        </div>

        {/* Telemetry Breakdown: Top Pages & Device/Source Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Visited Pages */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-display text-base font-bold text-foreground flex items-center justify-between">
              <span>Top Inquired Pages & Hubs</span>
              <span className="text-xs font-normal text-muted-foreground">Views</span>
            </h3>
            <div className="space-y-3">
              {analytics.pageviews.slice(0, 6).map((item) => (
                <div key={item.path} className="flex items-center justify-between text-xs">
                  <span className="font-mono text-muted-foreground truncate max-w-[280px]">
                    {item.path}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-foreground font-mono">
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device & Traffic Sources */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-display text-base font-bold text-foreground">
              Traffic Acquisition & Device Types
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center pt-2">
              <div className="p-3 rounded-lg bg-muted/40 border border-border/50">
                <Laptop className="w-4 h-4 mx-auto text-accent mb-1" />
                <span className="text-[10px] text-muted-foreground block">Desktop</span>
                <span className="text-xs font-bold text-foreground">{analytics.deviceTypes.desktop}%</span>
              </div>
              <div className="p-3 rounded-lg bg-muted/40 border border-border/50">
                <Smartphone className="w-4 h-4 mx-auto text-accent mb-1" />
                <span className="text-[10px] text-muted-foreground block">Mobile</span>
                <span className="text-xs font-bold text-foreground">{analytics.deviceTypes.mobile}%</span>
              </div>
              <div className="p-3 rounded-lg bg-muted/40 border border-border/50">
                <Globe className="w-4 h-4 mx-auto text-accent mb-1" />
                <span className="text-[10px] text-muted-foreground block">Tablet</span>
                <span className="text-xs font-bold text-foreground">{analytics.deviceTypes.tablet}%</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-foreground block">
                Top Referral Sources:
              </span>
              <div className="space-y-1 text-xs">
                {analytics.referrals.map((ref) => (
                  <div key={ref.source} className="flex justify-between text-muted-foreground py-1 border-b border-border/40">
                    <span>{ref.source}</span>
                    <span className="font-mono text-foreground font-medium">{ref.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Inbound Leads List */}
        <div className="p-6 rounded-xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-foreground">
              Recent Inbound Inquiries
            </h3>
            <span className="text-xs text-muted-foreground">Showing latest 5 entries</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Lead Name</th>
                  <th className="py-2.5 px-3">Source Channel</th>
                  <th className="py-2.5 px-3">Service / Scope</th>
                  <th className="py-2.5 px-3">Mobile Contact</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {leads.slice(0, 5).map((l) => (
                  <tr key={l.id} className="hover:bg-muted/30">
                    <td className="py-3 px-3 font-semibold text-foreground">
                      {l.name}
                      <span className="block text-[10px] font-normal text-muted-foreground">{l.email}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-muted text-foreground/80 font-mono text-[10px]">
                        {l.source}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground max-w-[200px] truncate">
                      {l.service || l.requirement}
                    </td>
                    <td className="py-3 px-3 font-mono">{l.mobile}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          l.status === 'New'
                            ? 'bg-amber-500/10 text-amber-700'
                            : l.status === 'Won'
                            ? 'bg-emerald-500/10 text-emerald-700'
                            : 'bg-muted text-foreground/80'
                        }`}
                      >
                        {l.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground whitespace-nowrap">
                      {new Date(l.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
