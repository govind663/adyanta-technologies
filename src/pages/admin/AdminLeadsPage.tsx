
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
  type ReactNode,
} from 'react';

import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  Filter,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  CheckCircle2,
  CircleDot,
} from 'lucide-react';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import type {
  LeadRecord,
  PipelineStatus,
} from '@/types/adyanta';

import { toast } from 'sonner';

/* =========================================================
   ADYANTA CRM · BRAND TOKENS
========================================================= */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api/v1'
).replace(/\/+$/, '');

const TOKEN_KEY = 'adyanta_auth_token';

const LEADS_PAGE_SIZE = 10;

const PIPELINE_STATUSES: PipelineStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal',
  'Negotiation',
  'Won',
  'Lost',
  'Spam',
  'Closed',
];

type ApiPayload = {
  message?: string;
  data?: unknown;
  leads?: unknown;
  lead?: unknown;
  [key: string]: unknown;
};

type MetricCardProps = {
  icon: typeof Users;
  label: string;
  value: number;
  description: string;
  accent: string;
  iconTone: string;
};

type MonthOption = {
  value: string;
  label: string;
};

/* =========================================================
   GENERAL HELPERS
========================================================= */

function normalize(value: unknown): string {
  return String(value ?? '').trim();
}

function formatDate(
  value: string | null | undefined,
): string {
  if (!value) return '—';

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
  value: string | null | undefined,
): string {
  if (!value) return '—';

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

/* =========================================================
   MONTH FILTER HELPERS
========================================================= */

function getCurrentMonthKey(): string {
  const now = new Date();

  return `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, '0')}`;
}

function getMonthKey(
  value: string | null | undefined,
): string {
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

function getPaginationPages(
  currentPage: number,
  totalPages: number,
): number[] {
  const visiblePages = Math.min(5, totalPages);

  const startPage = Math.max(
    1,
    Math.min(
      currentPage - 2,
      totalPages - visiblePages + 1,
    ),
  );

  return Array.from(
    { length: visiblePages },
    (_, index) => startPage + index,
  );
}

/* =========================================================
   STATUS HELPERS
========================================================= */

function statusStyles(
  status: PipelineStatus | string,
): string {
  switch (normalize(status).toLowerCase()) {
    case 'new':
      return 'border-amber-200 bg-amber-50 text-amber-800';

    case 'contacted':
      return 'border-sky-200 bg-sky-50 text-sky-800';

    case 'qualified':
      return 'border-violet-200 bg-violet-50 text-violet-800';

    case 'proposal':
      return 'border-orange-200 bg-orange-50 text-orange-800';

    case 'negotiation':
      return 'border-indigo-200 bg-indigo-50 text-indigo-800';

    case 'won':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';

    case 'lost':
    case 'spam':
      return 'border-rose-200 bg-rose-50 text-rose-800';

    case 'closed':
    default:
      return 'border-slate-200 bg-slate-100 text-slate-700';
  }
}

function statusDot(
  status: PipelineStatus | string,
): string {
  switch (normalize(status).toLowerCase()) {
    case 'new':
      return 'bg-amber-500';

    case 'contacted':
      return 'bg-sky-500';

    case 'qualified':
      return 'bg-violet-500';

    case 'proposal':
      return 'bg-orange-500';

    case 'negotiation':
      return 'bg-indigo-500';

    case 'won':
      return 'bg-emerald-500';

    case 'lost':
    case 'spam':
      return 'bg-rose-500';

    default:
      return 'bg-slate-500';
  }
}

/* =========================================================
   CSV EXPORT SECURITY
========================================================= */

function escapeCsv(value: unknown): string {
  let text = String(value ?? '');

  // Neutralize spreadsheet formula injection.
  if (/^[\u0000-\u0020]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

/* =========================================================
   API HELPERS
========================================================= */

function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  signal?: AbortSignal,
): Promise<T> {
  const token = getToken();

  if (!token) {
    throw new Error(
      'Your session has expired. Please sign in again.',
    );
  }

  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');
  headers.set('Authorization', `Bearer ${token}`);

  if (options.body) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(
    `${API_BASE_URL}${path}`,
    {
      ...options,
      headers,
      signal: signal ?? options.signal,
    },
  );

  const text = await response.text();

  let payload: ApiPayload = {};

  if (text) {
    try {
      payload = JSON.parse(text) as ApiPayload;
    } catch {
      if (response.ok) {
        throw new Error(
          'The server returned an invalid response.',
        );
      }
    }
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        'Session expired. Please log in again.',
      );
    }

    if (response.status === 403) {
      throw new Error(
        'You are not authorized to access these leads.',
      );
    }

    throw new Error(
      payload.message ||
        `API request failed with status ${response.status}.`,
    );
  }

  return payload as T;
}

/* =========================================================
   RESPONSE NORMALIZATION
========================================================= */

/**
 * Supports:
 * 1. { leads: [...] }
 * 2. { data: [...] }
 * 3. { data: { data: [...] } } Laravel paginator
 * 4. { data: { leads: [...] } }
 */

function extractLeadArray(
  payload: ApiPayload,
): LeadRecord[] {
  const data = payload.data;

  const nested =
    data &&
    typeof data === 'object' &&
    !Array.isArray(data)
      ? (data as ApiPayload)
      : {};

  const candidates = [
    payload.leads,
    data,
    nested.data,
    nested.leads,
    nested.items,
    payload.items,
  ];

  const found = candidates.find(Array.isArray);

  if (!found) {
    throw new Error(
      'Unexpected leads API response. Expected an array of leads.',
    );
  }

  return found as LeadRecord[];
}

function extractSingleLead(
  payload: ApiPayload,
): LeadRecord | null {
  const data = payload.lead ?? payload.data;

  if (
    !data ||
    Array.isArray(data) ||
    typeof data !== 'object'
  ) {
    return null;
  }

  const nested = (data as ApiPayload).data;

  if (
    nested &&
    typeof nested === 'object' &&
    !Array.isArray(nested)
  ) {
    return nested as LeadRecord;
  }

  return data as LeadRecord;
}

/* =========================================================
   NOTES HELPERS
========================================================= */

function getNoteStrings(
  notes: unknown,
): string[] {
  if (Array.isArray(notes)) {
    return notes
      .map((note) => {
        if (typeof note === 'string') {
          return note;
        }

        if (
          note &&
          typeof note === 'object'
        ) {
          const item = note as Record<
            string,
            unknown
          >;

          return normalize(
            item.note ??
              item.body ??
              item.message ??
              item.content,
          );
        }

        return normalize(note);
      })
      .filter(Boolean);
  }

  if (
    typeof notes === 'string' &&
    notes.trim()
  ) {
    return [notes.trim()];
  }

  if (
    notes &&
    typeof notes === 'object'
  ) {
    const item = notes as Record<
      string,
      unknown
    >;

    const value =
      item.note ??
      item.body ??
      item.message ??
      item.content;

    return value === undefined
      ? []
      : [normalize(value)].filter(Boolean);
  }

  return [];
}

/* =========================================================
   CONTACT HELPERS
========================================================= */

function whatsappNumber(
  value: string | null | undefined,
): string {
  return normalize(value).replace(/\D/g, '');
}

/* =========================================================
   REUSABLE UI COMPONENTS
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

function SectionLabel({
  label,
}: {
  label: string;
}) {
  return (
    <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
      <span className="h-4 w-1 shrink-0 rounded-full bg-amber-500" />
      {label}
    </h3>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-start sm:gap-4">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </span>

      <span className="min-w-0 break-words text-left text-xs font-medium text-[#102347] sm:text-right">
        {value.trim() || '—'}
      </span>
    </div>
  );
}

const MetricCard: FC<MetricCardProps> = ({
  icon: Icon,
  label,
  value,
  description,
  accent,
  iconTone,
}) => (
  <article className="group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-lg shadow-slate-900/[0.04] transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
    <div
      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`}
    />

    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500">
          {label}
        </p>

        <p className="mt-2 font-display text-2xl font-bold text-[#102347] sm:text-3xl">
          {value.toLocaleString('en-IN')}
        </p>
      </div>

      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconTone}`}
      >
        <Icon className="h-5 w-5" />
      </span>
    </div>

    <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3">
      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88925]" />

      <p className="text-[11px] leading-5 text-slate-500">
        {description}
      </p>
    </div>
  </article>
);

function ActionButton({
  icon: Icon,
  label,
  href,
  disabled = false,
}: {
  icon: typeof Phone;
  label: string;
  href: string;
  disabled?: boolean;
}) {
  const safeHref = href.trim();

  const allowed =
    /^(tel:|mailto:|https:\/\/)/i.test(safeHref);

  const unavailable = disabled || !allowed;

  const className =
    'flex min-h-[68px] min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-3 text-[#102347] transition hover:border-amber-300 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50';

  if (unavailable) {
    return (
      <button
        type="button"
        disabled
        className={className}
        aria-label={`${label} unavailable`}
      >
        <Icon className="h-4 w-4" />

        <span className="text-[10px] font-bold">
          {label}
        </span>
      </button>
    );
  }

  return (
    <a
      href={safeHref}
      className={className}
      aria-label={label}
    >
      <Icon className="h-4 w-4" />

      <span className="text-[10px] font-bold">
        {label}
      </span>
    </a>
  );
}

/* =========================================================
   PAGE
========================================================= */

export const AdminLeadsPage: FC = () => {
  /* =====================================================
     STATE
  ===================================================== */

  const [leads, setLeads] = useState<LeadRecord[]>([]);

  const [search, setSearch] = useState('');

  const [statusFilter, setStatusFilter] =
    useState<PipelineStatus | 'all'>('all');

  // Current month is the default filter.
  const [monthFilter, setMonthFilter] =
    useState<string>(() => getCurrentMonthKey());

  // Pagination.
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedLead, setSelectedLead] =
    useState<LeadRecord | null>(null);

  const [noteText, setNoteText] = useState('');

  const [isLoading, setIsLoading] = useState(true);

  const [isRefreshing, setIsRefreshing] =
    useState(false);

  const [isSavingNote, setIsSavingNote] =
    useState(false);

  const [updatingLeadId, setUpdatingLeadId] =
    useState<string | null>(null);

  const mountedRef = useRef(false);

  const refreshControllerRef =
    useRef<AbortController | null>(null);

  const refreshSequenceRef = useRef(0);

  /* =====================================================
     MONTH OPTIONS
  ===================================================== */

  const monthOptions = useMemo(
    () => getLeadMonthOptions(12),
    [],
  );

  const selectedMonthLabel = useMemo(() => {
    if (monthFilter === 'all') {
      return 'All Months';
    }

    return (
      monthOptions.find(
        (month) => month.value === monthFilter,
      )?.label || monthFilter
    );
  }, [monthFilter, monthOptions]);

  /* =====================================================
     REFRESH LEADS
  ===================================================== */

  const refreshLeads = useCallback(async () => {
    refreshControllerRef.current?.abort();

    const controller = new AbortController();

    refreshControllerRef.current = controller;

    const sequence =
      ++refreshSequenceRef.current;

    setIsRefreshing(true);

    try {
      const payload =
        await apiRequest<ApiPayload>(
          '/admin/leads',
          {},
          controller.signal,
        );

      const latestLeads =
        extractLeadArray(payload);

      if (
        !mountedRef.current ||
        sequence !== refreshSequenceRef.current
      ) {
        return;
      }

      setLeads(latestLeads);

      setSelectedLead((selected) => {
        if (!selected) return null;

        return (
          latestLeads.find(
            (lead) =>
              String(lead.id) ===
              String(selected.id),
          ) ?? null
        );
      });
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        error.name === 'AbortError'
      ) {
        return;
      }

      if (
        !mountedRef.current ||
        sequence !== refreshSequenceRef.current
      ) {
        return;
      }

      console.error(
        'Failed to fetch leads:',
        error,
      );

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to load leads.',
      );
    } finally {
      if (
        mountedRef.current &&
        sequence === refreshSequenceRef.current
      ) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  /* =====================================================
     INITIAL LOAD
  ===================================================== */

  useEffect(() => {
    mountedRef.current = true;

    void refreshLeads();

    return () => {
      mountedRef.current = false;

      refreshSequenceRef.current += 1;

      refreshControllerRef.current?.abort();
    };
  }, [refreshLeads]);

  /* =====================================================
     SORT LEADS
  ===================================================== */

  const sortedLeads = useMemo(
    () =>
      [...leads].sort((a, b) => {
        const dateA = a.createdAt
          ? new Date(a.createdAt).getTime()
          : 0;

        const dateB = b.createdAt
          ? new Date(b.createdAt).getTime()
          : 0;

        return (
          (Number.isFinite(dateB) ? dateB : 0) -
          (Number.isFinite(dateA) ? dateA : 0)
        );
      }),
    [leads],
  );

  /* =====================================================
     MONTH-SCOPED LEADS
  ===================================================== */

  const monthLeads = useMemo(
    () =>
      sortedLeads.filter((lead) => {
        return (
          monthFilter === 'all' ||
          getMonthKey(lead.createdAt) === monthFilter
        );
      }),
    [sortedLeads, monthFilter],
  );

  /* =====================================================
     SEARCH + STATUS + MONTH FILTER
  ===================================================== */

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return monthLeads.filter((lead) => {
      const values = [
        lead.name,
        lead.email,
        lead.mobile,
        lead.source,
        lead.service,
        lead.requirement,
        lead.pageUrl,
        lead.id,
      ];

      const matchesSearch =
        !query ||
        values.some((value) =>
          normalize(value)
            .toLowerCase()
            .includes(query),
        );

      const matchesStatus =
        statusFilter === 'all' ||
        lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [
    monthLeads,
    search,
    statusFilter,
  ]);

  /* =====================================================
     STATUS COUNTS
     Counts follow the selected month.
  ===================================================== */

  const statusCounts = useMemo(() => {
    const counts: Record<PipelineStatus, number> = {
      New: 0,
      Contacted: 0,
      Qualified: 0,
      Proposal: 0,
      Negotiation: 0,
      Won: 0,
      Lost: 0,
      Spam: 0,
      Closed: 0,
    };

    monthLeads.forEach((lead) => {
      if (lead.status in counts) {
        counts[lead.status as PipelineStatus] += 1;
      }
    });

    return counts;
  }, [monthLeads]);

  /* =====================================================
     ALL-TIME METRICS
  ===================================================== */

  const totalLeads = leads.length;

  const newCount = leads.filter(
    (lead) => lead.status === 'New',
  ).length;

  const qualifiedCount = leads.filter(
    (lead) => lead.status === 'Qualified',
  ).length;

  const proposalCount = leads.filter(
    (lead) => lead.status === 'Proposal',
  ).length;

  const negotiationCount = leads.filter(
    (lead) => lead.status === 'Negotiation',
  ).length;

  const wonCount = leads.filter(
    (lead) => lead.status === 'Won',
  ).length;

  const activePipeline =
    newCount +
    leads.filter(
      (lead) => lead.status === 'Contacted',
    ).length +
    qualifiedCount +
    proposalCount +
    negotiationCount;

  const conversionRate =
    totalLeads > 0
      ? Math.round((wonCount / totalLeads) * 100)
      : 0;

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

  const paginationPages = getPaginationPages(
    safeCurrentPage,
    totalPages,
  );

  /* =====================================================
     RESET PAGE WHEN FILTERS CHANGE
  ===================================================== */

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    statusFilter,
    monthFilter,
  ]);

  /* =====================================================
     KEEP PAGE WITHIN VALID RANGE
  ===================================================== */

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [
    currentPage,
    totalPages,
  ]);

  /* =====================================================
     CLOSE SELECTED LEAD IF FILTERED OUT
  ===================================================== */

  useEffect(() => {
    if (!selectedLead) return;

    const existsInResults =
      filteredLeads.some(
        (lead) =>
          String(lead.id) ===
          String(selectedLead.id),
      );

    if (!existsInResults) {
      setSelectedLead(null);
      setNoteText('');
    }
  }, [
    filteredLeads,
    selectedLead,
  ]);

  /* =====================================================
     FILTER RESET
  ===================================================== */

  const clearFilters = useCallback(() => {
    setSearch('');
    setStatusFilter('all');
    setMonthFilter(getCurrentMonthKey());
    setCurrentPage(1);
  }, []);

  /* =====================================================
     LEAD STATUS UPDATE
  ===================================================== */

  const handleStatusChange = async (
    id: string,
    newStatus: PipelineStatus,
  ) => {
    if (updatingLeadId) return;

    const existing = leads.find(
      (lead) => String(lead.id) === String(id),
    );

    if (!existing) {
      toast.error('This lead could not be found.');
      return;
    }

    if (existing.status === newStatus) {
      return;
    }

    setUpdatingLeadId(id);

    try {
      const payload =
        await apiRequest<ApiPayload>(
          `/admin/leads/${encodeURIComponent(id)}`,
          {
            method: 'PATCH',
            body: JSON.stringify({
              status: newStatus,
            }),
          },
        );

      const returnedLead =
        extractSingleLead(payload);

      if (returnedLead) {
        setLeads((current) =>
          current.map((lead) =>
            String(lead.id) === String(id)
              ? returnedLead
              : lead,
          ),
        );

        setSelectedLead((current) =>
          current &&
          String(current.id) === String(id)
            ? returnedLead
            : current,
        );
      } else {
        await refreshLeads();
      }

      toast.success(`Lead moved to ${newStatus}.`);
    } catch (error: unknown) {
      console.error(
        'Failed to update lead status:',
        error,
      );

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to update lead status.',
      );
    } finally {
      setUpdatingLeadId(null);
    }
  };

  /* =====================================================
     ADD ACTIVITY NOTE
  ===================================================== */

  const handleAddNote = async () => {
    if (!selectedLead) {
      toast.error(
        'Select a lead before adding a note.',
      );
      return;
    }

    const note = noteText.trim();

    if (!note) {
      toast.error(
        'Please enter an activity note.',
      );
      return;
    }

    if (note.length > 1000) {
      toast.error(
        'Activity note must be 1000 characters or fewer.',
      );
      return;
    }

    if (isSavingNote) return;

    setIsSavingNote(true);

    try {
      await apiRequest<ApiPayload>(
        `/admin/leads/${encodeURIComponent(
          String(selectedLead.id),
        )}/notes`,
        {
          method: 'POST',
          body: JSON.stringify({ note }),
        },
      );

      setNoteText('');

      await refreshLeads();

      toast.success('Activity note saved.');
    } catch (error: unknown) {
      console.error(
        'Failed to save activity note:',
        error,
      );

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to save the note.',
      );
    } finally {
      setIsSavingNote(false);
    }
  };

  /* =====================================================
     EXPORT FILTERED LEADS
  ===================================================== */

  const handleExportCSV = () => {
    if (!filteredLeads.length) {
      toast.info(
        'There are no matching leads to export.',
      );
      return;
    }

    let objectUrl: string | null = null;

    try {
      const headers = [
        'ID',
        'Name',
        'Email',
        'Mobile',
        'Source',
        'Status',
        'Service',
        'Requirement',
        'Page URL',
        'Created At',
      ];

      const rows = filteredLeads.map((lead) =>
        [
          lead.id,
          lead.name,
          lead.email,
          lead.mobile,
          lead.source,
          lead.status,
          lead.service || '',
          lead.requirement || '',
          lead.pageUrl || '',
          lead.createdAt,
        ]
          .map(escapeCsv)
          .join(','),
      );

      const csv = [
        headers.map(escapeCsv).join(','),
        ...rows,
      ].join('\r\n');

      const blob = new Blob(
        [`\uFEFF${csv}`],
        {
          type: 'text/csv;charset=utf-8;',
        },
      );

      objectUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');

      anchor.href = objectUrl;

      anchor.download =
        `adyanta-leads-${monthFilter === 'all' ? 'all-months' : monthFilter}-${new Date()
          .toISOString()
          .slice(0, 10)}.csv`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      toast.success(
        `${filteredLeads.length} leads exported.`,
      );
    } catch (error: unknown) {
      console.error(
        'CSV export failed:',
        error,
      );

      toast.error('Unable to export leads.');
    } finally {
      if (objectUrl) {
        window.setTimeout(() => {
          if (objectUrl) {
            URL.revokeObjectURL(objectUrl);
          }
        }, 1000);
      }
    }
  };

  /* =====================================================
     WHATSAPP
  ===================================================== */

  const openWhatsApp = (lead: LeadRecord) => {
    const number = whatsappNumber(lead.mobile);

    if (!number) {
      toast.error(
        'No valid mobile number is available.',
      );
      return;
    }

    const message = encodeURIComponent(
      `Hello ${normalize(lead.name) || 'there'}, this is ADYANTA Technologies regarding your enquiry.`,
    );

    window.open(
      `https://wa.me/${number}?text=${message}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  /* =====================================================
     SELECTED LEAD DATA
  ===================================================== */

  const notes = getNoteStrings(
    selectedLead?.notes,
  );

  const selectedPageUrl = useMemo(() => {
    const raw = normalize(
      selectedLead?.pageUrl,
    );

    if (!raw) return null;

    try {
      const url = new URL(raw);

      return (
        url.protocol === 'https:' ||
        url.protocol === 'http:'
      )
        ? url.href
        : null;
    } catch {
      return null;
    }
  }, [selectedLead?.pageUrl]);

  /* =====================================================
     EMPTY STATE HELPERS
  ===================================================== */

  const hasSearchOrStatusFilter =
    Boolean(search.trim()) ||
    statusFilter !== 'all';

  const hasNoLeadsInSelectedMonth =
    monthFilter !== 'all' &&
    monthLeads.length === 0;

  /* =====================================================
     PAGE UI
  ===================================================== */

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 pb-8">

        {/* ================================================
            BRANDED HERO
        ================================================ */}

        <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] text-white shadow-xl shadow-[#071A3D]/15">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-12 top-10 -z-10 h-40 w-40 rounded-full border border-amber-300/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-100px] right-[28%] -z-10 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl"
          />

          <div className="relative flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-end lg:justify-between lg:p-8">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                ADYANTA · CRM OPERATIONS
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-300 shadow-inner sm:h-12 sm:w-12">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    Lead Management CRM
                  </h1>

                  <p className="mt-2 max-w-xl text-xs leading-6 text-blue-100/75 sm:text-sm">
                    Manage enquiries, monitor the pipeline,
                    capture follow-ups and keep customer
                    conversations organised.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-blue-100/75">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  CRM workspace
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CircleDot className="h-3.5 w-3.5 text-amber-300" />
                  {totalLeads.toLocaleString('en-IN')} total records
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-amber-300" />
                  {selectedMonthLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => void refreshLeads()}
                disabled={isRefreshing}
                className="border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
              >
                <RefreshCw
                  className={`mr-1.5 h-3.5 w-3.5 ${
                    isRefreshing ? 'animate-spin' : ''
                  }`}
                />

                {isRefreshing
                  ? 'Refreshing…'
                  : 'Refresh'}
              </Button>

              <Button
                type="button"
                onClick={handleExportCSV}
                disabled={!filteredLeads.length}
                className="bg-gradient-to-r from-amber-300 to-yellow-400 font-bold text-[#071A3D] shadow-lg shadow-black/15 hover:from-amber-200 hover:to-yellow-300"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Export CSV
              </Button>
            </div>
          </div>
        </header>

        {/* ================================================
            METRICS
            All-time business metrics.
        ================================================ */}

        <section aria-label="Lead management metrics">
          <div className="mb-3 px-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B88925]">
              Performance snapshot
            </p>

            <h2 className="mt-1 text-lg font-bold tracking-tight text-[#102347]">
              Pipeline at a glance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              icon={Users}
              label="Total Leads"
              value={totalLeads}
              description={`${newCount} new enquiries across all months`}
              accent="from-blue-600 to-indigo-600"
              iconTone="bg-blue-50 text-blue-700"
            />

            <MetricCard
              icon={Target}
              label="Active Pipeline"
              value={activePipeline}
              description={`${qualifiedCount} qualified leads`}
              accent="from-violet-500 to-purple-700"
              iconTone="bg-violet-50 text-violet-700"
            />

            <MetricCard
              icon={TrendingUp}
              label="Won"
              value={wonCount}
              description={`${conversionRate}% of all leads`}
              accent="from-emerald-500 to-teal-600"
              iconTone="bg-emerald-50 text-emerald-700"
            />

            <MetricCard
              icon={BarChart3}
              label="Proposal & Negotiation"
              value={proposalCount + negotiationCount}
              description={`${negotiationCount} currently in negotiation`}
              accent="from-amber-400 to-orange-500"
              iconTone="bg-amber-50 text-amber-800"
            />
          </div>
        </section>

        {/* ================================================
            PIPELINE DISTRIBUTION
            Stage counts respect the selected month.
        ================================================ */}

        <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-md shadow-slate-900/[0.03] sm:p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">
                Pipeline distribution
              </p>

              <h2 className="mt-1 font-display text-lg font-bold text-[#102347]">
                Lead Stages
              </h2>

              <p className="mt-1 text-[10px] text-slate-500">
                Stage counts for {selectedMonthLabel}.
              </p>
            </div>

            <span className="text-[10px] text-slate-500">
              {monthLeads.length} leads in selected period
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-9">
            {PIPELINE_STATUSES.map((status) => {
              const active =
                statusFilter === status;

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(
                      active ? 'all' : status,
                    );
                    setCurrentPage(1);
                  }}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-3 text-left transition-all ${
                    active
                      ? 'border-amber-400 bg-amber-50 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 hover:border-amber-300 hover:bg-amber-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${statusDot(status)}`}
                    />

                    <span className="font-display text-lg font-bold text-[#102347]">
                      {statusCounts[status]}
                    </span>
                  </div>

                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    {status}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================================================
            SEARCH AND FILTER
        ================================================ */}

        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="mb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">
              Lead filters
            </p>

            <h2 className="mt-1 text-sm font-bold text-[#102347]">
              Find and organise enquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_190px_220px_auto] xl:items-center">

            {/* Search */}

            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <Input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search name, email, phone, service or requirement…"
                className="h-10 border-slate-200 pl-9 pr-9 text-sm focus-visible:ring-amber-400"
                aria-label="Search leads"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Status Filter */}

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(
                    event.target.value as
                      | PipelineStatus
                      | 'all',
                  );
                  setCurrentPage(1);
                }}
                className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-xs text-slate-700 outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Filter by status"
              >
                <option value="all">
                  All statuses
                </option>

                {PIPELINE_STATUSES.map((status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>

              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Month Filter */}

            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88925]" />

              <select
                value={monthFilter}
                onChange={(event) => {
                  setMonthFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 w-full appearance-none rounded-lg border border-amber-200 bg-amber-50/50 py-2 pl-9 pr-9 text-xs font-semibold text-[#102347] outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Filter leads by month"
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

              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Reset */}

            <div className="flex flex-wrap items-center gap-2">
              {(search ||
                statusFilter !== 'all' ||
                monthFilter !== getCurrentMonthKey()) && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearFilters}
                  className="h-10 border-slate-200 text-xs"
                >
                  Reset filters
                </Button>
              )}
            </div>
          </div>

          {/* Filter Summary */}

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500">
              <span>
                Period:{' '}
                <strong className="text-[#102347]">
                  {selectedMonthLabel}
                </strong>
              </span>

              <span>
                Status:{' '}
                <strong className="text-[#102347]">
                  {statusFilter === 'all'
                    ? 'All'
                    : statusFilter}
                </strong>
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Showing{' '}
              <strong className="text-[#102347]">
                {showingFrom}–{showingTo}
              </strong>
              {' '}of{' '}
              <strong className="text-[#102347]">
                {filteredLeads.length}
              </strong>
              {' '}matching leads
              <span className="ml-1 text-slate-400">
                ({totalLeads} total)
              </span>
            </p>
          </div>
        </section>

        {/* ================================================
            LEAD TABLE AND DOSSIER
        ================================================ */}

        <section
          className={`grid grid-cols-1 gap-6 ${
            selectedLead
              ? 'xl:grid-cols-[minmax(0,1.55fr)_minmax(350px,0.95fr)]'
              : ''
          }`}
        >

          {/* ==============================================
              LEAD QUEUE
          ============================================== */}

          <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">

            {/* Table Heading */}

            <div className="flex flex-col gap-2 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">
                  Customer relationships
                </p>

                <h2 className="mt-1 font-display text-lg font-bold text-[#102347]">
                  Lead Queue
                </h2>

                <p className="mt-0.5 text-[10px] text-slate-500">
                  Newest enquiries appear first.
                </p>
              </div>

              <span className="w-fit rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-bold text-slate-600">
                {filteredLeads.length} matching records
              </span>
            </div>

            {/* Loading */}

            {isLoading ? (
              <div className="p-12 text-center text-sm text-slate-500">
                <RefreshCw className="mx-auto mb-3 h-5 w-5 animate-spin text-[#B88925]" />

                Loading leads from the server…
              </div>
            ) : filteredLeads.length === 0 ? (
              /* Empty State */

              <div className="p-10 text-center sm:p-12">
                <Search className="mx-auto h-7 w-7 text-slate-300" />

                <h3 className="mt-4 font-display font-bold text-[#102347]">
                  {hasSearchOrStatusFilter
                    ? 'No matching leads'
                    : hasNoLeadsInSelectedMonth
                      ? 'No leads in this month'
                      : 'No leads found'}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  {hasSearchOrStatusFilter
                    ? 'Try another search term or change the status filter.'
                    : hasNoLeadsInSelectedMonth
                      ? 'There are no enquiries for this month. You can view leads from other months.'
                      : 'New enquiries will appear here when received.'}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {hasSearchOrStatusFilter && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={clearFilters}
                    >
                      Reset filters
                    </Button>
                  )}

                  {monthFilter !== 'all' &&
                    totalLeads > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setMonthFilter('all');
                          setCurrentPage(1);
                        }}
                      >
                        View All Months
                      </Button>
                    )}
                </div>
              </div>
            ) : (
              <>
                {/* Lead Table */}

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left">
                    <thead className="border-b border-slate-200 bg-slate-50">
                      <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Lead
                        </th>

                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Source
                        </th>

                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Pipeline
                        </th>

                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Requirement
                        </th>

                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Created
                        </th>

                        <th
                          scope="col"
                          className="px-5 py-3.5"
                        >
                          Action
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {paginatedLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className={
                            String(selectedLead?.id) ===
                            String(lead.id)
                              ? 'bg-amber-50/70'
                              : 'transition hover:bg-slate-50/80'
                          }
                        >
                          {/* Lead */}

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#102B59] to-[#24549A] text-sm font-bold text-amber-200">
                                {(
                                  normalize(lead.name) || 'L'
                                )
                                  .charAt(0)
                                  .toUpperCase()}
                              </div>

                              <div className="min-w-0">
                                <p className="max-w-[220px] truncate text-xs font-bold text-[#102347]">
                                  {normalize(lead.name) ||
                                    'Unnamed lead'}
                                </p>

                                <p className="mt-1 max-w-[220px] truncate text-[10px] text-slate-500">
                                  {normalize(lead.email) ||
                                    'No email'}
                                </p>

                                <p className="mt-0.5 font-mono text-[9px] text-slate-400">
                                  {normalize(lead.mobile) ||
                                    'No phone'}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Source */}

                          <td className="px-5 py-4">
                            <span className="inline-flex max-w-[150px] truncate rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[9px] text-slate-600">
                              {normalize(lead.source) ||
                                'Unknown'}
                            </span>
                          </td>

                          {/* Pipeline */}

                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase ${statusStyles(lead.status)}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${statusDot(lead.status)}`}
                              />

                              {lead.status}
                            </span>
                          </td>

                          {/* Requirement */}

                          <td className="max-w-[230px] px-5 py-4">
                            <p className="truncate text-xs text-slate-700">
                              {normalize(lead.service) ||
                                normalize(lead.requirement) ||
                                'General enquiry'}
                            </p>
                          </td>

                          {/* Created */}

                          <td className="whitespace-nowrap px-5 py-4">
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                              <Clock3 className="h-3 w-3" />

                              {formatDate(lead.createdAt)}
                            </div>
                          </td>

                          {/* Action */}

                          <td className="px-5 py-4">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedLead(lead);
                                setNoteText('');
                              }}
                              className="h-8 text-[10px] font-bold text-[#8B6518] hover:bg-amber-50 hover:text-[#071A3D]"
                            >
                              Inspect

                              <ArrowUpRight className="ml-1 h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* ========================================
                    PAGINATION
                ======================================== */}

                {filteredLeads.length > LEADS_PAGE_SIZE && (
                  <div className="flex flex-col gap-3 border-t border-slate-100 bg-[#FAFBFD] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">

                    <div>
                      <p className="text-xs font-medium text-slate-600">
                        Showing{' '}
                        <strong className="text-[#102347]">
                          {showingFrom}–{showingTo}
                        </strong>
                        {' '}of{' '}
                        <strong className="text-[#102347]">
                          {filteredLeads.length}
                        </strong>
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Page {safeCurrentPage} of {totalPages}
                        {' · '}
                        {LEADS_PAGE_SIZE} leads per page
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">

                      {/* Previous */}

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={safeCurrentPage === 1}
                        onClick={() =>
                          setCurrentPage((page) =>
                            Math.max(1, page - 1),
                          )
                        }
                        className="h-9 border-slate-200 text-xs disabled:opacity-40"
                      >
                        <ChevronLeft className="mr-1 h-3.5 w-3.5" />
                        Previous
                      </Button>

                      {/* Page Numbers */}

                      <div className="flex items-center gap-1">
                        {paginationPages.map(
                          (pageNumber) => (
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
                                setCurrentPage(pageNumber)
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
                          ),
                        )}
                      </div>

                      {/* Next */}

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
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
                        className="h-9 border-slate-200 text-xs disabled:opacity-40"
                      >
                        Next
                        <ChevronRight className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* ==============================================
              LEAD DOSSIER
          ============================================== */}

          {selectedLead && (
            <aside className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03]">

              {/* Dossier Header */}

              <div className="relative overflow-hidden bg-gradient-to-r from-[#071A3D] to-[#173D72] p-5 text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-14 h-36 w-36 rounded-full border border-amber-300/20"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
                      Lead dossier
                    </p>

                    <h2 className="mt-1 break-words font-display text-xl font-bold">
                      {normalize(selectedLead.name) ||
                        'Unnamed lead'}
                    </h2>

                    <p className="mt-1 break-all font-mono text-[9px] text-blue-100/70">
                      Reference ID: {selectedLead.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLead(null);
                      setNoteText('');
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20"
                    aria-label="Close lead details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative mt-4 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase ${statusStyles(selectedLead.status)}`}
                  >
                    {selectedLead.status}
                  </span>

                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] text-blue-50">
                    {normalize(selectedLead.source) ||
                      'Unknown source'}
                  </span>
                </div>
              </div>

              <div className="space-y-6 p-4 sm:p-5">

                {/* Quick Actions */}

                <div className="grid grid-cols-3 gap-2">
                  <ActionButton
                    icon={Phone}
                    label="Call"
                    href={`tel:${normalize(
                      selectedLead.mobile,
                    ).replace(/[^\d+]/g, '')}`}
                    disabled={
                      !normalize(selectedLead.mobile)
                    }
                  />

                  <ActionButton
                    icon={Mail}
                    label="Email"
                    href={`mailto:${normalize(
                      selectedLead.email,
                    )}`}
                    disabled={
                      !normalize(selectedLead.email)
                    }
                  />

                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(selectedLead)
                    }
                    className="flex min-h-[68px] flex-col items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-2 py-3 text-emerald-800 transition hover:bg-emerald-100"
                  >
                    <MessageSquare className="h-4 w-4" />

                    <span className="text-[10px] font-bold">
                      WhatsApp
                    </span>
                  </button>
                </div>

                {/* Contact Information */}

                <section>
                  <SectionLabel label="Contact information" />

                  <div className="mt-3 space-y-2">
                    <InfoRow
                      label="Email"
                      value={
                        normalize(selectedLead.email) || '—'
                      }
                    />

                    <InfoRow
                      label="Mobile"
                      value={
                        normalize(selectedLead.mobile) || '—'
                      }
                    />

                    <InfoRow
                      label="Source"
                      value={
                        normalize(selectedLead.source) || '—'
                      }
                    />

                    <InfoRow
                      label="Created"
                      value={formatDateTime(
                        normalize(selectedLead.createdAt),
                      )}
                    />
                  </div>
                </section>

                {/* Pipeline Progression */}

                <section>
                  <SectionLabel label="Pipeline progression" />

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {PIPELINE_STATUSES.map((status) => (
                      <button
                        key={status}
                        type="button"
                        disabled={Boolean(updatingLeadId)}
                        onClick={() =>
                          void handleStatusChange(
                            String(selectedLead.id),
                            status,
                          )
                        }
                        aria-pressed={
                          selectedLead.status === status
                        }
                        className={`rounded-md px-2.5 py-1.5 text-[9px] font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          selectedLead.status === status
                            ? 'bg-amber-400 text-[#071A3D] shadow-sm'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300 hover:bg-amber-50'
                        }`}
                      >
                        {updatingLeadId ===
                        String(selectedLead.id)
                          ? 'Saving…'
                          : status}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Requirement Dossier */}

                <section>
                  <SectionLabel label="Requirement dossier" />

                  <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      Service / Scope
                    </p>

                    <p className="mt-1 break-words text-xs font-semibold text-[#102347]">
                      {normalize(selectedLead.service) ||
                        'Not specified'}
                    </p>

                    <p className="mt-4 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      Requirement
                    </p>

                    <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-6 text-slate-600">
                      {normalize(selectedLead.requirement) ||
                        'No requirement details provided.'}
                    </p>

                    {selectedPageUrl && (
                      <div className="mt-4 border-t border-slate-200 pt-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          Captured page
                        </p>

                        <a
                          href={selectedPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block break-all font-mono text-[10px] text-[#8B6518] hover:underline"
                        >
                          {selectedPageUrl}
                        </a>
                      </div>
                    )}
                  </div>
                </section>

                {/* Activity Log */}

                <section>
                  <div className="flex items-center justify-between gap-3">
                    <SectionLabel label="Activity log" />

                    <span className="text-[9px] text-slate-400">
                      {notes.length} notes
                    </span>
                  </div>

                  <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">
                    {notes.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-slate-200 p-5 text-center">
                        <MessageSquare className="mx-auto h-5 w-5 text-slate-300" />

                        <p className="mt-2 text-[10px] text-slate-500">
                          No activity notes yet.
                        </p>
                      </div>
                    ) : (
                      notes.map((note, index) => (
                        <div
                          key={`${index}-${note}`}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                        >
                          <p className="whitespace-pre-wrap break-words text-[10px] leading-5 text-slate-600">
                            {note}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Note */}

                  <div className="mt-3 space-y-2">
                    <Textarea
                      value={noteText}
                      onChange={(event) =>
                        setNoteText(
                          event.target.value.slice(0, 1000),
                        )
                      }
                      rows={3}
                      maxLength={1000}
                      placeholder="Add a follow-up note or meeting summary…"
                      className="resize-y border-slate-200 text-xs leading-5 focus-visible:ring-amber-400"
                      aria-label="Internal activity note"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[9px] text-slate-400">
                        {noteText.length}/1000
                      </span>

                      <Button
                        type="button"
                        onClick={() =>
                          void handleAddNote()
                        }
                        disabled={
                          !noteText.trim() ||
                          isSavingNote
                        }
                        className="bg-amber-400 text-xs font-bold text-[#071A3D] hover:bg-amber-300"
                      >
                        <MessageSquare className="mr-1.5 h-3.5 w-3.5" />

                        {isSavingNote
                          ? 'Saving…'
                          : 'Add Note'}
                      </Button>
                    </div>
                  </div>
                </section>

                {/* CRM Governance */}

                <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#102347]">
                        CRM Governance
                      </p>

                      <p className="mt-1 text-[10px] leading-5 text-slate-600">
                        Keep notes factual and avoid recording
                        unnecessary sensitive information.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </aside>
          )}
        </section>

        {/* ================================================
            FOOTER
        ================================================ */}

        <footer className="flex flex-col gap-2 px-1 pb-1 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold tracking-wide">
            ADYANTA TECHNOLOGIES · BUILD SMARTER. GROW FASTER.
          </p>

          <p className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            CRM workspace
          </p>
        </footer>
      </main>
    </AdminLayout>
  );
};

export default AdminLeadsPage;
