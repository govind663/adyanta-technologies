import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  Globe2,
  LoaderCircle,
  Monitor,
  RefreshCw,
  Smartphone,
  Tablet,
  Users,
  Zap,
} from 'lucide-react';

import AdminLayout from '@/components/admin/AdminLayout';

/* =========================================================
   ADYANTA VISITOR ANALYTICS
   Brand palette: deep navy, warm gold, cool slate, white.
========================================================= */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api/v1'
).replace(/\/+$/, '');

const TOKEN_KEY = 'adyanta_auth_token';
const API_BASE = 'admin/visitor-analytics';

type AnalyticsStats = {
  total_visitors?: number;
  unique_visitors?: number;
  visitors?: number;
  total_sessions?: number;
  sessions?: number;
  total_page_views?: number;
  page_views?: number;
  total_events?: number;
  events?: number;
  total_conversions?: number;
  conversions?: number;
  average_duration_seconds?: number;
  avg_duration_seconds?: number;
  average_session_duration?: number;
  pages_per_session?: number;
  conversion_rate?: number;
  device_breakdown?: Array<Record<string, unknown>>;
  devices?: Array<Record<string, unknown>>;
  traffic_sources?: Array<Record<string, unknown>>;
  top_pages?: Array<Record<string, unknown>>;
  daily_stats?: Array<Record<string, unknown>>;
  daily?: Array<Record<string, unknown>>;
  [key: string]: unknown;
};

type AnalyticsSession = {
  id?: number | string;
  session_id?: string;
  visitor_id?: string;
  landing_page?: string;
  referrer_url?: string | null;
  device_type?: string | null;
  browser?: string | null;
  operating_system?: string | null;
  started_at?: string | null;
  last_activity_at?: string | null;
  duration_seconds?: number;
  page_views_count?: number;
  page_views?: number;
  events_count?: number;
  user?: { name?: string; email?: string } | null;
};

type AnalyticsPage = {
  page_path?: string;
  page_url?: string;
  page_title?: string | null;
  views?: number;
  total_views?: number;
  page_views_count?: number;
};

type AnalyticsEvent = {
  id?: number | string;
  event_name?: string;
  event_category?: string | null;
  is_conversion?: boolean | number;
  conversion_type?: string | null;
  occurred_at?: string | null;
  created_at?: string | null;
  session?: { visitor_id?: string; session_id?: string } | null;
};

type DashboardResponse = {
  data?: AnalyticsStats | unknown;
  stats?: AnalyticsStats;
  summary?: AnalyticsStats;
  [key: string]: unknown;
};

type AnalyticsData = {
  stats: AnalyticsStats;
  sessions: AnalyticsSession[];
  events: AnalyticsEvent[];
  pages: AnalyticsPage[];
};

type FetchResult = {
  data: AnalyticsData;
  errors: string[];
};

const EMPTY_DATA: AnalyticsData = {
  stats: {},
  sessions: [],
  events: [],
  pages: [],
};

const KPI_STYLES = [
  { accent: 'from-[#1D4ED8] to-[#2563EB]', glow: 'shadow-blue-900/10' },
  { accent: 'from-[#6654D9] to-[#8B5CF6]', glow: 'shadow-violet-900/10' },
  { accent: 'from-[#0F766E] to-[#14B8A6]', glow: 'shadow-teal-900/10' },
  { accent: 'from-[#B7791F] to-[#EAB308]', glow: 'shadow-amber-900/10' },
  { accent: 'from-[#BE123C] to-[#F43F5E]', glow: 'shadow-rose-900/10' },
];

/* =========================================================
   API HELPERS
========================================================= */

function getAuthToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

