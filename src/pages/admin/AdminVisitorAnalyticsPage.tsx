import { useCallback, useEffect, useMemo, useState } from "react";

type AnalyticsStats = {
  total_visitors?: number;
  unique_visitors?: number;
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
  user?: {
    name?: string;
    email?: string;
  } | null;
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
  session?: {
    visitor_id?: string;
    session_id?: string;
  } | null;
};

type PaginatedResponse<T> = {
  data?: T[];
};

type DashboardResponse = {
  data?: AnalyticsStats;
  stats?: AnalyticsStats;
  summary?: AnalyticsStats;
  [key: string]: unknown;
};

const API_BASE = "/api/v1/admin/visitor-analytics";

const numberFormatter = new Intl.NumberFormat("en-IN");

function formatNumber(value: unknown): string {
  const number = Number(value ?? 0);
  return numberFormatter.format(Number.isFinite(number) ? number : 0);
}

function formatDuration(value: unknown): string {
  const seconds = Math.max(0, Math.floor(Number(value) || 0));

  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes < 60) {
    return remainingSeconds
      ? `${minutes}m ${remainingSeconds}s`
      : `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes
    ? `${hours}h ${remainingMinutes}m`
    : `${hours}h`;
}

function formatDate(value?: string | null): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPercent(value: unknown): string {
  const number = Number(value ?? 0);

  return `${Number.isFinite(number) ? number.toFixed(2) : "0.00"}%`;
}

function getRows<T>(response: unknown): T[] {
  if (Array.isArray(response)) {
    return response as T[];
  }

  if (!response || typeof response !== "object") {
    return [];
  }

  const result = response as Record<string, unknown>;

  if (Array.isArray(result.data)) {
    return result.data as T[];
  }

  if (result.data && typeof result.data === "object") {
    const nested = result.data as Record<string, unknown>;

    if (Array.isArray(nested.data)) {
      return nested.data as T[];
    }
  }

  if (Array.isArray(result.sessions)) {
    return result.sessions as T[];
  }

  if (Array.isArray(result.events)) {
    return result.events as T[];
  }

  if (Array.isArray(result.pages)) {
    return result.pages as T[];
  }

  return [];
}

function getStats(response: DashboardResponse): AnalyticsStats {
  const candidates = [
    response.data,
    response.stats,
    response.summary,
  ];

  for (const candidate of candidates) {
    if (candidate && typeof candidate === "object") {
      const value = candidate as AnalyticsStats;

      if (
        "unique_visitors" in value ||
        "total_sessions" in value ||
        "page_views" in value ||
        "total_page_views" in value
      ) {
        return value;
      }
    }
  }

  return response as AnalyticsStats;
}

function getMetric(
  stats: AnalyticsStats,
  keys: string[],
): number {
  for (const key of keys) {
    const value = stats[key];

    if (value !== undefined && value !== null) {
      const parsed = Number(value);

      if (Number.isFinite(parsed)) return parsed;
    }
  }

  return 0;
}

function getLabel(item: Record<string, unknown>): string {
  const value =
    item.label ??
    item.name ??
    item.device_type ??
    item.source ??
    item.utm_source ??
    item.page_path ??
    item.path ??
    item.date ??
    item.day ??
    item.event_name ??
    "Other";

  return String(value);
}

function getValue(item: Record<string, unknown>): number {
  const candidates = [
    item.value,
    item.count,
    item.total,
    item.views,
    item.page_views,
    item.sessions,
    item.visitors,
    item.total_views,
    item.conversions,
  ];

  for (const candidate of candidates) {
    if (candidate !== undefined && candidate !== null) {
      const value = Number(candidate);

      if (Number.isFinite(value)) return value;
    }
  }

  return 0;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;

  return "Analytics data load nahi ho saka.";
}

function getToken(): string | null {
  try {
    return localStorage.getItem("adyanta_auth_token");
  } catch {
    return null;
  }
}

async function apiGet<T>(
  endpoint: string,
  signal: AbortSignal,
): Promise<T> {
  const token = getToken();

  if (!token) {
    throw new Error(
      "Login token nahi mila. Admin account se dobara login karo.",
    );
  }

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    credentials: "same-origin",
    signal,
  });

  if (response.status === 401) {
    throw new Error(
      "Session expire ho gaya hai. Admin panel mein dobara login karo.",
    );
  }

  if (response.status === 403) {
    throw new Error(
      "Is analytics report ko dekhne ki permission nahi hai.",
    );
  }

  if (!response.ok) {
    let message = `Request fail hui (${response.status}).`;

    try {
      const body = await response.json();

      if (typeof body.message === "string") {
        message = body.message;
      }
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return (await response.json()) as T;
}

function StatCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-2 text-xs text-slate-500">{detail}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl">
          {icon}
        </div>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>

      {children}
    </section>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}

function BreakdownList({
  items,
  emptyMessage,
}: {
  items: Array<Record<string, unknown>>;
  emptyMessage: string;
}) {
  const max = Math.max(1, ...items.map(getValue));

  if (!items.length) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div className="space-y-5">
      {items.map((item, index) => {
        const label = getLabel(item);
        const value = getValue(item);
        const percentage = Math.max(
          0,
          Math.min(100, (value / max) * 100),
        );

        return (
          <div key={`${label}-${index}`}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-medium text-slate-700">
                {label}
              </span>

              <span className="shrink-0 font-semibold text-slate-900">
                {formatNumber(value)}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DailyTrafficChart({
  items,
}: {
  items: Array<Record<string, unknown>>;
}) {
  const chartItems = items.slice(-14);
  const max = Math.max(1, ...chartItems.map(getValue));

  if (!chartItems.length) {
    return (
      <EmptyState message="Is date range ke liye daily traffic data available nahi hai." />
    );
  }

  return (
    <div className="w-full">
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
              <span className="mb-1 hidden text-xs text-slate-500 group-hover:block">
                {formatNumber(value)}
              </span>

              <div
                className="w-full max-w-8 rounded-t-md bg-indigo-500 transition-colors hover:bg-indigo-700"
                style={{ height: `${height}%` }}
              />

              <span className="mt-2 w-full truncate text-center text-[10px] text-slate-500">
                {label.length > 10 ? label.slice(-5) : label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Daily values backend ke response ke according dikhaye gaye hain.
      </p>
    </div>
  );
}

function DataTable({
  headers,
  children,
  empty,
  isEmpty,
}: {
  headers: string[];
  children: React.ReactNode;
  empty: string;
  isEmpty: boolean;
}) {
  if (isEmpty) {
    return <EmptyState message={empty} />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            {headers.map((header) => (
              <th key={header} className="px-3 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}

export default function AdminVisitorAnalyticsPage() {
  const [dateRange, setDateRange] = useState("7");
  const [stats, setStats] = useState<AnalyticsStats>({});
  const [sessions, setSessions] = useState<AnalyticsSession[]>([]);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [pages, setPages] = useState<AnalyticsPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();

    if (dateRange !== "all") {
      const days = Math.max(1, Number(dateRange) || 7);
      const start = new Date();

      start.setDate(start.getDate() - (days - 1));
      start.setHours(0, 0, 0, 0);

      params.set("start_date", start.toISOString().slice(0, 10));
      params.set("end_date", new Date().toISOString().slice(0, 10));
    }

    const query = params.toString();

    return query ? `?${query}` : "";
  }, [dateRange]);

  const loadAnalytics = useCallback(async () => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    try {
      const [
        statsResponse,
        sessionsResponse,
        eventsResponse,
        pagesResponse,
      ] = await Promise.all([
        apiGet<DashboardResponse>(
          `${API_BASE}/stats${queryString}`,
          controller.signal,
        ),
        apiGet<PaginatedResponse<AnalyticsSession>>(
          `${API_BASE}/sessions${queryString}`,
          controller.signal,
        ),
        apiGet<PaginatedResponse<AnalyticsEvent>>(
          `${API_BASE}/events${queryString}`,
          controller.signal,
        ),
        apiGet<PaginatedResponse<AnalyticsPage>>(
          `${API_BASE}/pages${queryString}`,
          controller.signal,
        ),
      ]);

      setStats(getStats(statsResponse));
      setSessions(getRows<AnalyticsSession>(sessionsResponse));
      setEvents(getRows<AnalyticsEvent>(eventsResponse));
      setPages(getRows<AnalyticsPage>(pagesResponse));
      setLastUpdated(new Date());
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }

      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }

    return () => controller.abort();
  }, [queryString]);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");

      try {
        const [
          statsResponse,
          sessionsResponse,
          eventsResponse,
          pagesResponse,
        ] = await Promise.all([
          apiGet<DashboardResponse>(
            `${API_BASE}/stats${queryString}`,
            controller.signal,
          ),
          apiGet<PaginatedResponse<AnalyticsSession>>(
            `${API_BASE}/sessions${queryString}`,
            controller.signal,
          ),
          apiGet<PaginatedResponse<AnalyticsEvent>>(
            `${API_BASE}/events${queryString}`,
            controller.signal,
          ),
          apiGet<PaginatedResponse<AnalyticsPage>>(
            `${API_BASE}/pages${queryString}`,
            controller.signal,
          ),
        ]);

        setStats(getStats(statsResponse));
        setSessions(getRows<AnalyticsSession>(sessionsResponse));
        setEvents(getRows<AnalyticsEvent>(eventsResponse));
        setPages(getRows<AnalyticsPage>(pagesResponse));
        setLastUpdated(new Date());
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [queryString]);

  const totalVisitors = getMetric(stats, [
    "unique_visitors",
    "total_visitors",
    "visitors",
  ]);

  const totalSessions = getMetric(stats, [
    "total_sessions",
    "sessions",
  ]);

  const totalPageViews = getMetric(stats, [
    "total_page_views",
    "page_views",
  ]);

  const totalEvents = getMetric(stats, [
    "total_events",
    "events",
  ]);

  const totalConversions = getMetric(stats, [
    "total_conversions",
    "conversions",
  ]);

  const averageDuration = getMetric(stats, [
    "average_duration_seconds",
    "avg_duration_seconds",
    "average_session_duration",
  ]);

  const pagesPerSession = getMetric(stats, ["pages_per_session"]);

  const conversionRate = getMetric(stats, ["conversion_rate"]);

  const deviceBreakdown = (
    stats.device_breakdown ?? stats.devices ?? []
  ) as Array<Record<string, unknown>>;

  const trafficSources = (
    stats.traffic_sources ?? []
  ) as Array<Record<string, unknown>>;

  const topPages = (
    stats.top_pages?.length
      ? stats.top_pages
      : pages.map((page) => ({
          page_path: page.page_path ?? page.page_url ?? "Unknown",
          views:
            page.views ??
            page.total_views ??
            page.page_views_count ??
            0,
        }))
  ) as Array<Record<string, unknown>>;

  const dailyStats = (
    stats.daily_stats ?? stats.daily ?? []
  ) as Array<Record<string, unknown>>;

  const sessionRows = sessions.slice(0, 10);
  const eventRows = events.slice(0, 10);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-600">
              ADMIN ANALYTICS
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Visitor Analytics
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Website traffic, visitor behaviour aur engagement report.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={dateRange}
              onChange={(event) => setDateRange(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              aria-label="Analytics date range"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="all">All time</option>
            </select>

            <button
              type="button"
              onClick={() => void loadAnalytics()}
              disabled={loading}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>
        </div>

        {lastUpdated && !loading && !error && (
          <p className="text-xs text-slate-500">
            Last updated: {lastUpdated.toLocaleTimeString("en-IN")}
          </p>
        )}

        {/* Error state */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <p className="font-semibold text-red-800">
              Analytics load nahi ho saka
            </p>

            <p className="mt-1 text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => void loadAnalytics()}
              className="mt-3 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-800 hover:bg-red-100"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div
            role="status"
            className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500"
          >
            Analytics data load ho raha hai...
          </div>
        )}

        {/* Main metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Unique Visitors"
            value={formatNumber(totalVisitors)}
            detail="Selected date range"
            icon="👥"
          />

          <StatCard
            label="Total Sessions"
            value={formatNumber(totalSessions)}
            detail="Visitor visits"
            icon="🧭"
          />

          <StatCard
            label="Page Views"
            value={formatNumber(totalPageViews)}
            detail="Pages opened"
            icon="📄"
          />

          <StatCard
            label="Conversions"
            value={formatNumber(totalConversions)}
            detail="Tracked conversion events"
            icon="🎯"
          />

          <StatCard
            label="Total Events"
            value={formatNumber(totalEvents)}
            detail="Tracked interactions"
            icon="⚡"
          />

          <StatCard
            label="Average Session"
            value={formatDuration(averageDuration)}
            detail="Time spent per session"
            icon="⏱️"
          />

          <StatCard
            label="Pages / Session"
            value={pagesPerSession.toFixed(2)}
            detail="Average pages per visit"
            icon="📚"
          />

          <StatCard
            label="Conversion Rate"
            value={formatPercent(conversionRate)}
            detail="As calculated by the backend"
            icon="📈"
          />
        </div>

        {/* Traffic chart and devices */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <SectionCard
              title="Daily Traffic"
              subtitle="Daily analytics values returned by the API"
            >
              <DailyTrafficChart items={dailyStats} />
            </SectionCard>
          </div>

          <SectionCard
            title="Devices"
            subtitle="Breakdown by visitor device type"
          >
            <BreakdownList
              items={deviceBreakdown}
              emptyMessage="Device breakdown abhi available nahi hai."
            />
          </SectionCard>
        </div>

        {/* Traffic sources */}
        <SectionCard
          title="Traffic Sources"
          subtitle="Where your website visitors came from"
        >
          <BreakdownList
            items={trafficSources}
            emptyMessage="Traffic source data abhi available nahi hai."
          />
        </SectionCard>

        {/* Top pages */}
        <SectionCard
          title="Top Pages"
          subtitle="Most visited website pages"
        >
          <DataTable
            headers={["Page", "Views"]}
            isEmpty={!topPages.length}
            empty="Top pages ka data abhi available nahi hai."
          >
            {topPages.slice(0, 10).map((page, index) => (
              <tr
                key={`${getLabel(page)}-${index}`}
                className="hover:bg-slate-50"
              >
                <td className="max-w-[500px] break-all px-3 py-4">
                  <span className="font-medium text-slate-800">
                    {String(
                      page.page_title ??
                        page.page_path ??
                        page.page_url ??
                        page.path ??
                        "Unknown page",
                    )}
                  </span>
                </td>

                <td className="px-3 py-4 font-semibold text-slate-900">
                  {formatNumber(getValue(page))}
                </td>
              </tr>
            ))}
          </DataTable>
        </SectionCard>

        {/* Recent sessions */}
        <SectionCard
          title="Recent Sessions"
          subtitle="Latest visitor sessions returned by the API"
        >
          <DataTable
            headers={[
              "Visitor",
              "Device",
              "Landing Page",
              "Page Views",
              "Duration",
              "Started At",
            ]}
            isEmpty={!sessionRows.length}
            empty="Abhi koi visitor session available nahi hai."
          >
            {sessionRows.map((session, index) => (
              <tr
                key={session.id ?? session.session_id ?? index}
                className="hover:bg-slate-50"
              >
                <td className="px-3 py-4">
                  <p className="font-medium text-slate-800">
                    {session.user?.name ??
                      (session.visitor_id
                        ? `Visitor ${session.visitor_id.slice(0, 8)}`
                        : "Anonymous")}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {session.session_id
                      ? `${session.session_id.slice(0, 12)}...`
                      : "No session ID"}
                  </p>
                </td>

                <td className="px-3 py-4 text-slate-600">
                  {session.device_type ?? "Unknown"}

                  {session.browser && (
                    <p className="mt-1 text-xs text-slate-500">
                      {session.browser}
                    </p>
                  )}
                </td>

                <td className="max-w-[220px] break-all px-3 py-4 text-slate-600">
                  {session.landing_page ?? "—"}
                </td>

                <td className="px-3 py-4 text-slate-700">
                  {formatNumber(
                    session.page_views_count ?? session.page_views,
                  )}
                </td>

                <td className="px-3 py-4 text-slate-700">
                  {formatDuration(session.duration_seconds)}
                </td>

                <td className="whitespace-nowrap px-3 py-4 text-slate-600">
                  {formatDate(session.started_at)}
                </td>
              </tr>
            ))}
          </DataTable>
        </SectionCard>

        {/* Recent events */}
        <SectionCard
          title="Recent Events"
          subtitle="Latest clicks, interactions and conversion events"
        >
          <DataTable
            headers={[
              "Event",
              "Category",
              "Visitor",
              "Conversion",
              "Occurred At",
            ]}
            isEmpty={!eventRows.length}
            empty="Abhi koi event record available nahi hai."
          >
            {eventRows.map((event, index) => (
              <tr
                key={event.id ?? index}
                className="hover:bg-slate-50"
              >
                <td className="px-3 py-4 font-medium text-slate-800">
                  {event.event_name ?? "Unknown event"}
                </td>

                <td className="px-3 py-4 text-slate-600">
                  {event.event_category ?? "—"}
                </td>

                <td className="px-3 py-4 text-slate-600">
                  {event.session?.visitor_id
                    ? event.session.visitor_id.slice(0, 12)
                    : event.session?.session_id
                      ? event.session.session_id.slice(0, 12)
                      : "—"}
                </td>

                <td className="px-3 py-4">
                  {Boolean(event.is_conversion) ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {event.conversion_type ?? "Yes"}
                    </span>
                  ) : (
                    <span className="text-slate-500">No</span>
                  )}
                </td>

                <td className="whitespace-nowrap px-3 py-4 text-slate-600">
                  {formatDate(event.occurred_at ?? event.created_at)}
                </td>
              </tr>
            ))}
          </DataTable>
        </SectionCard>

        <footer className="pb-4 text-center text-xs text-slate-400">
          Visitor Analytics · Data provided by your Laravel API
        </footer>
      </div>
    </main>
  );
}