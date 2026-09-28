import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FC,
} from 'react';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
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
} from 'lucide-react';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import type {
  LeadRecord,
  PipelineStatus,
} from '@/types/adyanta';
import { toast } from 'sonner';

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

function normalize(value: unknown): string {
  return String(value ?? '').trim();
}

function formatDate(value: string): string {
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

function formatDateTime(value: string): string {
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

function statusStyles(status: PipelineStatus | string): string {
  switch (status.toLowerCase()) {
    case 'new':
      return 'bg-amber-500/10 text-amber-700 dark:text-amber-300';

    case 'contacted':
      return 'bg-sky-500/10 text-sky-700 dark:text-sky-300';

    case 'qualified':
      return 'bg-violet-500/10 text-violet-700 dark:text-violet-300';

    case 'proposal':
      return 'bg-orange-500/10 text-orange-700 dark:text-orange-300';

    case 'negotiation':
      return 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300';

    case 'won':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';

    case 'lost':
      return 'bg-rose-500/10 text-rose-700 dark:text-rose-300';

    case 'spam':
      return 'bg-red-500/10 text-red-700 dark:text-red-300';

    case 'closed':
      return 'bg-muted text-muted-foreground';

    default:
      return 'bg-muted text-muted-foreground';
  }
}

function statusDot(status: PipelineStatus | string): string {
  switch (status.toLowerCase()) {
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
      return 'bg-muted-foreground';
  }
}

function escapeCsv(value: unknown): string {
  const text = String(value ?? '');

  return `"${text.replace(/"/g, '""')}"`;
}

function whatsappNumber(value: string): string {
  return value.replace(/\D/g, '');
}

export const AdminLeadsPage: FC = () => {
  const [leads, setLeads] = useState<LeadRecord[]>(
    () => storageService.getLeads(),
  );

  const [search, setSearch] = useState('');

  const [statusFilter, setStatusFilter] =
    useState<PipelineStatus | 'all'>('all');

  const [selectedLead, setSelectedLead] =
    useState<LeadRecord | null>(null);

  const [noteText, setNoteText] = useState('');

  const [isRefreshing, setIsRefreshing] =
    useState(false);

  const refreshLeads = useCallback(() => {
    setIsRefreshing(true);

    try {
      setLeads(storageService.getLeads());

      if (selectedLead) {
        const refreshed = storageService
          .getLeads()
          .find(
            (lead) =>
              lead.id === selectedLead.id,
          );

        if (refreshed) {
          setSelectedLead(refreshed);
        }
      }
    } finally {
      window.setTimeout(() => {
        setIsRefreshing(false);
      }, 300);
    }
  }, [selectedLead]);

  useEffect(() => {
    refreshLeads();
  }, [refreshLeads]);

  const sortedLeads = useMemo(
    () =>
      [...leads].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime(),
      ),
    [leads],
  );

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sortedLeads.filter((lead) => {
      const matchesSearch =
        !query ||
        [
          lead.name,
          lead.email,
          lead.mobile,
          lead.source,
          lead.service,
          lead.requirement,
          lead.pageUrl,
        ]
          .map((value) =>
            normalize(value).toLowerCase(),
          )
          .some((value) =>
            value.includes(query),
          );

      const matchesStatus =
        statusFilter === 'all' ||
        lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, sortedLeads, statusFilter]);

  const totalLeads = leads.length;

  const newCount = useMemo(
    () =>
      leads.filter(
        (lead) => lead.status === 'New',
      ).length,
    [leads],
  );

  const contactedCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Contacted',
      ).length,
    [leads],
  );

  const qualifiedCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Qualified',
      ).length,
    [leads],
  );

  const proposalCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Proposal',
      ).length,
    [leads],
  );

  const negotiationCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Negotiation',
      ).length,
    [leads],
  );

  const wonCount = useMemo(
    () =>
      leads.filter(
        (lead) => lead.status === 'Won',
      ).length,
    [leads],
  );

  const lostCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Lost',
      ).length,
    [leads],
  );

  const closedCount = useMemo(
    () =>
      leads.filter(
        (lead) =>
          lead.status === 'Closed',
      ).length,
    [leads],
  );

  const activePipeline =
    newCount +
    contactedCount +
    qualifiedCount +
    proposalCount +
    negotiationCount;

  const conversionRate =
    totalLeads > 0
      ? Math.round(
          (wonCount / totalLeads) * 100,
        )
      : 0;

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };

  const handleStatusChange = (
    id: string,
    newStatus: PipelineStatus,
  ) => {
    storageService.updateLeadStatus(
      id,
      newStatus,
    );

    const updated = storageService.getLeads();

    setLeads(updated);

    const updatedSelected = updated.find(
      (lead) => lead.id === id,
    );

    if (updatedSelected) {
      setSelectedLead(updatedSelected);
    }

    toast.success(
      `Lead moved to ${newStatus}.`,
    );
  };

  const handleAddNote = () => {
    if (!selectedLead) {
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

    storageService.addLeadNote(
      selectedLead.id,
      note,
    );

    const updated =
      storageService.getLeads();

    setLeads(updated);

    const refreshed = updated.find(
      (lead) =>
        lead.id === selectedLead.id,
    );

    if (refreshed) {
      setSelectedLead(refreshed);
    }

    setNoteText('');

    toast.success(
      'Activity note added to the lead.',
    );
  };

  const handleExportCSV = () => {
    if (leads.length === 0) {
      toast.info(
        'There are no lead records to export.',
      );
      return;
    }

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

    const rows = sortedLeads.map(
      (lead) =>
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

    const url =
      URL.createObjectURL(blob);

    const anchor =
      document.createElement('a');

    anchor.href = url;
    anchor.download = `adyanta-leads-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    URL.revokeObjectURL(url);

    toast.success(
      `${leads.length} lead records exported.`,
    );
  };

  const openWhatsApp = (
    lead: LeadRecord,
  ) => {
    const number = whatsappNumber(
      lead.mobile,
    );

    if (!number) {
      toast.error(
        'No valid mobile number is available for this lead.',
      );
      return;
    }

    const message = encodeURIComponent(
      `Hello ${lead.name}, this is ADYANTA Technologies regarding your enquiry.`,
    );

    window.open(
      `https://wa.me/${number}?text=${message}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const notes = selectedLead
    ? Array.isArray(selectedLead.notes)
      ? selectedLead.notes
      : selectedLead.notes
        ? [selectedLead.notes]
        : []
    : [];

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-[1500px] space-y-6">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent" />

          <div className="relative flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
                <Users className="h-7 w-7" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                  CRM Operations
                </p>

                <h1 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Lead Management CRM
                </h1>

                <p className="mt-2 max-w-4xl text-xs leading-6 text-muted-foreground">
                  Manage inbound enquiries across website forms,
                  chatbot, quote requests and other recorded
                  acquisition channels from one professional
                  pipeline workspace.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={refreshLeads}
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

              <Button
                type="button"
                onClick={handleExportCSV}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </Button>
            </div>
          </div>
        </section>

        {/* KPI Summary */}
        <section
          aria-label="Lead management metrics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            icon={Users}
            label="Total Leads"
            value={totalLeads}
            description={`${newCount} new enquiries`}
            iconClass="text-amber-500"
            iconBg="bg-amber-500/10"
          />

          <MetricCard
            icon={Target}
            label="Active Pipeline"
            value={activePipeline}
            description={`${qualifiedCount} qualified`}
            iconClass="text-violet-500"
            iconBg="bg-violet-500/10"
          />

          <MetricCard
            icon={TrendingUp}
            label="Won"
            value={wonCount}
            description={`${conversionRate}% recorded conversion`}
            iconClass="text-emerald-500"
            iconBg="bg-emerald-500/10"
          />

          <MetricCard
            icon={BarChart3}
            label="Proposal Stage"
            value={proposalCount + negotiationCount}
            description={`${negotiationCount} in negotiation`}
            iconClass="text-sky-500"
            iconBg="bg-sky-500/10"
          />
        </section>

        {/* Pipeline Strip */}
        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Pipeline Distribution
              </p>

              <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                Current Lead Stages
              </h2>
            </div>

            <span className="text-[10px] text-muted-foreground">
              {filteredLeads.length} visible records
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-9">
            {PIPELINE_STATUSES.map(
              (status) => {
                const count =
                  leads.filter(
                    (lead) =>
                      lead.status === status,
                  ).length;

                const active =
                  statusFilter === status;

                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() =>
                      setStatusFilter(
                        active
                          ? 'all'
                          : status,
                      )
                    }
                    className={[
                      'rounded-xl border px-3 py-3 text-left transition-all',
                      'focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2',
                      active
                        ? 'border-amber-500 bg-amber-500/10 shadow-sm'
                        : 'border-border bg-muted/20 hover:border-amber-500/30 hover:bg-muted/40',
                    ].join(' ')}
                    aria-pressed={active}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${statusDot(
                          status,
                        )}`}
                      />

                      <span className="font-display text-lg font-bold text-foreground">
                        {count}
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {status}
                    </p>
                  </button>
                );
              },
            )}
          </div>
        </section>

        {/* Filters */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="relative min-w-0 flex-1 xl:max-w-xl">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search name, email, phone, source, service or requirement..."
                  className="h-10 pl-9 pr-9 text-sm focus-visible:ring-amber-500"
                  aria-label="Search leads"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() =>
                      setSearch('')
                    }
                    className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                    aria-label="Clear lead search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                <Filter className="h-3.5 w-3.5" />
                Filters
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value as
                        | PipelineStatus
                        | 'all',
                    )
                  }
                  className="h-10 appearance-none rounded-md border border-border bg-background px-3 pr-9 text-xs font-medium text-foreground outline-none transition focus:ring-2 focus:ring-amber-500"
                  aria-label="Filter leads by status"
                >
                  <option value="all">
                    All statuses
                  </option>

                  {PIPELINE_STATUSES.map(
                    (status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ),
                  )}
                </select>

                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              </div>

              {(search ||
                statusFilter !== 'all') && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearFilters}
                  className="h-10 rounded-md border-amber-500 px-3 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] dark:text-amber-400"
                >
                  Clear
                </Button>
              )}

              <span className="text-[10px] text-muted-foreground">
                {filteredLeads.length} of{' '}
                {totalLeads} leads
              </span>
            </div>
          </div>
        </section>

        {/* Main CRM Workspace */}
        <section
          className={[
            'grid grid-cols-1 gap-6',
            selectedLead
              ? 'xl:grid-cols-[1.55fr_0.95fr]'
              : '',
          ].join(' ')}
        >
          {/* Lead Table */}
          <div className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  Lead Queue
                </h2>

                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Newest enquiries are shown first.
                </p>
              </div>

              <span className="hidden rounded-full bg-muted px-2.5 py-1 text-[9px] font-semibold text-muted-foreground sm:inline-flex">
                {filteredLeads.length} records
              </span>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="p-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                  <Search className="h-6 w-6" />
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-foreground">
                  No matching leads
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
                  Adjust the search or pipeline filter to view other
                  lead records.
                </p>

                {(search ||
                  statusFilter !== 'all') && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearFilters}
                    className="mt-5 rounded-md border-amber-500 text-xs font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] dark:text-amber-400"
                  >
                    Clear Filters
                  </Button>
                )}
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
                        Pipeline
                      </th>
                      <th className="px-5 py-3">
                        Requirement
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
                    {filteredLeads.map(
                      (lead) => {
                        const selected =
                          selectedLead?.id ===
                          lead.id;

                        return (
                          <tr
                            key={lead.id}
                            onClick={() =>
                              setSelectedLead(
                                lead,
                              )
                            }
                            className={[
                              'cursor-pointer transition-colors',
                              selected
                                ? 'bg-amber-500/5'
                                : 'hover:bg-muted/20',
                            ].join(' ')}
                          >
                            <td className="px-5 py-4">
                              <div className="max-w-[220px]">
                                <p className="truncate text-xs font-bold text-foreground">
                                  {lead.name}
                                </p>

                                <p className="mt-1 truncate text-[10px] text-muted-foreground">
                                  {lead.email}
                                </p>

                                <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                                  {lead.mobile}
                                </p>
                              </div>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex flex-wrap gap-1.5">
                                <span className="rounded-full border border-border bg-muted/40 px-2.5 py-1 font-mono text-[9px] font-medium text-muted-foreground">
                                  {lead.source}
                                </span>
                              </div>
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className={[
                                  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide',
                                  statusStyles(
                                    lead.status,
                                  ),
                                ].join(' ')}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${statusDot(
                                    lead.status,
                                  )}`}
                                />

                                {lead.status}
                              </span>
                            </td>

                            <td className="max-w-[230px] px-5 py-4">
                              <p className="truncate text-xs text-foreground">
                                {lead.service ||
                                  lead.requirement ||
                                  'General enquiry'}
                              </p>

                              {lead.service &&
                                lead.requirement && (
                                  <p className="mt-1 line-clamp-1 text-[10px] text-muted-foreground">
                                    {lead.requirement}
                                  </p>
                                )}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4">
                              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                                <Clock3 className="h-3 w-3" />
                                {formatDate(
                                  lead.createdAt,
                                )}
                              </div>
                            </td>

                            <td className="px-5 py-4">
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={(
                                  event,
                                ) => {
                                  event.stopPropagation();
                                  setSelectedLead(
                                    lead,
                                  );
                                }}
                                className="h-8 rounded-md px-2.5 text-[10px] font-bold text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                              >
                                Inspect
                                <ArrowUpRight className="ml-1 h-3 w-3" />
                              </Button>
                            </td>
                          </tr>
                        );
                      },
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Detail Panel */}
          {selectedLead && (
            <aside className="min-w-0 rounded-3xl border border-border bg-card shadow-sm">
              <div className="sticky top-0 z-10 rounded-t-3xl border-b border-border bg-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                      Lead Dossier
                    </p>

                    <h2 className="mt-1 truncate font-display text-xl font-bold text-foreground">
                      {selectedLead.name}
                    </h2>

                    <p className="mt-1 font-mono text-[9px] text-muted-foreground">
                      ID: {selectedLead.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedLead(null)
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    aria-label="Close lead details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide',
                      statusStyles(
                        selectedLead.status,
                      ),
                    ].join(' ')}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusDot(
                        selectedLead.status,
                      )}`}
                    />
                    {selectedLead.status}
                  </span>

                  <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-[9px] font-medium text-muted-foreground">
                    {selectedLead.source}
                  </span>
                </div>
              </div>

              <div className="space-y-6 p-5">
                {/* Direct Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <ActionButton
                    icon={Phone}
                    label="Call"
                    href={`tel:${normalize(
                      selectedLead.mobile,
                    ).replace(/\s+/g, '')}`}
                    disabled={
                      !normalize(
                        selectedLead.mobile,
                      )
                    }
                  />

                  <ActionButton
                    icon={Mail}
                    label="Email"
                    href={`mailto:${normalize(
                      selectedLead.email,
                    )}`}
                    disabled={
                      !normalize(
                        selectedLead.email,
                      )
                    }
                  />

                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        selectedLead,
                      )
                    }
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-2 py-3 text-emerald-700 transition hover:bg-emerald-500/10 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-emerald-400"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span className="text-[9px] font-bold">
                      WhatsApp
                    </span>
                  </button>
                </div>

                {/* Lead Information */}
                <section>
                  <SectionLabel label="Contact Information" />

                  <div className="mt-3 space-y-2">
                    <InfoRow
                      label="Email"
                      value={
                        normalize(
                          selectedLead.email,
                        ) || '—'
                      }
                    />

                    <InfoRow
                      label="Mobile"
                      value={
                        normalize(
                          selectedLead.mobile,
                        ) || '—'
                      }
                    />

                    <InfoRow
                      label="Source"
                      value={
                        normalize(
                          selectedLead.source,
                        ) || '—'
                      }
                    />

                    <InfoRow
                      label="Created"
                      value={formatDateTime(
                        selectedLead.createdAt,
                      )}
                    />
                  </div>
                </section>

                {/* Pipeline */}
                <section>
                  <SectionLabel label="Pipeline Progression" />

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {PIPELINE_STATUSES.map(
                      (status) => {
                        const active =
                          selectedLead.status ===
                          status;

                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                selectedLead.id,
                                status,
                              )
                            }
                            className={[
                              'rounded-md px-2.5 py-1.5 text-[9px] font-bold transition-all',
                              'focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2',
                              active
                                ? 'bg-amber-500 text-[#071A3D] shadow-sm'
                                : 'border border-border bg-muted/30 text-muted-foreground hover:border-amber-500/40 hover:bg-muted hover:text-foreground',
                            ].join(' ')}
                            aria-pressed={
                              active
                            }
                          >
                            {status}
                          </button>
                        );
                      },
                    )}
                  </div>
                </section>

                {/* Requirement */}
                <section>
                  <SectionLabel label="Requirement Dossier" />

                  <div className="mt-3 rounded-2xl border border-border bg-muted/20 p-4">
                    {selectedLead.service && (
                      <div className="mb-3">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                          Service / Scope
                        </span>

                        <p className="mt-1 text-xs font-semibold text-foreground">
                          {selectedLead.service}
                        </p>
                      </div>
                    )}

                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                        Requirement
                      </span>

                      <p className="mt-1 whitespace-pre-wrap text-xs leading-6 text-muted-foreground">
                        {selectedLead.requirement ||
                          'No requirement details provided.'}
                      </p>
                    </div>

                    {selectedLead.pageUrl && (
                      <div className="mt-4 border-t border-border/60 pt-3">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                          Captured Page
                        </span>

                        <a
                          href={
                            selectedLead.pageUrl
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block break-all text-[10px] font-mono text-amber-600 hover:underline dark:text-amber-400"
                        >
                          {selectedLead.pageUrl}
                        </a>
                      </div>
                    )}
                  </div>
                </section>

                {/* Activity */}
                <section>
                  <div className="flex items-center justify-between gap-3">
                    <SectionLabel label="Activity Log" />

                    <span className="text-[9px] text-muted-foreground">
                      {notes.length} note
                      {notes.length === 1
                        ? ''
                        : 's'}
                    </span>
                  </div>

                  <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                    {notes.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-border bg-muted/10 p-5 text-center">
                        <MessageSquare className="mx-auto h-5 w-5 text-muted-foreground" />

                        <p className="mt-2 text-[10px] text-muted-foreground">
                          No internal activity notes yet.
                        </p>
                      </div>
                    ) : (
                      notes.map(
                        (note, index) => (
                          <div
                            key={`${index}-${note}`}
                            className="rounded-xl border border-border bg-muted/20 p-3"
                          >
                            <div className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />

                              <p className="whitespace-pre-wrap text-[10px] leading-5 text-muted-foreground">
                                {note}
                              </p>
                            </div>
                          </div>
                        ),
                      )
                    )}
                  </div>

                  <div className="mt-3 space-y-2">
                    <Textarea
                      value={noteText}
                      onChange={(event) =>
                        setNoteText(
                          event.target.value,
                        )
                      }
                      rows={3}
                      maxLength={1000}
                      placeholder="Add an internal follow-up note, meeting summary or next action..."
                      className="resize-y text-xs leading-5 focus-visible:ring-amber-500"
                      aria-label="Internal lead activity note"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[9px] text-muted-foreground">
                        {noteText.length}/1000
                      </span>

                      <Button
                        type="button"
                        onClick={handleAddNote}
                        disabled={
                          !noteText.trim()
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Add Note
                      </Button>
                    </div>
                  </div>
                </section>

                {/* Governance */}
                <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-foreground">
                        CRM Governance
                      </p>

                      <p className="mt-1 text-[10px] leading-5 text-muted-foreground">
                        Keep notes factual and operational. Avoid
                        storing unnecessary sensitive information in
                        internal lead comments.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </aside>
          )}
        </section>
      </main>
    </AdminLayout>
  );
};

type MetricCardProps = {
  icon: typeof Users;
  label: string;
  value: number;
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
            {value.toLocaleString(
              'en-IN',
            )}
          </p>
        </div>

        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon
            className={`h-5 w-5 ${iconClass}`}
          />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-[10px] leading-4 text-muted-foreground">
        <Sparkles className="h-3 w-3 text-amber-500" />
        {description}
      </div>
    </article>
  );
};

type ActionButtonProps = {
  icon: typeof Phone;
  label: string;
  href: string;
  disabled?: boolean;
};

const ActionButton: FC<
  ActionButtonProps
> = ({
  icon: Icon,
  label,
  href,
  disabled = false,
}) => {
  if (disabled) {
    return (
      <button
        type="button"
        disabled
        className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-muted/20 px-2 py-3 text-muted-foreground opacity-50"
      >
        <Icon className="h-4 w-4" />
        <span className="text-[9px] font-bold">
          {label}
        </span>
      </button>
    );
  }

  return (
    <a
      href={href}
      className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-muted/20 px-2 py-3 text-foreground transition hover:border-amber-500/30 hover:bg-amber-500/5 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
    >
      <Icon className="h-4 w-4" />
      <span className="text-[9px] font-bold">
        {label}
      </span>
    </a>
  );
};

type SectionLabelProps = {
  label: string;
};

const SectionLabel: FC<
  SectionLabelProps
> = ({ label }) => {
  return (
    <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
      {label}
    </h3>
  );
};

type InfoRowProps = {
  label: string;
  value: string;
};

const InfoRow: FC<InfoRowProps> = ({
  label,
  value,
}) => {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-border/70 bg-muted/10 px-3 py-2.5">
      <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>

      <span className="max-w-[65%] break-all text-right text-[10px] font-medium text-foreground">
        {value}
      </span>
    </div>
  );
};