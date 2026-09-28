import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FC,
} from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Eye,
  Globe,
  Laptop,
  Mail,
  MessageSquare,
  RefreshCw,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { storageService } from '@/services/storageService';
import type {
  LeadRecord,
  VisitorAnalytics,
} from '@/types/adyanta';

const REFRESH_INTERVAL = 30000;

function formatNumber(value: number): string {
  return Number(value || 0).toLocaleString('en-IN');
}

function formatDate(value: string | number | Date): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(
  value: string | number | Date,
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function statusClass(status: string): string {
  switch (status.toLowerCase()) {
    case 'new':
      return 'bg-amber-500/10 text-amber-700 dark:text-amber-300';

    case 'qualified':
      return 'bg-sky-500/10 text-sky-700 dark:text-sky-300';

    case 'won':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';

    case 'lost':
    case 'rejected':
      return 'bg-rose-500/10 text-rose-700 dark:text-rose-300';

    default:
      return 'bg-muted text-muted-foreground';
  }
}

export const AdminDashboardPage: FC = () => {
  const [analytics, setAnalytics] =
    useState<VisitorAnalytics>(() =>
      storageService.getVisitorAnalytics(),
    );

  const [leads, setLeads] = useState<LeadRecord[]>(() =>
    storageService.getLeads(),
  );

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshDashboard = useCallback(() => {
    setIsRefreshing(true);

    try {
      setAnalytics(storageService.getVisitorAnalytics());
      setLeads(storageService.getLeads());
    } finally {
      window.setTimeout(() => {
        setIsRefreshing(false);
      }, 350);
    }
  }, []);

  useEffect(() => {
    refreshDashboard();

    const intervalId = window.setInterval(
      refreshDashboard,
      REFRESH_INTERVAL,
    );

    return () => {
      window.clearInterval(intervalId);
    };
  }, [refreshDashboard]);

  const totalPageviews = useMemo(
    () =>
      analytics.pageviews.reduce(
        (total, item) => total + Number(item.count || 0),
        0,
      ),
    [analytics.pageviews],
  );

  const totalLeads = leads.length;

  const newLeadsCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status.toLowerCase() === 'new',
      ).length,
    [leads],
  );

  const qualifiedLeadsCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status.toLowerCase() ===
          'qualified',
      ).length,
    [leads],
  );

  const wonCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status.toLowerCase() === 'won',
      ).length,
    [leads],
  );

  const lostCount = useMemo(
    () =>
      leads.filter((lead) =>
        ['lost', 'rejected'].includes(
          lead.status.toLowerCase(),
        ),
      ).length,
    [leads],
  );

  const activePipelineCount =
    newLeadsCount + qualifiedLeadsCount;

  const qualificationRate =
    totalLeads > 0
      ? Math.round(
          ((qualifiedLeadsCount + wonCount) /
            totalLeads) *
            100,
        )
      : 0;

  const winRate =
    totalLeads > 0
      ? Math.round(
          (wonCount / totalLeads) * 100,
        )
      : 0;

  const topPages = useMemo(
    () =>
      [...analytics.pageviews]
        .sort((a, b) => b.count - a.count)
        .slice(0, 7),
    [analytics.pageviews],
  );

  const referrals = useMemo(
    () =>
      [...analytics.referrals]
        .sort((a, b) => b.count - a.count)
        .slice(0, 6),
    [analytics.referrals],
  );

  const recentLeads = useMemo(
    () =>
      [...leads]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
        )
        .slice(0, 6),
    [leads],
  );

  const maxPageview = useMemo(
    () =>
      Math.max(
        ...topPages.map((item) => item.count),
        1,
      ),
    [topPages],
  );

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-[1500px] space-y-6">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent" />

          <div className="relative flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
                <BarChart3 className="h-7 w-7" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                    Executive Operations
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                    <Activity className="h-3 w-3" />
                    Monitoring Active
                  </span>
                </div>

                <h1 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Operations &amp; Intelligence Dashboard
                </h1>

                <p className="mt-2 max-w-4xl text-xs leading-6 text-muted-foreground">
                  Monitor website activity, inbound enquiries,
                  acquisition channels and first-party telemetry
                  from one centralized workspace.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={refreshDashboard}
                disabled={isRefreshing}
                className="rounded-md border-amber-500 bg-background px-4 py-2.5 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] dark:text-amber-400"
              >
                <RefreshCw
                  className={[
                    'mr-1.5 h-3.5 w-3.5',
                    isRefreshing
                      ? 'animate-spin'
                      : '',
                  ].join(' ')}
                />
                Refresh
              </Button>

              <div className="hidden items-center gap-2 rounded-md border border-border bg-muted/30 px-3 py-2 sm:flex">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="font-mono text-[10px] text-muted-foreground">
                  Auto refresh 30s
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* KPI Cards */}
        <section
          aria-label="Key performance indicators"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            icon={Users}
            label="Total Leads"
            value={formatNumber(totalLeads)}
            description={`${newLeadsCount} new enquiries awaiting action`}
            iconClass="text-amber-500"
            iconBg="bg-amber-500/10"
          />

          <MetricCard
            icon={Eye}
            label="Total Pageviews"
            value={formatNumber(totalPageviews)}
            description="First-party website telemetry"
            iconClass="text-sky-500"
            iconBg="bg-sky-500/10"
          />

          <MetricCard
            icon={CheckCircle2}
            label="Won Deals"
            value={formatNumber(wonCount)}
            description={`${winRate}% of recorded leads`}
            iconClass="text-emerald-500"
            iconBg="bg-emerald-500/10"
          />

          <MetricCard
            icon={TrendingUp}
            label="Active Pipeline"
            value={formatNumber(activePipelineCount)}
            description={`${qualifiedLeadsCount} qualified + ${newLeadsCount} new`}
            iconClass="text-violet-500"
            iconBg="bg-violet-500/10"
          />
        </section>

        {/* Pipeline Overview */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Lead Pipeline
                </p>

                <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                  Commercial Pipeline Overview
                </h2>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Current distribution of enquiries across key
                  CRM stages.
                </p>
              </div>

              <div className="rounded-xl bg-muted/40 px-3 py-2 text-right">
                <p className="text-[10px] text-muted-foreground">
                  Qualification Rate
                </p>
                <p className="mt-0.5 font-display text-xl font-bold text-foreground">
                  {qualificationRate}%
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <PipelineCard
                label="New"
                value={newLeadsCount}
                icon={Clock3}
                tone="amber"
              />

              <PipelineCard
                label="Qualified"
                value={qualifiedLeadsCount}
                icon={Target}
                tone="sky"
              />

              <PipelineCard
                label="Won"
                value={wonCount}
                icon={CheckCircle2}
                tone="emerald"
              />

              <PipelineCard
                label="Closed / Lost"
                value={lostCount}
                icon={XCircle}
                tone="rose"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-muted/20 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">
                  Lead conversion overview
                </span>

                <span className="font-mono text-muted-foreground">
                  {wonCount} / {totalLeads}
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      winRate,
                      100,
                    )}%`,
                  }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Recorded leads</span>
                <span>
                  {winRate}% marked as won
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Acquisition
              </p>

              <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                Traffic Sources
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Recorded referral channels across tracked sessions.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {referrals.length === 0 ? (
                <EmptyMiniState text="No referral data recorded yet." />
              ) : (
                referrals.map((referral) => {
                  const percentage =
                    referrals.reduce(
                      (sum, item) =>
                        sum + Number(item.count || 0),
                      0,
                    ) > 0
                      ? Math.round(
                          (referral.count /
                            referrals.reduce(
                              (sum, item) =>
                                sum +
                                Number(
                                  item.count || 0,
                                ),
                              0,
                            )) *
                            100,
                        )
                      : 0;

                  return (
                    <div key={referral.source}>
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="truncate font-medium text-foreground">
                          {referral.source}
                        </span>

                        <span className="shrink-0 font-mono text-muted-foreground">
                          {formatNumber(
                            referral.count,
                          )}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Visitor Analytics */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Top Pages */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Content Performance
                </p>

                <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                  Most Visited Pages
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  Highest recorded pageview paths.
                </p>
              </div>

              <Eye className="h-5 w-5 text-amber-500" />
            </div>

            <div className="mt-6 space-y-4">
              {topPages.length === 0 ? (
                <EmptyMiniState text="No pageview data recorded yet." />
              ) : (
                topPages.map((item, index) => (
                  <div
                    key={item.path}
                    className="group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-[10px] font-bold text-muted-foreground">
                        {String(index + 1).padStart(
                          2,
                          '0',
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <span className="truncate font-mono text-xs text-foreground">
                            {item.path}
                          </span>

                          <span className="shrink-0 font-mono text-xs font-semibold text-muted-foreground">
                            {formatNumber(
                              item.count,
                            )}
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-amber-500 transition-all duration-500"
                            style={{
                              width: `${Math.max(
                                4,
                                Math.round(
                                  (item.count /
                                    maxPageview) *
                                    100,
                                ),
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Devices */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Audience Technology
              </p>

              <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                Device Distribution
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                Recorded device mix from first-party telemetry.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <DeviceCard
                icon={Laptop}
                label="Desktop"
                value={analytics.deviceTypes.desktop}
              />

              <DeviceCard
                icon={Smartphone}
                label="Mobile"
                value={analytics.deviceTypes.mobile}
              />

              <DeviceCard
                icon={Globe}
                label="Tablet"
                value={analytics.deviceTypes.tablet}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-muted/20 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <Activity className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-foreground">
                    First-party telemetry
                  </p>

                  <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">
                    Analytics shown here are sourced from the
                    application's own telemetry layer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Leads */}
        <section className="rounded-3xl border border-border bg-card shadow-sm">
          <div className="flex flex-col gap-3 border-b border-border p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                CRM Activity
              </p>

              <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                Recent Inbound Enquiries
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                Latest lead records captured by the application.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <MessageSquare className="h-3.5 w-3.5" />
              Latest {recentLeads.length} records
            </div>
          </div>

          {recentLeads.length === 0 ? (
            <div className="p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                <Users className="h-6 w-6" />
              </div>

              <h3 className="mt-4 text-base font-bold text-foreground">
                No enquiries recorded yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
                New website, chatbot or contact enquiries will appear
                here when they are stored by the application.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="border-b border-border bg-muted/20">
                  <tr className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3">
                      Lead
                    </th>
                    <th className="px-5 py-3">
                      Source
                    </th>
                    <th className="px-5 py-3">
                      Service / Scope
                    </th>
                    <th className="px-5 py-3">
                      Contact
                    </th>
                    <th className="px-5 py-3">
                      Status
                    </th>
                    <th className="px-5 py-3">
                      Created
                    </th>
                    <th className="px-5 py-3">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border/60">
                  {recentLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="transition-colors hover:bg-muted/20"
                    >
                      <td className="px-5 py-4">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-foreground">
                            {lead.name}
                          </p>

                          <p className="mt-1 flex items-center gap-1 truncate text-[10px] text-muted-foreground">
                            <Mail className="h-3 w-3 shrink-0" />
                            {lead.email}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full border border-border bg-muted/40 px-2.5 py-1 font-mono text-[9px] font-medium text-muted-foreground">
                          {lead.source}
                        </span>
                      </td>

                      <td className="max-w-[220px] px-5 py-4">
                        <p className="truncate text-xs text-foreground">
                          {lead.service ||
                            lead.requirement ||
                            'General enquiry'}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-mono text-[10px] text-foreground">
                          {lead.mobile || '—'}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={[
                            'inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide',
                            statusClass(
                              lead.status,
                            ),
                          ].join(' ')}
                        >
                          {lead.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                          <Clock3 className="h-3 w-3" />
                          <span>
                            {formatDate(
                              lead.createdAt,
                            )}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 rounded-md px-2.5 text-[10px] font-semibold text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                          onClick={() => {
                            window.dispatchEvent(
                              new CustomEvent(
                                'open-admin-lead',
                                {
                                  detail: {
                                    leadId:
                                      lead.id,
                                  },
                                },
                              ),
                            );
                          }}
                        >
                          View
                          <ArrowUpRight className="ml-1 h-3 w-3" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {recentLeads.length > 0 && (
            <div className="flex items-center justify-between border-t border-border p-4">
              <p className="text-[10px] text-muted-foreground">
                Last updated: {formatDateTime(new Date())}
              </p>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent(
                      'open-admin-leads',
                    ),
                  )
                }
                className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 hover:underline dark:text-amber-400"
              >
                Open Lead CRM
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </section>
      </main>
    </AdminLayout>
  );
};

type MetricCardProps = {
  icon: typeof Users;
  label: string;
  value: string;
  description: string;
  iconClass: string;
  iconBg: string;
};

const MetricCard: FC<MetricCardProps> = ({
  icon: Icon,
  label,
  value,
  description,
  iconClass,
  iconBg,
}) => {
  return (
    <article className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {label}
          </p>

          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
            {value}
          </p>
        </div>

        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-5 w-5 ${iconClass}`} />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-[10px] leading-4 text-muted-foreground">
        <ArrowUpRight className="h-3 w-3 text-amber-500" />
        <span>{description}</span>
      </div>
    </article>
  );
};

type PipelineTone =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'rose';

type PipelineCardProps = {
  label: string;
  value: number;
  icon: typeof Clock3;
  tone: PipelineTone;
};

const PipelineCard: FC<PipelineCardProps> = ({
  label,
  value,
  icon: Icon,
  tone,
}) => {
  const toneMap: Record<
    PipelineTone,
    {
      bg: string;
      text: string;
      ring: string;
    }
  > = {
    amber: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-600 dark:text-amber-400',
      ring: 'ring-amber-500/20',
    },
    sky: {
      bg: 'bg-sky-500/10',
      text: 'text-sky-600 dark:text-sky-400',
      ring: 'ring-sky-500/20',
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-600 dark:text-emerald-400',
      ring: 'ring-emerald-500/20',
    },
    rose: {
      bg: 'bg-rose-500/10',
      text: 'text-rose-600 dark:text-rose-400',
      ring: 'ring-rose-500/20',
    },
  };

  const styles = toneMap[tone];

  return (
    <div
      className={[
        'rounded-2xl border border-border p-4',
        styles.bg,
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={[
            'flex h-9 w-9 items-center justify-center rounded-xl ring-1',
            styles.bg,
            styles.ring,
          ].join(' ')}
        >
          <Icon
            className={`h-4 w-4 ${styles.text}`}
          />
        </span>

        <span
          className={`font-display text-2xl font-bold ${styles.text}`}
        >
          {formatNumber(value)}
        </span>
      </div>

      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
};

type DeviceCardProps = {
  icon: typeof Laptop;
  label: string;
  value: number;
};

const DeviceCard: FC<DeviceCardProps> = ({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <div className="rounded-2xl border border-border bg-muted/20 p-4 text-center">
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
        <Icon className="h-4.5 w-4.5" />
      </span>

      <p className="mt-3 text-[10px] font-semibold text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 font-display text-2xl font-bold text-foreground">
        {Number(value || 0)}%
      </p>
    </div>
  );
};

type EmptyMiniStateProps = {
  text: string;
};

const EmptyMiniState: FC<EmptyMiniStateProps> = ({
  text,
}) => {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-muted/10 p-8 text-center">
      <p className="text-xs text-muted-foreground">
        {text}
      </p>
    </div>
  );
};