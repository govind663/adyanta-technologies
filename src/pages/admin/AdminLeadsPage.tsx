import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Edit3,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import { LeadRecord, PipelineStatus } from '@/types/adyanta';
import { toast } from 'sonner';

export const AdminLeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [noteText, setNoteText] = useState('');

  const statuses: PipelineStatus[] = [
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

  useEffect(() => {
    setLeads(storageService.getLeads());
  }, []);

  const handleStatusChange = (id: string, newStatus: PipelineStatus) => {
    storageService.updateLeadStatus(id, newStatus);
    setLeads(storageService.getLeads());
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    toast.success(`Lead marked as ${newStatus}`);
  };

  const handleAddNote = () => {
    if (!selectedLead || !noteText.trim()) return;
    storageService.addLeadNote(selectedLead.id, noteText);
    const updated = storageService.getLeads();
    setLeads(updated);
    const refreshed = updated.find((l) => l.id === selectedLead.id);
    if (refreshed) setSelectedLead(refreshed);
    setNoteText('');
    toast.success('Activity note appended to lead log.');
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Mobile', 'Source', 'Status', 'Service', 'Requirement', 'Created'];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name}"`,
      `"${l.email}"`,
      `"${l.mobile}"`,
      `"${l.source}"`,
      `"${l.status}"`,
      `"${l.service || ''}"`,
      `"${(l.requirement || '').replace(/"/g, '""')}"`,
      `"${l.createdAt}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `adyanta-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Leads exported to CSV.');
  };

  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.mobile.includes(search) ||
      l.requirement.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header & Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Lead Management CRM
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Multi-source pipeline tracking across Contact, Quotes, Services, Chatbot, and WhatsApp inquiries.
            </p>
          </div>

          <Button onClick={handleExportCSV} variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export Pipeline (CSV)
          </Button>
        </div>

        {/* Filters */}
        <div className="p-4 bg-card border border-border rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setStatusFilter('all')}
              className={`text-xs px-3 py-1 rounded-full font-medium cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              All ({leads.length})
            </button>
            {statuses.map((st) => {
              const count = leads.filter((l) => l.status === st).length;
              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`text-xs px-2.5 py-1 rounded-full font-medium cursor-pointer ${
                    statusFilter === st
                      ? 'bg-accent text-accent-foreground font-bold'
                      : 'bg-muted/60 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {st} ({count})
                </button>
              );
            })}
          </div>

          <div className="w-full md:w-64 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search leads by name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>

        {/* Split View: Leads List + Detail Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`${selectedLead ? 'lg:col-span-7' : 'lg:col-span-12'} bg-card border border-border rounded-xl overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-muted/40 text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                  <tr>
                    <th className="py-3 px-3">Lead Name</th>
                    <th className="py-3 px-3">Source</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Requirement</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredLeads.map((l) => (
                    <tr
                      key={l.id}
                      onClick={() => setSelectedLead(l)}
                      className={`cursor-pointer hover:bg-muted/40 transition-colors ${
                        selectedLead?.id === l.id ? 'bg-muted/60' : ''
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-foreground">
                        {l.name}
                        <span className="block text-[10px] font-mono text-muted-foreground font-normal">
                          {l.mobile}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-muted text-foreground/80 font-mono">
                          {l.source}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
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
                      <td className="py-3 px-3 text-muted-foreground max-w-[180px] truncate">
                        {l.requirement}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-accent"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLead(l);
                          }}
                        >
                          Inspect
                        </Button>
                      </td>
                    </tr>
                  ))}

                  {filteredLeads.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-muted-foreground">
                        No leads match this filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lead Detail Panel */}
          {selectedLead && (
            <div className="lg:col-span-5 bg-card border border-border rounded-xl p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {selectedLead.name}
                  </h3>
                  <p className="text-[11px] text-muted-foreground font-mono">
                    ID: {selectedLead.id} • {new Date(selectedLead.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Status Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
                  Pipeline Progression
                </label>
                <div className="flex flex-wrap gap-1">
                  {statuses.map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(selectedLead.id, st)}
                      className={`text-[10px] px-2 py-0.5 rounded font-medium cursor-pointer ${
                        selectedLead.status === st
                          ? 'bg-accent text-accent-foreground font-bold'
                          : 'bg-muted text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Direct Links */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`tel:${selectedLead.mobile.replace(/\s+/g, '')}`}
                  className="p-2 rounded bg-muted/40 border border-border flex items-center gap-1.5 text-foreground hover:text-accent font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  {selectedLead.mobile}
                </a>

                <a
                  href={`mailto:${selectedLead.email}`}
                  className="p-2 rounded bg-muted/40 border border-border flex items-center gap-1.5 text-foreground hover:text-accent truncate font-mono"
                >
                  <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="truncate">{selectedLead.email}</span>
                </a>
              </div>

              {/* Requirement Dossier */}
              <div className="p-3.5 rounded-lg bg-muted/30 border border-border space-y-1.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Inquiry Requirement
                </span>
                <p className="text-foreground leading-relaxed">
                  {selectedLead.requirement}
                </p>
                {selectedLead.service && (
                  <p className="text-[11px] text-accent font-medium">
                    Tagged Service: {selectedLead.service}
                  </p>
                )}
                {selectedLead.pageUrl && (
                  <p className="text-[10px] text-muted-foreground font-mono">
                    Captured on: {selectedLead.pageUrl}
                  </p>
                )}
              </div>

              {/* Activity Log & Notes */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Follow-Up Activity Log
                </span>

                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {selectedLead.notes && (Array.isArray(selectedLead.notes) ? selectedLead.notes.length > 0 : Boolean(selectedLead.notes)) ? (
                    (Array.isArray(selectedLead.notes) ? selectedLead.notes : [selectedLead.notes]).map((n: string, i: number) => (
                      <div key={i} className="p-2 rounded bg-muted/50 text-[11px] text-foreground">
                        • {n}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground italic">No internal notes yet.</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Textarea
                    rows={2}
                    placeholder="Append internal note or meeting summary..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="text-xs"
                  />
                  <Button onClick={handleAddNote} size="sm" className="w-full text-xs">
                    Append Activity Note
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