async function apiGet<T>(endpoint: string, signal: AbortSignal): Promise<T> {
  const token = getAuthToken();

  if (!token) {
    throw new Error('Login token nahi mila. Admin account se dobara login karein.');
  }

  const path = endpoint.replace(/^\/+/, '');
  const response = await fetch(`${API_BASE_URL}/${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    credentials: 'same-origin',
    signal,
  });

  const contentType = response.headers.get('content-type') || '';
  let body: unknown;

  if (contentType.includes('application/json')) {
    body = await response.json();
  } else {
    body = { message: (await response.text()) || 'Unexpected server response.' };
  }

  if (response.status === 401) {
    throw new Error('Session expire ho gaya hai. Admin panel mein dobara login karein.');
  }

  if (response.status === 403) {
    throw new Error('Is analytics report ko dekhne ki permission nahi hai.');
  }

  if (!response.ok) {
    const record = asRecord(body);
    throw new Error(
      typeof record.message === 'string'
        ? record.message
        : `Request failed with status ${response.status}.`,
    );
  }

  return body as T;
}

/* =========================================================
   RESPONSE NORMALIZATION
========================================================= */

function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? value as T[] : [];
}

function asNumber(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function firstDefined(record: Record<string, unknown>, keys: string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key];
  }
  return undefined;
}

function getRows<T>(response: unknown): T[] {
  if (Array.isArray(response)) return response as T[];

  const root = asRecord(response);
  if (Array.isArray(root.data)) return root.data as T[];

  const nested = asRecord(root.data);
  if (Array.isArray(nested.data)) return nested.data as T[];

  for (const key of ['sessions', 'events', 'pages', 'items', 'results']) {
    if (Array.isArray(root[key])) return root[key] as T[];
    if (Array.isArray(nested[key])) return nested[key] as T[];
  }

  return [];
}

function getStats(response: DashboardResponse): AnalyticsStats {
  const root = asRecord(response);
  const data = asRecord(root.data);
  const candidates = [
    asRecord(root.stats),
    asRecord(root.summary),
    asRecord(data.stats),
    asRecord(data.summary),
    data,
    root,
  ];

  for (const candidate of candidates) {
    if (
      'unique_visitors' in candidate ||
      'total_visitors' in candidate ||
      'total_sessions' in candidate ||
      'page_views' in candidate ||
      'total_page_views' in candidate
    ) {
      return candidate as AnalyticsStats;
    }
  }

  return {};
}

function normalizeAnalyticsData(
  statsResponse: DashboardResponse,
  sessionsResponse: unknown,
  eventsResponse: unknown,
  pagesResponse: unknown,
): AnalyticsData {
  return {
    stats: getStats(statsResponse),
    sessions: getRows<AnalyticsSession>(sessionsResponse),
    events: getRows<AnalyticsEvent>(eventsResponse),
    pages: getRows<AnalyticsPage>(pagesResponse),
  };
}

async function fetchAnalytics(
  signal: AbortSignal,
  queryString: string,
  previousData: AnalyticsData,
): Promise<FetchResult> {
  const endpoints = [
    `${API_BASE}/stats${queryString}`,
    `${API_BASE}/sessions${queryString}`,
    `${API_BASE}/events${queryString}`,
    `${API_BASE}/pages${queryString}`,
  ];

  const results = await Promise.allSettled(
    endpoints.map((endpoint) => apiGet<unknown>(endpoint, signal)),
  );

  if (signal.aborted) {
    throw new DOMException('Request was aborted.', 'AbortError');
  }

  const errors: string[] = [];
  const [statsResult, sessionsResult, eventsResult, pagesResult] = results;

  const statsResponse = statsResult.status === 'fulfilled'
    ? statsResult.value as DashboardResponse
    : null;
  const sessionsResponse = sessionsResult.status === 'fulfilled'
    ? sessionsResult.value
    : null;
  const eventsResponse = eventsResult.status === 'fulfilled'
    ? eventsResult.value
    : null;
  const pagesResponse = pagesResult.status === 'fulfilled'
    ? pagesResult.value
    : null;

  results.forEach((result, index) => {
    if (result.status === 'rejected') {
      const labels = ['Stats', 'Sessions', 'Events', 'Pages'];
      const message = result.reason instanceof Error
        ? result.reason.message
        : 'Unable to load data.';
      errors.push(`${labels[index]}: ${message}`);
    }
  });

  if (results.every((result) => result.status === 'rejected')) {
    throw new Error(errors.join(' '));
  }

  const normalized = normalizeAnalyticsData(
    statsResponse || {},
    sessionsResponse || {},
    eventsResponse || {},
    pagesResponse || {},
  );

  return {
    data: {
      stats: statsResult.status === 'fulfilled' ? normalized.stats : previousData.stats,
      sessions: sessionsResult.status === 'fulfilled' ? normalized.sessions : previousData.sessions,
      events: eventsResult.status === 'fulfilled' ? normalized.events : previousData.events,
      pages: pagesResult.status === 'fulfilled' ? normalized.pages : previousData.pages,
    },
    errors,
  };
}

/* =========================================================
   DISPLAY HELPERS
========================================================= */

function formatNumber(value: unknown): string {
  return new Intl.NumberFormat('en-IN').format(asNumber(value));
}

function formatDuration(value: unknown): string {
  const seconds = Math.max(0, Math.floor(asNumber(value)));

  if (seconds < 60) return `${seconds}s`;

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes < 60) {
    return remainingSeconds ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

function formatDate(value?: string | null, includeTime = true): string {
  if (!value) return '—';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date);
}

function formatPercent(value: unknown): string {
  return `${asNumber(value).toFixed(2)}%`;
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getMetric(stats: AnalyticsStats, keys: string[]): number {
  const record = stats as Record<string, unknown>;
  return asNumber(firstDefined(record, keys));
}

function getLabel(item: Record<string, unknown>): string {
  return String(firstDefined(item, [
    'label', 'name', 'device_type', 'source', 'utm_source',
    'page_path', 'path', 'date', 'day', 'event_name',
  ]) ?? 'Other');
}

function getValue(item: Record<string, unknown>): number {
  return asNumber(firstDefined(item, [
    'value', 'count', 'total', 'views', 'page_views',
    'sessions', 'visitors', 'total_views', 'conversions',
  ]));
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Analytics data load nahi ho saka.';
}

function DeviceIcon({ name }: { name: string }) {
  const normalized = name.toLowerCase();

  if (normalized.includes('mobile') || normalized.includes('phone')) {
    return <Smartphone className="h-5 w-5" />;
  }
  if (normalized.includes('tablet')) return <Tablet className="h-5 w-5" />;
  if (
    normalized.includes('desktop') ||
    normalized.includes('computer') ||
    normalized.includes('laptop')
  ) {
    return <Monitor className="h-5 w-5" />;
  }
  return <Globe2 className="h-5 w-5" />;
}

/* =========================================================
   REUSABLE UI PIECES
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  icon: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-100 text-[#936711] shadow-sm">
          {icon}
        </div>
        <div>
          {eyebrow && (
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">
              {eyebrow}
            </p>
          )}
          <h2 className="text-base font-bold tracking-tight text-[#102347]">{title}</h2>
          {description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[145px] flex-col items-center justify-center px-5 py-8 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        {icon}
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">{title}</p>
      <p className="mt-1 max-w-sm text-xs leading-5 text-slate-400">{description}</p>
    </div>
  );
}

function BreakdownList({
  items,
  emptyTitle,
  emptyDescription,
}: {
  items: Array<Record<string, unknown>>;
  emptyTitle: string;
  emptyDescription: string;
}) {
  const max = Math.max(1, ...items.map(getValue));

  if (!items.length) {
    return (
      <EmptyState
        icon={<BarChart3 className="h-5 w-5" />}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="space-y-5 p-5">
      {items.map((item, index) => {
        const label = getLabel(item);
        const value = getValue(item);
        const percentage = Math.max(0, Math.min(100, (value / max) * 100));

        return (
          <div key={`${label}-${index}`}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-semibold text-slate-700">{label}</span>
              <span className="shrink-0 font-bold tabular-nums text-[#102347]">
                {formatNumber(value)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#B88925] to-amber-400 transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DailyTrafficChart({ items }: { items: Array<Record<string, unknown>> }) {
  const chartItems = items.slice(-14);
  const max = Math.max(1, ...chartItems.map(getValue));

  if (!chartItems.length) {
    return (
      <EmptyState
        icon={<Activity className="h-5 w-5" />}
        title="No daily traffic data"
        description="Daily traffic will appear when the analytics API returns date-wise statistics."
      />
    );
  }

  return (
    <div className="p-5">
      <div className="flex h-56 items-end gap-2 border-b border-slate-200 pb-2">
        {chartItems.map((item, index) => {
          const value = getValue(item);
          const height = Math.max(4, (value / max) * 100);
          const label = getLabel(item);

          return (
            <div
              key={`${label}-${index}`}
              className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              title={`${label}: ${formatNumber(value)}`}
            >
              <span className="mb-1 hidden text-[10px] text-slate-500 group-hover:block">
                {formatNumber(value)}
              </span>
              <div
                className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-[#173D72] to-[#B88925] transition-opacity group-hover:opacity-80"
                style={{ height: `${height}%` }}
              />
              <span className="mt-2 w-full truncate text-center text-[10px] text-slate-500">
                {label.length > 10 ? label.slice(-5) : label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] text-slate-400">
        Daily values are displayed according to the analytics API response.
      </p>
    </div>
  );
}

function DataTable({
  headers,
  children,
  emptyTitle,
  emptyDescription,
  isEmpty,
}: {
  headers: string[];
  children: ReactNode;
  emptyTitle: string;
  emptyDescription: string;
  isEmpty: boolean;
}) {
  if (isEmpty) {
    return (
      <EmptyState
        icon={<FileText className="h-5 w-5" />}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="bg-[#F7F8FB] text-[10px] uppercase tracking-[0.14em] text-slate-500">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-5 py-3.5 font-bold">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}

/* =========================================================
   VISITOR ANALYTICS PAGE
========================================================= */

export function AdminVisitorAnalyticsPage() {
  const [dateRange, setDateRange] = useState('7');
  const [refreshKey, setRefreshKey] = useState(0);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(false);
  const dataRef = useRef<AnalyticsData>(EMPTY_DATA);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();

    if (dateRange !== 'all') {
      const days = Math.max(1, Number(dateRange) || 7);
      const end = new Date();
      const start = new Date(end);
      start.setDate(start.getDate() - (days - 1));

      params.set('start_date', formatLocalDate(start));
      params.set('end_date', formatLocalDate(end));
    }

    const query = params.toString();
    return query ? `?${query}` : '';
  }, [dateRange]);

  useEffect(() => {
    dataRef.current = analyticsData;
  }, [analyticsData]);

  const refreshAnalytics = useCallback(async () => {
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const currentRequestId = ++requestIdRef.current;

    const current = dataRef.current;
    const hasExistingData =
      Object.keys(current.stats).length > 0 ||
      current.sessions.length > 0 ||
      current.events.length > 0 ||
      current.pages.length > 0;

    if (hasExistingData) setRefreshing(true);
    else setLoading(true);

    setError('');

    try {
      const result = await fetchAnalytics(
        controller.signal,
        queryString,
        dataRef.current,
      );

      if (!mountedRef.current || currentRequestId !== requestIdRef.current) return;

      dataRef.current = result.data;
      setAnalyticsData(result.data);
      setError(result.errors.join(' '));
      setLastUpdated(new Date());
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      if (!mountedRef.current || currentRequestId !== requestIdRef.current) return;
      setError(getErrorMessage(err));
    } finally {
      if (mountedRef.current && currentRequestId === requestIdRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [queryString, refreshKey]);

  useEffect(() => {
    mountedRef.current = true;
    void refreshAnalytics();

    return () => {
      mountedRef.current = false;
      abortControllerRef.current?.abort();
    };
  }, [refreshAnalytics]);

  const stats = analyticsData.stats;

  const totalVisitors = getMetric(stats, [
    'unique_visitors', 'total_visitors', 'visitors',
  ]);
  const totalSessions = getMetric(stats, ['total_sessions', 'sessions']);
  const totalPageViews = getMetric(stats, [
    'total_page_views', 'page_views', 'total_pageviews', 'pageviews',
  ]);
  const totalEvents = getMetric(stats, ['total_events', 'events']);
  const totalConversions = getMetric(stats, ['total_conversions', 'conversions']);
  const averageDuration = getMetric(stats, [
    'average_duration_seconds', 'avg_duration_seconds', 'average_session_duration',
  ]);
  const pagesPerSession = getMetric(stats, ['pages_per_session']);
  const conversionRate = getMetric(stats, ['conversion_rate']);

  const deviceBreakdown = asArray<Record<string, unknown>>(
    Array.isArray(stats.device_breakdown) ? stats.device_breakdown : stats.devices,
  );

  const trafficSources = asArray<Record<string, unknown>>(stats.traffic_sources);

  const topPages = useMemo<Array<Record<string, unknown>>>(() => {
    if (Array.isArray(stats.top_pages) && stats.top_pages.length > 0) {
      return stats.top_pages as Array<Record<string, unknown>>;
    }

    return analyticsData.pages.map((page): Record<string, unknown> => ({
      page_path: page.page_path ?? page.page_url ?? 'Unknown',
      page_url: page.page_url,
      path: page.page_path,
      page_title: page.page_title,
      views: page.views ?? page.total_views ?? page.page_views_count ?? 0,
    }));
  }, [stats.top_pages, analyticsData.pages]);

  const dailyStats = asArray<Record<string, unknown>>(
    Array.isArray(stats.daily_stats) ? stats.daily_stats : stats.daily,
  );

  const sessionRows = analyticsData.sessions.slice(0, 10);
  const eventRows = analyticsData.events.slice(0, 10);

  const kpiCards = [
    {
      label: 'Unique Visitors',
      value: totalVisitors,
      hint: 'Reported unique visitors',
      icon: <Users className="h-5 w-5" />,
      trend: 'Audience reach',
    },
    {
      label: 'Total Sessions',
      value: totalSessions,
      hint: 'Website visit sessions',
      icon: <Activity className="h-5 w-5" />,
      trend: 'Visit activity',
    },
    {
      label: 'Page Views',
      value: totalPageViews,
      hint: 'Total pages opened',
      icon: <Eye className="h-5 w-5" />,
      trend: 'Content views',
    },
    {
      label: 'Conversions',
      value: totalConversions,
      hint: 'Tracked conversion events',
      icon: <CheckCircle2 className="h-5 w-5" />,
      trend: 'Business outcomes',
    },
    {
      label: 'Total Events',
      value: totalEvents,
      hint: 'Tracked visitor interactions',
      icon: <Zap className="h-5 w-5" />,
      trend: 'Engagement',
    },
  ];

  return (
    <AdminLayout>
      <div className="min-h-full rounded-[28px] bg-[#F3F5F9] p-3 sm:p-5 lg:p-7">
        <div className="mx-auto max-w-[1600px] space-y-6">
          {/* Brand hero */}
          <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] p-5 text-white shadow-xl shadow-[#071A3D]/15 sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-2 -top-10 -z-10 h-52 w-52 rounded-full border border-amber-300/20" />
            <div className="pointer-events-none absolute bottom-[-110px] right-[20%] -z-10 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                  <BarChart3 className="h-3.5 w-3.5" />
                  ADYANTA · VISITOR INTELLIGENCE
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-300 shadow-inner">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      Visitor Analytics
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/75">
                      Website traffic, visitor behaviour aur engagement ko ek jagah se monitor karein.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-blue-100/70">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${error ? 'bg-amber-300' : 'bg-emerald-400'} shadow-[0_0_10px_currentColor]`} />
                    {error ? 'Partial data / connection issue' : 'Analytics monitoring active'}
                  </span>
                  {lastUpdated && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" />
                      Updated {formatDate(lastUpdated.toISOString())}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs font-medium text-blue-50 backdrop-blur-sm">
                  <CalendarDays className="h-3.5 w-3.5 text-amber-200" />
                  Date range
                  <select
                    value={dateRange}
                    onChange={(event) => setDateRange(event.target.value)}
                    aria-label="Analytics date range"
                    className="max-w-[125px] bg-transparent font-semibold text-white outline-none [color-scheme:dark]"
                  >
                    <option value="7" className="text-slate-900">Last 7 days</option>
                    <option value="30" className="text-slate-900">Last 30 days</option>
                    <option value="90" className="text-slate-900">Last 90 days</option>
                    <option value="all" className="text-slate-900">All time</option>
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => setRefreshKey((key) => key + 1)}
                  disabled={loading || refreshing}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 px-4 py-2.5 text-xs font-bold text-[#071A3D] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:from-amber-200 hover:to-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${loading || refreshing ? 'animate-spin' : ''}`} />
                  {refreshing ? 'Refreshing...' : loading ? 'Loading...' : 'Refresh data'}
                </button>
              </div>
            </div>
          </header>

          {/* Error state */}
          {error && (
            <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-2 text-rose-600 shadow-sm">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-rose-900">Analytics data load nahi ho saka.</p>
                  <p className="mt-1 break-words text-xs leading-5 text-rose-700">{error}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRefreshKey((key) => key + 1)}
                disabled={loading || refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Try again
              </button>
            </div>
          )}

          {/* KPI summary */}
          <section aria-label="Visitor analytics statistics">
            <div className="mb-3 flex items-end justify-between gap-3 px-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B88925]">
                  Performance snapshot
                </p>
                <h2 className="mt-1 text-lg font-bold tracking-tight text-[#102347]">
                  Website at a glance
                </h2>
              </div>
              {refreshing && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                  Syncing
                </span>
              )}
            </div>

            {loading ? (
              <div className="flex min-h-[190px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <LoaderCircle className="h-8 w-8 animate-spin text-[#B88925]" />
                <p className="mt-3 text-sm font-semibold text-[#102347]">Analytics load ho raha hai...</p>
                <p className="mt-1 text-xs text-slate-400">Visitor statistics aur activity fetch ho rahi hai.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-5">
                {kpiCards.map((card, index) => (
                  <article
                    key={card.label}
                    className={`group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-lg ${KPI_STYLES[index].glow} transition duration-200 hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${KPI_STYLES[index].accent}`} />
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">{card.label}</p>
                        <p className="mt-3 text-3xl font-bold tracking-tight text-[#102347]">
                          {formatNumber(card.value)}
                        </p>
                      </div>
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${KPI_STYLES[index].accent} text-white shadow-lg ${KPI_STYLES[index].glow}`}>
                        {card.icon}
                      </div>
                    </div>
                    <p className="mt-3 text-[11px] text-slate-500">{card.hint}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{card.trend}</span>
                      <span className="text-[10px] font-bold text-[#B88925]">LIVE DATA</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {!loading && (
            <>
              {/* Secondary metrics */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Engagement metrics">
                {[
                  { label: 'Average Session', value: formatDuration(averageDuration), detail: 'Time spent per session', icon: <Clock3 className="h-5 w-5" /> },
                  { label: 'Pages / Session', value: pagesPerSession.toFixed(2), detail: 'Average pages per visit', icon: <FileText className="h-5 w-5" /> },
                  { label: 'Conversion Rate', value: formatPercent(conversionRate), detail: 'Calculated by the backend', icon: <CheckCircle2 className="h-5 w-5" /> },
                ].map((metric) => (
                  <article key={metric.label} className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#9A701D]">
                      {metric.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">{metric.label}</p>
                      <p className="mt-1 text-2xl font-bold tracking-tight text-[#102347]">{metric.value}</p>
                      <p className="mt-1 text-[11px] text-slate-400">{metric.detail}</p>
                    </div>
                  </article>
                ))}
              </section>

              {/* Daily traffic and device analytics */}
              <section className="grid grid-cols-1 gap-5 xl:grid-cols-2" aria-label="Traffic and device analytics">
                <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">
                  <SectionHeading
                    eyebrow="Traffic overview"
                    title="Daily Traffic"
                    description="Daily visitor activity for the selected period"
                    icon={<Activity className="h-5 w-5" />}
                  />
                  <DailyTrafficChart items={dailyStats} />
                </article>

                <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">
                  <SectionHeading
                    eyebrow="Audience"
                    title="Device Analytics"
                    description="Visitor breakdown by device category"
                    icon={<Monitor className="h-5 w-5" />}
                    action={<span className="rounded-lg bg-[#071A3D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">Devices</span>}
                  />
                  {deviceBreakdown.length ? (
                    <div className="space-y-4 p-5">
                      {deviceBreakdown.map((device, index) => {
                        const label = getLabel(device);
                        const value = getValue(device);
                        const total = Math.max(1, deviceBreakdown.reduce((sum, item) => sum + getValue(item), 0));
                        const pct = Math.min(100, Math.max(0, asNumber(firstDefined(device, ['percentage', 'percent'])) || (value / total) * 100));

                        return (
                          <div key={`${label}-${index}`} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-amber-200 hover:bg-amber-50/30">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${index === 0 ? 'bg-blue-50 text-blue-700' : index === 1 ? 'bg-violet-50 text-violet-700' : 'bg-teal-50 text-teal-700'}`}>
                              <DeviceIcon name={label} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="mb-2 flex items-center justify-between gap-3">
                                <span className="truncate text-sm font-semibold text-slate-700">{label}</span>
                                <span className="shrink-0 text-xs text-slate-500">
                                  <strong className="text-[#102347]">{formatNumber(value)}</strong> · {pct.toFixed(1)}%
                                </span>
                              </div>
                              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full rounded-full bg-gradient-to-r from-[#173D72] to-[#B88925]" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <EmptyState icon={<Monitor className="h-5 w-5" />} title="Device data not available yet" description="Device categories will appear when returned by the analytics API." />
                  )}
                </article>
              </section>

              {/* Traffic sources */}
              <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]" aria-label="Traffic sources">
                <SectionHeading
                  eyebrow="Acquisition"
                  title="Traffic Sources"
                  description="Where your website visitors came from"
                  icon={<Globe2 className="h-5 w-5" />}
                  action={<span className="rounded-lg bg-[#071A3D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">Sources</span>}
                />
                <BreakdownList
                  items={trafficSources}
                  emptyTitle="Traffic source data not available yet"
                  emptyDescription="This panel will populate when the analytics API returns referral or source statistics."
                />
              </section>

              {/* Top pages */}
              <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]" aria-label="Top website pages">
                <SectionHeading
                  eyebrow="Content performance"
                  title="Top Pages"
                  description="Pages receiving the most attention on your website"
                  icon={<BarChart3 className="h-5 w-5" />}
                  action={<span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-[#8B6518]"><Eye className="h-3.5 w-3.5" /> {formatNumber(totalPageViews)} views</span>}
                />
                <DataTable
                  headers={['Page', 'Views']}
                  isEmpty={!topPages.length}
                  emptyTitle="No page data to display"
                  emptyDescription="Top pages will appear when the analytics response includes page-level statistics."
                >
                  {topPages.slice(0, 10).map((page, index) => (
                    <tr key={`${getLabel(page)}-${index}`} className="transition hover:bg-amber-50/30">
                      <td className="max-w-[500px] px-5 py-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-500">{index + 1}</span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#102347]">
                              {String(page.page_title ?? page.page_path ?? page.page_url ?? page.path ?? 'Unknown page')}
                            </p>
                            <p className="mt-1 truncate text-xs text-slate-400">
                              {String(page.page_path ?? page.page_url ?? page.path ?? '')}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right font-bold tabular-nums text-[#102347]">
                        {formatNumber(getValue(page))}
                      </td>
                    </tr>
                  ))}
                </DataTable>
              </section>

              {/* Recent sessions */}
              <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]" aria-label="Recent visitor sessions">
                <SectionHeading
                  eyebrow="Visitor activity"
                  title="Recent Sessions"
                  description="Latest visitor sessions returned by the API"
                  icon={<Users className="h-5 w-5" />}
                  action={<span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Latest 10</span>}
                />
                <DataTable
                  headers={['Visitor', 'Device', 'Landing Page', 'Page Views', 'Duration', 'Started At']}
                  isEmpty={!sessionRows.length}
                  emptyTitle="No visitor sessions yet"
                  emptyDescription="New visitor sessions will appear here when tracking data is available."
                >
                  {sessionRows.map((session, index) => (
                    <tr key={session.id ?? session.session_id ?? index} className="transition hover:bg-slate-50/80">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#102347]">
                          {session.user?.name ?? (session.visitor_id ? `Visitor ${session.visitor_id.slice(0, 8)}` : 'Anonymous')}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {session.session_id ? `${session.session_id.slice(0, 12)}...` : 'No session ID'}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        <span className="font-medium">{session.device_type ?? 'Unknown'}</span>
                        {session.browser && <p className="mt-1 text-[11px] text-slate-400">{session.browser}</p>}
                      </td>
                      <td className="max-w-[230px] break-all px-5 py-4 text-xs text-slate-600">{session.landing_page ?? '—'}</td>
                      <td className="px-5 py-4 tabular-nums text-slate-700">{formatNumber(session.page_views_count ?? session.page_views)}</td>
                      <td className="px-5 py-4 tabular-nums text-slate-700">{formatDuration(session.duration_seconds)}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">{formatDate(session.started_at)}</td>
                    </tr>
                  ))}
                </DataTable>
              </section>

              {/* Recent events */}
              <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]" aria-label="Recent analytics events">
                <SectionHeading
                  eyebrow="Engagement"
                  title="Recent Events"
                  description="Latest clicks, interactions and conversion events"
                  icon={<Zap className="h-5 w-5" />}
                  action={<span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Latest 10</span>}
                />
                <DataTable
                  headers={['Event', 'Category', 'Visitor', 'Conversion', 'Occurred At']}
                  isEmpty={!eventRows.length}
                  emptyTitle="No event records yet"
                  emptyDescription="Tracked clicks, interactions and conversions will appear here."
                >
                  {eventRows.map((event, index) => {
                    const isConversion = event.is_conversion === true || event.is_conversion === 1;

                    return (
                      <tr key={event.id ?? index} className="transition hover:bg-slate-50/80">
                        <td className="px-5 py-4 font-semibold text-[#102347]">{event.event_name ?? 'Unknown event'}</td>
                        <td className="px-5 py-4 text-slate-600">{event.event_category ?? '—'}</td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          {event.session?.visitor_id
                            ? event.session.visitor_id.slice(0, 12)
                            : event.session?.session_id
                              ? event.session.session_id.slice(0, 12)
                              : '—'}
                        </td>
                        <td className="px-5 py-4">
                          {isConversion ? (
                            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                              {event.conversion_type ?? 'Yes'}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">No</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                          {formatDate(event.occurred_at ?? event.created_at)}
                        </td>
                      </tr>
                    );
                  })}
                </DataTable>
              </section>
            </>
          )}

          <footer className="flex flex-col gap-2 px-1 pb-1 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium tracking-wide">ADYANTA TECHNOLOGIES · BUILD SMARTER. GROW FASTER.</p>
            <p className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {lastUpdated ? `Last synced ${formatDate(lastUpdated.toISOString())}` : 'Awaiting first sync'}
            </p>
          </footer>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminVisitorAnalyticsPage;