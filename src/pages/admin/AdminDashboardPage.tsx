
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Eye,
  FileText,
  Globe2,
  LayoutDashboard,
  LoaderCircle,
  Mail,
  MessageSquare,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Tablet,
  Users,
  X,
  CalendarDays,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

import AdminLayout from '@/components/admin/AdminLayout';

/* =========================================================
   ADYANTA ADMIN DASHBOARD
   Brand palette: deep navy, warm gold, cool slate, white.
========================================================= */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api/v1'
).replace(/\/+$/, '');

const TOKEN_KEY = 'adyanta_auth_token';
const REFRESH_INTERVAL = 30_000;
const LEADS_PAGE_SIZE = 10;

/* =========================================================
   TYPES
========================================================= */

type TrafficSource = {
  name: string;
  visitors: number;
  pageviews?: number;
  percentage: number;
};

type DeviceStat = {
  name: string;
  count: number;
  percentage: number;
};

type TopPage = {
  path: string;
  title: string;
  pageviews: number;
  visitors?: number;
};

type AnalyticsStats = {
  totalPageviews: number;
  totalVisitors: number;
  totalSessions: number;
  totalEvents: number;
  totalConversions: number;
  referrals: TrafficSource[];
  deviceTypes: DeviceStat[];
  topPages: TopPage[];
  period?: string;
};

type Lead = {
  id: number | string;
  name?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  company?: string;
  subject?: string;
  message?: string;
  requirement?: string;
  service?: string;
  status?: string;
  source?: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
};

type DashboardData = {
  analytics: AnalyticsStats;
  leads: Lead[];
};

type ApiResponse<T = unknown> = {
  success?: boolean;
  message?: string;
  data?: T;
  stats?: unknown;
  analytics?: unknown;
  leads?: unknown;
  [key: string]: unknown;
};

type LeadStatus =
  | 'all'
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'converted'
  | 'closed';

type MonthOption = {
  value: string;
  label: string;
};

const EMPTY_ANALYTICS: AnalyticsStats = {
  totalPageviews: 0,
  totalVisitors: 0,
  totalSessions: 0,
  totalEvents: 0,
  totalConversions: 0,
  referrals: [],
  deviceTypes: [],
  topPages: [],
};

const EMPTY_DASHBOARD: DashboardData = {
  analytics: EMPTY_ANALYTICS,
  leads: [],
};

const KPI_STYLES = [
  {
    accent: 'from-[#1D4ED8] to-[#2563EB]',
    soft: 'bg-blue-50 text-blue-700',
    glow: 'shadow-blue-900/10',
  },
  {
    accent: 'from-[#6654D9] to-[#8B5CF6]',
    soft: 'bg-violet-50 text-violet-700',
    glow: 'shadow-violet-900/10',
  },
  {
    accent: 'from-[#0F766E] to-[#14B8A6]',
    soft: 'bg-teal-50 text-teal-700',
    glow: 'shadow-teal-900/10',
  },
  {
    accent: 'from-[#B7791F] to-[#EAB308]',
    soft: 'bg-amber-50 text-amber-800',
    glow: 'shadow-amber-900/10',
  },
  {
    accent: 'from-[#BE123C] to-[#F43F5E]',
    soft: 'bg-rose-50 text-rose-700',
    glow: 'shadow-rose-900/10',
  },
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

async function apiGet<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  const token = getAuthToken();
  const path = endpoint.replace(/^\/+/, '');

  const response = await fetch(`${API_BASE_URL}/${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'same-origin',
    signal,
  });

  const contentType = response.headers.get('content-type') || '';

  let body: unknown;

  if (contentType.includes('application/json')) {
    body = await response.json();
  } else {
    body = {
      message:
        (await response.text()) || 'Unexpected server response.',
    };
  }

  if (!response.ok) {
    const record = asRecord(body);

    const message =
      typeof record.message === 'string'
        ? record.message
        : `Request failed with status ${response.status}.`;

    throw new Error(message);
  }

  return body as T;
}

/* =========================================================
   RESPONSE NORMALIZATION
========================================================= */

function asRecord(value: unknown): Record<string, unknown> {
  if (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  ) {
    return value as Record<string, unknown>;
  }

  return {};
}

function asArray<T = unknown>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function asNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value);

    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return 0;
}

function asString(
  value: unknown,
  fallback = '',
): string {
  return typeof value === 'string' ? value : fallback;
}

function firstDefined(
  record: Record<string, unknown>,
  keys: string[],
): unknown {
  for (const key of keys) {
    if (
      record[key] !== undefined &&
      record[key] !== null
    ) {
      return record[key];
    }
  }

  return undefined;
}

function resolveAnalyticsRecord(
  raw: unknown,
): Record<string, unknown> {
  const root = asRecord(raw);
  const data = asRecord(root.data);
  const stats = asRecord(root.stats);
  const analytics = asRecord(root.analytics);
  const dataStats = asRecord(data.stats);
  const dataAnalytics = asRecord(data.analytics);

  return {
    ...root,
    ...data,
    ...stats,
    ...analytics,
    ...dataStats,
    ...dataAnalytics,
  };
}

function normalizeTrafficSources(
  value: unknown,
): TrafficSource[] {
  const values = asArray(value).map((item) => {
    const row = asRecord(item);

    return {
      name: asString(
        firstDefined(row, [
          'name',
          'source',
          'referrer',
          'label',
          'utm_source',
        ]),
        'Direct',
      ),
      visitors: asNumber(
        firstDefined(row, [
          'visitors',
          'visitor_count',
          'sessions',
          'count',
          'total',
        ]),
      ),
      pageviews: asNumber(
        firstDefined(row, [
          'pageviews',
          'page_views',
          'views',
        ]),
      ),
      percentage: asNumber(
        firstDefined(row, [
          'percentage',
          'percent',
          'share',
        ]),
      ),
    };
  });

  const total = values.reduce(
    (sum, row) => sum + row.visitors,
    0,
  );

  return values.map((row) => ({
    ...row,
    percentage:
      row.percentage > 0
        ? row.percentage
        : total > 0
          ? Math.round((row.visitors / total) * 100)
          : 0,
  }));
}

function normalizeDevices(
  value: unknown,
): DeviceStat[] {
  const values = asArray(value).map((item) => {
    const row = asRecord(item);

    return {
      name: asString(
        firstDefined(row, [
          'name',
          'device',
          'device_type',
          'label',
          'type',
        ]),
        'Unknown',
      ),
      count: asNumber(
        firstDefined(row, [
          'count',
          'visitors',
          'sessions',
          'total',
          'value',
        ]),
      ),
      percentage: asNumber(
        firstDefined(row, [
          'percentage',
          'percent',
        ]),
      ),
    };
  });

  const total = values.reduce(
    (sum, row) => sum + row.count,
    0,
  );

  const percentageTotal = values.reduce(
    (sum, row) => sum + row.percentage,
    0,
  );

  const hasPercentages =
    percentageTotal >= 99 &&
    percentageTotal <= 101;

  return values.map((row) => ({
    ...row,
    percentage: hasPercentages
      ? row.percentage
      : total > 0
        ? Math.round((row.count / total) * 100)
        : 0,
  }));
}

function normalizeTopPages(
  value: unknown,
): TopPage[] {
  return asArray(value).map((item) => {
    const row = asRecord(item);

    const path = asString(
      firstDefined(row, [
        'path',
        'page_path',
        'url',
        'page_url',
      ]),
      '/',
    );

    return {
      path,
      title: asString(
        firstDefined(row, [
          'title',
          'page_title',
          'name',
        ]),
        path,
      ),
      pageviews: asNumber(
        firstDefined(row, [
          'pageviews',
          'page_views',
          'views',
          'count',
          'total',
        ]),
      ),
      visitors: asNumber(
        firstDefined(row, [
          'visitors',
          'visitor_count',
          'unique_visitors',
        ]),
      ),
    };
  });
}

function normalizeAnalytics(
  raw: unknown,
): AnalyticsStats {
  const stats = resolveAnalyticsRecord(raw);

  const referrals = normalizeTrafficSources(
    firstDefined(stats, [
      'referrals',
      'trafficSources',
      'traffic_sources',
      'sources',
      'referrers',
    ]),
  );

  const deviceTypes = normalizeDevices(
    firstDefined(stats, [
      'deviceTypes',
      'device_types',
      'devices',
    ]),
  );

  const topPages = normalizeTopPages(
    firstDefined(stats, [
      'topPages',
      'top_pages',
      'popularPages',
      'popular_pages',
      'pages',
    ]),
  );

  return {
    totalPageviews: asNumber(
      firstDefined(stats, [
        'totalPageviews',
        'total_pageviews',
        'pageviews',
        'page_views',
        'total_page_views',
      ]),
    ),

    totalVisitors: asNumber(
      firstDefined(stats, [
        'totalVisitors',
        'total_visitors',
        'unique_visitors',
        'visitors',
      ]),
    ),

    totalSessions: asNumber(
      firstDefined(stats, [
        'totalSessions',
        'total_sessions',
        'sessions',
      ]),
    ),

    totalEvents: asNumber(
      firstDefined(stats, [
        'totalEvents',
        'total_events',
        'events',
      ]),
    ),

    totalConversions: asNumber(
      firstDefined(stats, [
        'totalConversions',
        'total_conversions',
        'conversions',
      ]),
    ),

    referrals,
    deviceTypes,
    topPages,
    period: asString(stats.period),
  };
}

/*
 * Supports:
 * 1. { data: [...] }
 * 2. { leads: [...] }
 * 3. { data: { leads: [...] } }
 * 4. Laravel paginator: { data: { data: [...] } }
 */

function normalizeLeads(raw: unknown): Lead[] {
  const root = asRecord(raw);
  const data = root.data;

  if (Array.isArray(data)) {
    return data as Lead[];
  }

  const nested = asRecord(data);

  // Laravel paginator response.
  if (Array.isArray(nested.data)) {
    return nested.data as Lead[];
  }

  const rootLeads = firstDefined(root, [
    'leads',
    'items',
    'results',
  ]);

  if (Array.isArray(rootLeads)) {
    return rootLeads as Lead[];
  }

  const dataLeads = firstDefined(nested, [
    'leads',
    'items',
    'results',
  ]);

  if (Array.isArray(dataLeads)) {
    return dataLeads as Lead[];
  }

  return [];
}

/* =========================================================
   DASHBOARD DATA FETCHING
========================================================= */

type DashboardFetchResult = {
  data: DashboardData;
  errors: string[];
};

async function fetchDashboardData(
  signal?: AbortSignal,
  previousData: DashboardData = EMPTY_DASHBOARD,
): Promise<DashboardFetchResult> {
  const [analyticsResult, leadsResult] =
    await Promise.allSettled([
      apiGet<ApiResponse>(
        'admin/analytics/stats',
        signal,
      ),

      apiGet<ApiResponse>(
        'admin/leads',
        signal,
      ),
    ]);

  if (signal?.aborted) {
    throw new DOMException(
      'Request was aborted.',
      'AbortError',
    );
  }

  const errors: string[] = [];

  const analytics =
    analyticsResult.status === 'fulfilled'
      ? normalizeAnalytics(analyticsResult.value)
      : previousData.analytics;

  if (analyticsResult.status === 'rejected') {
    errors.push(
      `Analytics: ${
        analyticsResult.reason instanceof Error
          ? analyticsResult.reason.message
          : 'Unable to load analytics.'
      }`,
    );
  }

  const leads =
    leadsResult.status === 'fulfilled'
      ? normalizeLeads(leadsResult.value)
      : previousData.leads;

  if (leadsResult.status === 'rejected') {
    errors.push(
      `Leads: ${
        leadsResult.reason instanceof Error
          ? leadsResult.reason.message
          : 'Unable to load leads.'
      }`,
    );
  }

  if (
    analyticsResult.status === 'rejected' &&
    leadsResult.status === 'rejected'
  ) {
    throw new Error(errors.join(' '));
  }

  return {
    data: {
      analytics,
      leads,
    },
    errors,
  };
}

/* =========================================================
   DISPLAY HELPERS
========================================================= */

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(
    value || 0,
  );
}

function formatDate(
  value?: string,
  includeTime = false,
): string {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(includeTime
      ? {
          hour: '2-digit',
          minute: '2-digit',
        }
      : {}),
  }).format(date);
}

/* =========================================================
   MONTH FILTER HELPERS
========================================================= */

function getCurrentMonthKey(): string {
  const now = new Date();

  return `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, '0')}`;
}

function getMonthKey(value?: string): string {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1,
  ).padStart(2, '0')}`;
}

function getLeadMonthOptions(
  count = 12,
): MonthOption[] {
  const now = new Date();

  return Array.from(
    { length: count },
    (_, index) => {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - index,
        1,
      );

      const value = `${date.getFullYear()}-${String(
        date.getMonth() + 1,
      ).padStart(2, '0')}`;

      const label = new Intl.DateTimeFormat(
        'en-IN',
        {
          month: 'long',
          year: 'numeric',
        },
      ).format(date);

      return {
        value,
        label,
      };
    },
  );
}

/* =========================================================
   LEAD STATUS HELPERS
========================================================= */

function normalizeStatus(value?: string): string {
  return (value || 'new')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
}

function statusStyle(status: string): string {
  if (
    ['new', 'pending', 'unread'].includes(status)
  ) {
    return 'border-blue-200 bg-blue-50 text-blue-700';
  }

  if (
    ['contacted', 'in_progress'].includes(status)
  ) {
    return 'border-amber-200 bg-amber-50 text-amber-800';
  }

  if (status === 'qualified') {
    return 'border-violet-200 bg-violet-50 text-violet-700';
  }

  if (
    ['converted', 'won', 'completed'].includes(status)
  ) {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700';
  }

  if (
    ['closed', 'lost', 'rejected'].includes(status)
  ) {
    return 'border-slate-200 bg-slate-100 text-slate-600';
  }

  return 'border-slate-200 bg-slate-50 text-slate-600';
}

function statusLabel(status: string): string {
  return (
    status
      .split('_')
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1),
      )
      .join(' ') || 'New'
  );
}

/* =========================================================
   DEVICE ICON
========================================================= */

function DeviceIcon({
  name,
}: {
  name: string;
}) {
  const normalized = name.toLowerCase();

  if (
    normalized.includes('mobile') ||
    normalized.includes('phone')
  ) {
    return <Smartphone className="h-5 w-5" />;
  }

  if (normalized.includes('tablet')) {
    return <Tablet className="h-5 w-5" />;
  }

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

          <h2 className="text-base font-bold tracking-tight text-[#102347]">
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {description}
            </p>
          )}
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
    <div className="flex min-h-[150px] flex-col items-center justify-center px-5 py-8 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        {icon}
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-700">
        {title}
      </p>

      <p className="mt-1 max-w-sm text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   DASHBOARD COMPONENT
========================================================= */

export function AdminDashboardPage() {
  const [dashboardData, setDashboardData] =
    useState<DashboardData>(EMPTY_DASHBOARD);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] =
    useState<Date | null>(null);

  const [autoRefreshEnabled, setAutoRefreshEnabled] =
    useState(true);

  const [searchTerm, setSearchTerm] = useState('');

  const [statusFilter, setStatusFilter] =
    useState<LeadStatus>('all');

  // Default: current month.
  const [monthFilter, setMonthFilter] =
    useState<string>(() => getCurrentMonthKey());

  // Pagination.
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedLead, setSelectedLead] =
    useState<Lead | null>(null);

  const [isLeadDetailsOpen, setIsLeadDetailsOpen] =
    useState(false);

  const abortControllerRef =
    useRef<AbortController | null>(null);

  const requestIdRef = useRef(0);
  const mountedRef = useRef(false);

  const dataRef =
    useRef<DashboardData>(EMPTY_DASHBOARD);

  /* =====================================================
     KEEP DATA REFERENCE UPDATED
  ===================================================== */

  useEffect(() => {
    dataRef.current = dashboardData;
  }, [dashboardData]);

  /* =====================================================
     REFRESH DASHBOARD
  ===================================================== */

  const refreshDashboard = useCallback(async () => {
    abortControllerRef.current?.abort();

    const controller = new AbortController();

    abortControllerRef.current = controller;

    const currentRequestId =
      ++requestIdRef.current;

    const current = dataRef.current;

    const hasExistingData =
      current.leads.length > 0 ||
      current.analytics.totalPageviews > 0 ||
      current.analytics.totalVisitors > 0 ||
      current.analytics.totalSessions > 0;

    if (hasExistingData) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const result = await fetchDashboardData(
        controller.signal,
        dataRef.current,
      );

      if (
        !mountedRef.current ||
        currentRequestId !== requestIdRef.current
      ) {
        return;
      }

      dataRef.current = result.data;

      setDashboardData(result.data);
      setError(result.errors.join(' '));
      setLastUpdated(new Date());
    } catch (err) {
      if (
        err instanceof Error &&
        err.name === 'AbortError'
      ) {
        return;
      }

      if (
        !mountedRef.current ||
        currentRequestId !== requestIdRef.current
      ) {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : 'Dashboard data could not be loaded.',
      );
    } finally {
      if (
        mountedRef.current &&
        currentRequestId === requestIdRef.current
      ) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  /* =====================================================
     INITIAL LOAD AND AUTO REFRESH
  ===================================================== */

  useEffect(() => {
    mountedRef.current = true;

    void refreshDashboard();

    const intervalId = autoRefreshEnabled
      ? window.setInterval(
          () => void refreshDashboard(),
          REFRESH_INTERVAL,
        )
      : undefined;

    return () => {
      mountedRef.current = false;

      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }

      abortControllerRef.current?.abort();
    };
  }, [
    refreshDashboard,
    autoRefreshEnabled,
  ]);

  /* =====================================================
     LEAD DETAILS MODAL
  ===================================================== */

  const openLeadDetails = useCallback(
    (lead: Lead) => {
      setSelectedLead(lead);
      setIsLeadDetailsOpen(true);
    },
    [],
  );

  const closeLeadDetails = useCallback(() => {
    setIsLeadDetailsOpen(false);
  }, []);

  const openAllLeads = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent('open-admin-leads'),
    );
  }, []);

  useEffect(() => {
    if (!isLeadDetailsOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLeadDetails();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener(
        'keydown',
        onKeyDown,
      );
    };
  }, [
    isLeadDetailsOpen,
    closeLeadDetails,
  ]);

  /* =====================================================
     ANALYTICS DATA
  ===================================================== */

  const analytics = dashboardData.analytics;
  const leads = dashboardData.leads;

  const totalLeads = leads.length;

  const newLeads = leads.filter((lead) =>
    ['new', 'pending', 'unread'].includes(
      normalizeStatus(lead.status),
    ),
  ).length;

  const convertedLeads = leads.filter((lead) =>
    ['converted', 'won', 'completed'].includes(
      normalizeStatus(lead.status),
    ),
  ).length;

  /* =====================================================
     MONTH OPTIONS
  ===================================================== */

  const monthOptions = getLeadMonthOptions(12);

  /* =====================================================
     LEAD SEARCH + MONTH + STATUS FILTER
  ===================================================== */

  const filteredLeads = leads
    .filter((lead) => {
      const search = searchTerm
        .trim()
        .toLowerCase();

      const searchableFields = [
        lead.name,
        lead.email,
        lead.phone,
        lead.mobile,
        lead.company,
        lead.subject,
        lead.message,
        lead.requirement,
        lead.service,
        lead.source,
      ];

      const matchesSearch =
        !search ||
        searchableFields.some((value) =>
          String(value ?? '')
            .toLowerCase()
            .includes(search),
        );

      const status = normalizeStatus(lead.status);

      const matchesStatus =
        statusFilter === 'all' ||
        status === statusFilter ||
        (
          statusFilter === 'new' &&
          ['pending', 'unread'].includes(status)
        ) ||
        (
          statusFilter === 'converted' &&
          ['won', 'completed'].includes(status)
        );

      const matchesMonth =
        monthFilter === 'all' ||
        getMonthKey(lead.created_at) === monthFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesMonth
      );
    })
    .sort((a, b) => {
      const dateA = a.created_at
        ? new Date(a.created_at).getTime()
        : 0;

      const dateB = b.created_at
        ? new Date(b.created_at).getTime()
        : 0;

      return (
        (Number.isFinite(dateB) ? dateB : 0) -
        (Number.isFinite(dateA) ? dateA : 0)
      );
    });

  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredLeads.length / LEADS_PAGE_SIZE,
    ),
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages,
  );

  const startIndex =
    (safeCurrentPage - 1) * LEADS_PAGE_SIZE;

  const paginatedLeads = filteredLeads.slice(
    startIndex,
    startIndex + LEADS_PAGE_SIZE,
  );

  const showingFrom =
    filteredLeads.length > 0
      ? startIndex + 1
      : 0;

  const showingTo = Math.min(
    startIndex + LEADS_PAGE_SIZE,
    filteredLeads.length,
  );

  // When filters change, start from page 1.
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    statusFilter,
    monthFilter,
  ]);

  // Keep the page valid after refreshed data.
  useEffect(() => {
    setCurrentPage((page) =>
      Math.min(page, totalPages),
    );
  }, [totalPages]);

  /* =====================================================
     RESET FILTERS
  ===================================================== */

  const resetLeadFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setMonthFilter(getCurrentMonthKey());
    setCurrentPage(1);
  };

  /* =====================================================
     KPI CARDS
  ===================================================== */

  const kpiCards = [
    {
      label: 'Pageviews',
      value: analytics.totalPageviews,
      hint: 'Total website views',
      icon: <Eye className="h-5 w-5" />,
      trend: 'Site activity',
    },
    {
      label: 'Unique Visitors',
      value: analytics.totalVisitors,
      hint: 'Reported unique visitors',
      icon: <Users className="h-5 w-5" />,
      trend: 'Audience reach',
    },
    {
      label: 'Sessions',
      value: analytics.totalSessions,
      hint: 'Website sessions',
      icon: <Activity className="h-5 w-5" />,
      trend: 'Visit sessions',
    },
    {
      label: 'Total Leads',
      value: totalLeads,
      hint: `${formatNumber(newLeads)} new or pending`,
      icon: <MessageSquare className="h-5 w-5" />,
      trend: 'CRM pipeline',
    },
    {
      label: 'Conversions',
      value:
        analytics.totalConversions ||
        convertedLeads,
      hint: 'Reported conversions',
      icon: <CheckCircle2 className="h-5 w-5" />,
      trend: 'Business outcomes',
    },
  ];

  /* =====================================================
     DASHBOARD UI
  ===================================================== */

  return (
    <AdminLayout>
      <div className="min-h-full rounded-[28px] bg-[#F3F5F9] p-3 sm:p-5 lg:p-7">
        <div className="mx-auto max-w-[1600px] space-y-6">

          {/* =================================================
              BRAND HERO
          ================================================= */}

          <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] p-5 text-white shadow-xl shadow-[#071A3D]/15 sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-2 -top-10 -z-10 h-52 w-52 rounded-full border border-amber-300/20" />

            <div className="pointer-events-none absolute bottom-[-110px] right-[20%] -z-10 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  ADYANTA · CONTROL CENTER
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-300 shadow-inner">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>

                  <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      Dashboard &amp; Intelligence
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/75">
                      Website performance, visitor behaviour
                      aur lead pipeline ko ek jagah se monitor
                      karein.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-blue-100/70">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        error
                          ? 'bg-amber-300'
                          : 'bg-emerald-400'
                      } shadow-[0_0_10px_currentColor]`}
                    />
                    {error
                      ? 'Partial data / connection issue'
                      : 'Dashboard monitoring active'}
                  </span>

                  {lastUpdated && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" />
                      Updated{' '}
                      {formatDate(
                        lastUpdated.toISOString(),
                        true,
                      )}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs font-medium text-blue-50 backdrop-blur-sm">
                  <input
                    type="checkbox"
                    checked={autoRefreshEnabled}
                    onChange={(event) =>
                      setAutoRefreshEnabled(
                        event.target.checked,
                      )
                    }
                    className="h-3.5 w-3.5 rounded accent-amber-400"
                  />
                  Auto-refresh
                </label>

                <button
                  type="button"
                  onClick={() => void refreshDashboard()}
                  disabled={loading || refreshing}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 px-4 py-2.5 text-xs font-bold text-[#071A3D] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:from-amber-200 hover:to-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${
                      loading || refreshing
                        ? 'animate-spin'
                        : ''
                    }`}
                  />

                  {refreshing
                    ? 'Refreshing...'
                    : 'Refresh data'}
                </button>
              </div>
            </div>
          </header>

          {/* =================================================
              ERROR STATE
          ================================================= */}

          {error && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-2 text-rose-600 shadow-sm">
                  <AlertCircle className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-bold text-rose-900">
                    Dashboard data refresh nahi ho saka.
                  </p>

                  <p className="mt-1 break-words text-xs leading-5 text-rose-700">
                    {error}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void refreshDashboard()}
                disabled={loading || refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Try again
              </button>
            </div>
          )}

          {/* =================================================
              KPI SUMMARY
          ================================================= */}

          <section aria-label="Dashboard statistics">
            <div className="mb-3 flex items-end justify-between gap-3 px-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B88925]">
                  Performance snapshot
                </p>

                <h2 className="mt-1 text-lg font-bold tracking-tight text-[#102347]">
                  Your business at a glance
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

                <p className="mt-3 text-sm font-semibold text-[#102347]">
                  Dashboard load ho raha hai...
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Analytics aur CRM data fetch ho raha hai.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-5">
                {kpiCards.map((card, index) => (
                  <article
                    key={card.label}
                    className={`group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-lg ${KPI_STYLES[index].glow} transition duration-200 hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${KPI_STYLES[index].accent}`}
                    />

                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">
                          {card.label}
                        </p>

                        <p className="mt-3 text-3xl font-bold tracking-tight text-[#102347]">
                          {formatNumber(card.value)}
                        </p>
                      </div>

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${KPI_STYLES[index].accent} text-white shadow-lg ${KPI_STYLES[index].glow}`}
                      >
                        {card.icon}
                      </div>
                    </div>

                    <p className="mt-3 text-[11px] text-slate-500">
                      {card.hint}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {card.trend}
                      </span>

                      <ArrowUpRight className="h-4 w-4 text-[#B88925] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {!loading && (
            <>
              {/* =================================================
                  TRAFFIC AND DEVICE PANELS
              ================================================= */}

              <section
                aria-label="Traffic and device analytics"
                className="grid grid-cols-1 gap-5 xl:grid-cols-2"
              >
                {/* Traffic Sources */}

                <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">
                  <SectionHeading
                    eyebrow="Acquisition"
                    title="Traffic Sources"
                    description="Where your visitors are coming from"
                    icon={<Globe2 className="h-5 w-5" />}
                    action={
                      <span className="rounded-lg bg-[#071A3D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                        Sources
                      </span>
                    }
                  />

                  <div className="space-y-5 p-5">
                    {analytics.referrals.length ? (
                      analytics.referrals
                        .slice()
                        .sort(
                          (a, b) =>
                            b.visitors - a.visitors,
                        )
                        .slice(0, 8)
                        .map((source, index) => {
                          const pct = Math.min(
                            100,
                            Math.max(
                              0,
                              source.percentage,
                            ),
                          );

                          return (
                            <div
                              key={`${source.name}-${index}`}
                            >
                              <div className="mb-2 flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span
                                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                                      [
                                        'bg-[#B88925]',
                                        'bg-blue-600',
                                        'bg-violet-500',
                                        'bg-teal-500',
                                      ][index % 4]
                                    }`}
                                  />

                                  <span className="truncate text-sm font-semibold text-slate-700">
                                    {source.name || 'Direct'}
                                  </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                  <span className="text-xs tabular-nums text-slate-500">
                                    {formatNumber(source.visitors)}
                                  </span>

                                  <span className="w-10 text-right text-xs font-bold tabular-nums text-[#102347]">
                                    {pct}%
                                  </span>
                                </div>
                              </div>

                              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    index === 0
                                      ? 'bg-gradient-to-r from-amber-400 to-[#B88925]'
                                      : index === 1
                                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
                                        : index === 2
                                          ? 'bg-gradient-to-r from-violet-400 to-violet-600'
                                          : 'bg-gradient-to-r from-teal-400 to-teal-600'
                                  }`}
                                  style={{
                                    width: `${pct}%`,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })
                    ) : (
                      <EmptyState
                        icon={<Globe2 className="h-5 w-5" />}
                        title="Traffic source data not available yet"
                        description="The panel will populate when the analytics API returns referral or source statistics."
                      />
                    )}
                  </div>
                </article>

                {/* Device Analytics */}

                <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">
                  <SectionHeading
                    eyebrow="Audience"
                    title="Device Analytics"
                    description="Visitor breakdown by device category"
                    icon={<Monitor className="h-5 w-5" />}
                    action={
                      <span className="rounded-lg bg-[#071A3D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                        Devices
                      </span>
                    }
                  />

                  <div className="space-y-4 p-5">
                    {analytics.deviceTypes.length ? (
                      analytics.deviceTypes.map(
                        (device, index) => {
                          const pct = Math.min(
                            100,
                            Math.max(
                              0,
                              device.percentage,
                            ),
                          );

                          return (
                            <div
                              key={`${device.name}-${index}`}
                              className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-amber-200 hover:bg-amber-50/30"
                            >
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                  index === 0
                                    ? 'bg-blue-50 text-blue-700'
                                    : index === 1
                                      ? 'bg-violet-50 text-violet-700'
                                      : 'bg-teal-50 text-teal-700'
                                }`}
                              >
                                <DeviceIcon name={device.name} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="mb-2 flex items-center justify-between gap-3">
                                  <span className="truncate text-sm font-semibold text-slate-700">
                                    {device.name}
                                  </span>

                                  <span className="shrink-0 text-xs text-slate-500">
                                    <strong className="text-[#102347]">
                                      {formatNumber(device.count)}
                                    </strong>
                                    {' · '}
                                    {pct}%
                                  </span>
                                </div>

                                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                  <div
                                    className={`h-full rounded-full ${
                                      index === 0
                                        ? 'bg-blue-600'
                                        : index === 1
                                          ? 'bg-violet-500'
                                          : 'bg-teal-500'
                                    }`}
                                    style={{
                                      width: `${pct}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        },
                      )
                    ) : (
                      <EmptyState
                        icon={<Monitor className="h-5 w-5" />}
                        title="Device data not available yet"
                        description="Device categories will appear here when returned by the analytics API."
                      />
                    )}
                  </div>
                </article>
              </section>

              {/* =================================================
                  TOP PAGES
              ================================================= */}

              <section
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]"
                aria-label="Top website pages"
              >
                <SectionHeading
                  eyebrow="Content performance"
                  title="Top Pages"
                  description="Pages receiving the most attention on your website"
                  icon={<BarChart3 className="h-5 w-5" />}
                  action={
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-[#8B6518]">
                      <Eye className="h-3.5 w-3.5" />
                      {formatNumber(analytics.totalPageviews)} views
                    </span>
                  }
                />

                {analytics.topPages.length ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[570px] text-left text-sm">
                      <thead className="bg-[#F7F8FB] text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        <tr>
                          <th className="px-5 py-3.5 font-bold">
                            Page
                          </th>

                          <th className="px-5 py-3.5 text-right font-bold">
                            Pageviews
                          </th>

                          <th className="px-5 py-3.5 text-right font-bold">
                            Visitors
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {analytics.topPages
                          .slice()
                          .sort(
                            (a, b) =>
                              b.pageviews - a.pageviews,
                          )
                          .slice(0, 10)
                          .map((page, index) => (
                            <tr
                              key={`${page.path}-${index}`}
                              className="transition hover:bg-amber-50/30"
                            >
                              <td className="max-w-[400px] px-5 py-4">
                                <div className="flex min-w-0 items-center gap-3">
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-500">
                                    {index + 1}
                                  </span>

                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-[#102347]">
                                      {page.title || page.path}
                                    </p>

                                    <p className="mt-1 truncate text-xs text-slate-400">
                                      {page.path}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              <td className="px-5 py-4 text-right font-bold tabular-nums text-[#102347]">
                                {formatNumber(page.pageviews)}
                              </td>

                              <td className="px-5 py-4 text-right tabular-nums text-slate-500">
                                {page.visitors !== undefined
                                  ? formatNumber(page.visitors)
                                  : '—'}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<FileText className="h-5 w-5" />}
                    title="No page data to display"
                    description="Top pages will appear when the analytics response includes page-level statistics."
                  />
                )}
              </section>

              {/* =================================================
                  RECENT LEADS
              ================================================= */}

              <section
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]"
                aria-label="Recent leads"
              >
                <SectionHeading
                  eyebrow="Customer relationships"
                  title="Recent Leads"
                  description="Review enquiries and manage your incoming pipeline"
                  icon={<MessageSquare className="h-5 w-5" />}
                  action={
                    <button
                      type="button"
                      onClick={openAllLeads}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#071A3D] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#102B59]"
                    >
                      <Users className="h-3.5 w-3.5 text-amber-300" />
                      View all leads
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  }
                />

                {/* =============================================
                    LEAD FILTERS
                ============================================= */}

                <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-[#FAFBFD] p-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_180px_210px]">

                  {/* Search */}

                  <div className="relative min-w-0">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <input
                      type="search"
                      aria-label="Search leads"
                      placeholder="Search name, email, phone or company..."
                      value={searchTerm}
                      onChange={(event) =>
                        setSearchTerm(event.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
                    />

                    {searchTerm && (
                      <button
                        type="button"
                        aria-label="Clear lead search"
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Status Filter */}

                  <div className="relative">
                    <select
                      aria-label="Filter leads by status"
                      value={statusFilter}
                      onChange={(event) =>
                        setStatusFilter(
                          event.target.value as LeadStatus,
                        )
                      }
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 pr-9 text-sm text-slate-700 outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
                    >
                      <option value="all">
                        All statuses
                      </option>

                      <option value="new">
                        New / Pending
                      </option>

                      <option value="contacted">
                        Contacted
                      </option>

                      <option value="qualified">
                        Qualified
                      </option>

                      <option value="converted">
                        Converted
                      </option>

                      <option value="closed">
                        Closed
                      </option>
                    </select>

                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>

                  {/* Month Filter */}

                  <div className="relative">
                    <select
                      aria-label="Filter leads by month"
                      value={monthFilter}
                      onChange={(event) =>
                        setMonthFilter(event.target.value)
                      }
                      className="w-full appearance-none rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-2.5 pr-9 text-sm font-semibold text-[#102347] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
                    >
                      <option value="all">
                        All Months
                      </option>

                      {monthOptions.map(
                        (month, index) => (
                          <option
                            key={month.value}
                            value={month.value}
                          >
                            {month.label}
                            {index === 0
                              ? ' (Current)'
                              : ''}
                          </option>
                        ),
                      )}
                    </select>

                    <CalendarDays className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88925]" />
                  </div>
                </div>

                {/* =============================================
                    LEAD COUNT AND FILTER RESET
                ============================================= */}

                <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    Showing{' '}
                    <strong className="text-[#102347]">
                      {formatNumber(showingFrom)}–
                      {formatNumber(showingTo)}
                    </strong>
                    {' '}of{' '}
                    <strong className="text-[#102347]">
                      {formatNumber(filteredLeads.length)}
                    </strong>
                    {' '}matching leads

                    <span className="ml-1 text-slate-400">
                      ({formatNumber(totalLeads)} total)
                    </span>
                  </p>

                  {(searchTerm ||
                    statusFilter !== 'all' ||
                    monthFilter !== getCurrentMonthKey()) && (
                    <button
                      type="button"
                      onClick={resetLeadFilters}
                      className="text-xs font-bold text-[#8B6518] hover:text-[#071A3D]"
                    >
                      Reset filters
                    </button>
                  )}
                </div>

                {/* =============================================
                    LEADS TABLE
                ============================================= */}

                {paginatedLeads.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[790px] text-left text-sm">
                      <thead className="bg-[#F7F8FB] text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        <tr>
                          <th className="px-5 py-3.5 font-bold">
                            Lead
                          </th>

                          <th className="px-5 py-3.5 font-bold">
                            Contact
                          </th>

                          <th className="px-5 py-3.5 font-bold">
                            Source
                          </th>

                          <th className="px-5 py-3.5 font-bold">
                            Status
                          </th>

                          <th className="px-5 py-3.5 font-bold">
                            Received
                          </th>

                          <th className="px-5 py-3.5 text-right font-bold">
                            Action
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {paginatedLeads.map((lead) => {
                          const status = normalizeStatus(
                            lead.status,
                          );

                          const contactPhone =
                            lead.phone || lead.mobile;

                          return (
                            <tr
                              key={lead.id}
                              className="transition hover:bg-slate-50/80"
                            >
                              {/* Lead */}

                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#102B59] to-[#24549A] text-sm font-bold text-amber-200">
                                    {(lead.name || 'L')
                                      .trim()
                                      .charAt(0)
                                      .toUpperCase()}
                                  </div>

                                  <div className="min-w-0">
                                    <p className="max-w-[190px] truncate font-bold text-[#102347]">
                                      {lead.name || 'Unnamed lead'}
                                    </p>

                                    <p className="mt-1 max-w-[190px] truncate text-xs text-slate-400">
                                      {lead.company ||
                                        'No company provided'}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              {/* Contact */}

                              <td className="px-5 py-4">
                                <p className="max-w-[210px] truncate text-xs font-medium text-slate-700">
                                  {lead.email || '—'}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {String(contactPhone || 'No phone')}
                                </p>
                              </td>

                              {/* Source */}

                              <td className="px-5 py-4">
                                <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">
                                  {lead.source || 'Website'}
                                </span>
                              </td>

                              {/* Status */}

                              <td className="px-5 py-4">
                                <span
                                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold ${statusStyle(status)}`}
                                >
                                  <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />

                                  {statusLabel(status)}
                                </span>
                              </td>

                              {/* Date */}

                              <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                                {formatDate(lead.created_at)}
                              </td>

                              {/* Details Action */}

                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openLeadDetails(lead)
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-[#102347] transition hover:border-amber-300 hover:bg-amber-50"
                                >
                                  <Eye className="h-3.5 w-3.5 text-[#B88925]" />
                                  Details
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {/* =========================================
                        PAGINATION
                    ========================================= */}

                    {filteredLeads.length > LEADS_PAGE_SIZE && (
                      <div className="flex flex-col gap-3 border-t border-slate-100 bg-[#FAFBFD] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            Page{' '}
                            <strong className="text-[#102347]">
                              {safeCurrentPage}
                            </strong>
                            {' '}of{' '}
                            <strong className="text-[#102347]">
                              {totalPages}
                            </strong>
                          </p>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {LEADS_PAGE_SIZE} leads per page
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:justify-end">

                          {/* Previous */}

                          <button
                            type="button"
                            disabled={safeCurrentPage === 1}
                            onClick={() =>
                              setCurrentPage((page) =>
                                Math.max(1, page - 1),
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <ChevronRight className="h-3.5 w-3.5 rotate-180" />
                            Previous
                          </button>

                          {/* Page Numbers */}

                          <div className="flex items-center gap-1">
                            {Array.from(
                              {
                                length: Math.min(
                                  totalPages,
                                  5,
                                ),
                              },
                              (_, index) => {
                                let pageNumber: number;

                                if (totalPages <= 5) {
                                  pageNumber = index + 1;
                                } else if (
                                  safeCurrentPage <= 3
                                ) {
                                  pageNumber = index + 1;
                                } else if (
                                  safeCurrentPage >=
                                  totalPages - 2
                                ) {
                                  pageNumber =
                                    totalPages - 4 + index;
                                } else {
                                  pageNumber =
                                    safeCurrentPage - 2 + index;
                                }

                                return (
                                  <button
                                    key={pageNumber}
                                    type="button"
                                    aria-label={`Go to page ${pageNumber}`}
                                    aria-current={
                                      safeCurrentPage ===
                                      pageNumber
                                        ? 'page'
                                        : undefined
                                    }
                                    onClick={() =>
                                      setCurrentPage(
                                        pageNumber,
                                      )
                                    }
                                    className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-bold transition ${
                                      safeCurrentPage ===
                                      pageNumber
                                        ? 'bg-[#071A3D] text-amber-200 shadow-sm'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50'
                                    }`}
                                  >
                                    {pageNumber}
                                  </button>
                                );
                              },
                            )}
                          </div>

                          {/* Next */}

                          <button
                            type="button"
                            disabled={
                              safeCurrentPage >= totalPages
                            }
                            onClick={() =>
                              setCurrentPage((page) =>
                                Math.min(
                                  totalPages,
                                  page + 1,
                                ),
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Next
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* =========================================
                     EMPTY LEADS STATE
                  ========================================= */

                  <>
                    <EmptyState
                      icon={<Search className="h-5 w-5" />}
                      title={
                        searchTerm ||
                        statusFilter !== 'all'
                          ? 'No matching leads found'
                          : monthFilter !== 'all' &&
                              totalLeads > 0
                            ? 'No leads received this month'
                            : 'No leads available yet'
                      }
                      description={
                        searchTerm ||
                        statusFilter !== 'all'
                          ? 'Try changing your search term or status filter.'
                          : monthFilter !== 'all' &&
                              totalLeads > 0
                            ? 'There are no enquiries in the selected month. You can view leads from other months.'
                            : 'New website enquiries will appear here.'
                      }
                    />

                    {monthFilter !== 'all' &&
                      totalLeads > 0 && (
                        <div className="pb-5 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              setMonthFilter('all');
                              setCurrentPage(1);
                            }}
                            className="text-xs font-bold text-[#8B6518] hover:text-[#071A3D]"
                          >
                            View leads from all months →
                          </button>
                        </div>
                      )}
                  </>
                )}
              </section>
            </>
          )}

          {/* =================================================
              FOOTER
          ================================================= */}

          <footer className="flex flex-col gap-2 px-1 pb-1 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium tracking-wide">
              ADYANTA TECHNOLOGIES · BUILD SMARTER. GROW FASTER.
            </p>

            <p className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />

              {lastUpdated
                ? `Last synced ${formatDate(
                    lastUpdated.toISOString(),
                    true,
                  )}`
                : 'Awaiting first sync'}
            </p>
          </footer>
        </div>

        {/* =================================================
            LEAD DETAILS DIALOG
        ================================================= */}

        {isLeadDetailsOpen && selectedLead && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#06142C]/70 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
              if (
                event.target === event.currentTarget
              ) {
                closeLeadDetails();
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lead-details-title"
              className="my-auto w-full max-w-2xl overflow-hidden rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-black/25"
            >
              {/* Modal Header */}

              <div className="relative overflow-hidden bg-gradient-to-r from-[#071A3D] to-[#173D72] px-6 py-5 text-white">
                <div className="absolute -right-8 -top-14 h-36 w-36 rounded-full border border-amber-300/20" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-lg font-bold text-amber-200">
                      {(selectedLead.name || 'L')
                        .trim()
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
                        Lead details
                      </p>

                      <h2
                        id="lead-details-title"
                        className="truncate text-lg font-bold"
                      >
                        {selectedLead.name || 'Lead details'}
                      </h2>

                      <p className="mt-1 text-xs text-blue-100/70">
                        Reference ID: {String(selectedLead.id)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Close lead details"
                    onClick={closeLeadDetails}
                    className="rounded-xl border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}

              <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      label: 'Email address',
                      value:
                        selectedLead.email ||
                        'Not provided',
                    },
                    {
                      label: 'Phone number',
                      value:
                        String(
                          selectedLead.phone ||
                          selectedLead.mobile ||
                          '',
                        ) || 'Not provided',
                    },
                    {
                      label: 'Company',
                      value:
                        selectedLead.company ||
                        'Not provided',
                    },
                    {
                      label: 'Status',
                      value: statusLabel(
                        normalizeStatus(
                          selectedLead.status,
                        ),
                      ),
                    },
                    {
                      label: 'Lead source',
                      value:
                        selectedLead.source ||
                        'Website',
                    },
                    {
                      label: 'Received on',
                      value: formatDate(
                        selectedLead.created_at,
                        true,
                      ),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        {item.label}
                      </p>

                      <p className="mt-2 break-words text-sm font-semibold text-[#102347]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Service */}

                {selectedLead.service && (
                  <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                      Service Required
                    </h3>

                    <div className="rounded-xl border border-slate-100 bg-white p-4 text-sm leading-6 text-slate-700">
                      {String(selectedLead.service)}
                    </div>
                  </div>
                )}

                {/* Subject */}

                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Subject
                  </h3>

                  <div className="rounded-xl border border-slate-100 bg-white p-4 text-sm leading-6 text-slate-700">
                    {selectedLead.subject ||
                      'No subject provided.'}
                  </div>
                </div>

                {/* Requirement / Message */}

                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Message / Requirement
                  </h3>

                  <div className="min-h-[100px] whitespace-pre-wrap break-words rounded-xl border border-slate-100 bg-white p-4 text-sm leading-6 text-slate-700">
                    {selectedLead.message ||
                      selectedLead.requirement ||
                      'No message provided.'}
                  </div>
                </div>

                {selectedLead.updated_at && (
                  <p className="text-xs text-slate-400">
                    Last updated:{' '}
                    {formatDate(
                      selectedLead.updated_at,
                      true,
                    )}
                  </p>
                )}
              </div>

              {/* Modal Footer */}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeLeadDetails}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
                >
                  Close
                </button>

                {selectedLead.email && (
                  <a
                    href={`mailto:${encodeURIComponent(
                      selectedLead.email,
                    )}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#071A3D] to-[#173D72] px-4 py-2.5 text-xs font-bold text-white transition hover:from-[#102B59] hover:to-[#24549A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-300" />
                    Email lead
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminDashboardPage;
