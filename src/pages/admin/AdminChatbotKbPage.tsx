import {
  useEffect,
  useMemo,
  useState,
  type FC,
  type FormEvent,
} from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Hash,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
  Sparkles,
  BookOpenText,
  Tags,
  ChevronRight,
} from 'lucide-react';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import type { ChatbotKnowledgeItem } from '@/types/adyanta';
import { toast } from 'sonner';

const MAX_TOPIC_LENGTH = 120;
const MAX_KEYWORDS_LENGTH = 500;
const MAX_ANSWER_LENGTH = 2000;

type KnowledgeForm = {
  topic: string;
  keywords: string;
  answer: string;
};

const EMPTY_FORM: KnowledgeForm = {
  topic: '',
  keywords: '',
  answer: '',
};

function normalizeText(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value).trim();
  }
  return '';
}

function safeErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

function loadKnowledge(): ChatbotKnowledgeItem[] {
  try {
    const result = storageService.getChatbotKnowledge();
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error('Could not load chatbot knowledge base:', error);
    return [];
  }
}

function StatCard({
  label,
  value,
  description,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number;
  description: string;
  icon: typeof Bot;
  accent: string;
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-lg shadow-slate-900/[0.04] transition duration-200 hover:-translate-y-0.5 hover:shadow-xl">
      <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">{label}</p>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-[#102347]">
            {new Intl.NumberFormat('en-IN').format(value)}
          </p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-100 text-[#936711] shadow-sm">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3">
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88925]" />
        <p className="text-[11px] leading-5 text-slate-500">{description}</p>
      </div>
    </article>
  );
}

export const AdminChatbotKbPage: FC = () => {
  const [kbList, setKbList] = useState<ChatbotKnowledgeItem[]>(loadKnowledge);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ChatbotKnowledgeItem | null>(null);
  const [newItem, setNewItem] = useState<KnowledgeForm>(EMPTY_FORM);

  const loadKnowledgeBase = () => {
    const latest = loadKnowledge();
    setKbList(latest);
    return latest;
  };

  useEffect(() => {
    loadKnowledgeBase();
  }, []);

  useEffect(() => {
    if (!showAddModal && !deleteTarget) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || isSaving || isDeleting) return;
      if (deleteTarget) setDeleteTarget(null);
      else setShowAddModal(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [showAddModal, deleteTarget, isSaving, isDeleting]);

  const filteredKb = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return kbList;

    return kbList.filter((item) => {
      const topic = normalizeText(item.topic).toLowerCase();
      const answer = normalizeText(item.answer).toLowerCase();
      const category = normalizeText(item.category).toLowerCase();
      const keywords = Array.isArray(item.keywords) ? item.keywords : [];
      return topic.includes(query) || answer.includes(query) || category.includes(query) ||
        keywords.some((keyword) => normalizeText(keyword).toLowerCase().includes(query));
    });
  }, [kbList, search]);

  const verifiedCount = useMemo(
    () => kbList.filter((item) => item.verified).length,
    [kbList],
  );

  const keywordCount = useMemo(
    () => new Set(kbList.flatMap((item) => Array.isArray(item.keywords) ? item.keywords : [])).size,
    [kbList],
  );

  const resetForm = () => setNewItem({ ...EMPTY_FORM });

  const closeAddModal = () => {
    if (isSaving) return;
    setShowAddModal(false);
    resetForm();
  };

  const handleAddItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    const topic = newItem.topic.trim();
    const answer = newItem.answer.trim();
    const keywordInput = newItem.keywords.trim();

    if (!topic) {
      toast.error('Topic title is required.');
      return;
    }
    if (!answer) {
      toast.error('A factual answer is required.');
      return;
    }
    if (topic.length > MAX_TOPIC_LENGTH) {
      toast.error(`Topic title must be ${MAX_TOPIC_LENGTH} characters or fewer.`);
      return;
    }
    if (answer.length > MAX_ANSWER_LENGTH) {
      toast.error(`Answer must be ${MAX_ANSWER_LENGTH} characters or fewer.`);
      return;
    }
    if (newItem.keywords.length > MAX_KEYWORDS_LENGTH) {
      toast.error(`Keywords must be ${MAX_KEYWORDS_LENGTH} characters or fewer.`);
      return;
    }

    const keywords = Array.from(new Set(
      keywordInput
        .split(',')
        .map((keyword) => keyword.trim().slice(0, 80))
        .filter(Boolean),
    ));

    const duplicate = kbList.some(
      (item) => normalizeText(item.topic).toLowerCase() === topic.toLowerCase(),
    );
    if (duplicate) {
      toast.error('A knowledge entry with this topic already exists.');
      return;
    }

    setIsSaving(true);
    try {
      const created: ChatbotKnowledgeItem = {
        id: `kb-${Date.now()}`,
        category: 'General',
        topic,
        keywords,
        answer,
        verified: true,
      };

      storageService.addChatbotKnowledgeItem(created);
      loadKnowledgeBase();
      setShowAddModal(false);
      resetForm();
      toast.success('Knowledge entry added successfully. Please keep its information verified and current.');
    } catch (error: unknown) {
      console.error('Failed to save chatbot knowledge:', error);
      toast.error(safeErrorMessage(error, 'Unable to save the knowledge entry. Please try again.'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteItem = (item: ChatbotKnowledgeItem) => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      storageService.deleteChatbotKnowledgeItem(item.id);
      loadKnowledgeBase();
      setDeleteTarget(null);
      toast.success('Knowledge entry removed.');
    } catch (error: unknown) {
      console.error('Failed to delete chatbot knowledge:', error);
      toast.error(safeErrorMessage(error, 'Unable to remove this knowledge entry. Please try again.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-[1500px] space-y-6 pb-8">
        {/* ADYANTA branded hero */}
        <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] p-5 text-white shadow-xl shadow-[#071A3D]/15 sm:p-7 lg:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute right-16 top-8 -z-10 h-36 w-36 rounded-full border border-amber-300/20" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[-90px] right-[25%] -z-10 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" /> ADYANTA · AI OPERATIONS
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-300 shadow-inner sm:h-14 sm:w-14">
                  <Bot className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">AI Chatbot Knowledge Base</h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100/75">
                    Maintain approved company facts, trigger keywords and clear answers used by the ADYANTA AI assistant.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-blue-100/70">
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_currentColor]" /> Knowledge workspace ready</span>
                <span className="inline-flex items-center gap-1.5"><BookOpenText className="h-3.5 w-3.5" /> {kbList.length} entries maintained locally</span>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 px-5 py-3 text-sm font-bold text-[#071A3D] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:from-amber-200 hover:to-yellow-300"
            >
              <Plus className="h-4 w-4" /> Add Knowledge Entry
            </Button>
          </div>
        </header>

        {/* Grounding guardrail */}
        <section aria-label="AI grounding guardrails" className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-white text-[#936711] shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#5B430E]">Grounding &amp; Verification Guardrail</h2>
              <p className="mt-1 text-xs leading-5 text-amber-900/75">
                Store factual, reviewable information only. Avoid invented statistics, unverified certifications, unsupported client claims or promises. Review entries periodically so answers remain accurate.
              </p>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <section aria-label="Knowledge base statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Knowledge Entries" value={kbList.length} description="Topics and answers available in this workspace." icon={Bot} accent="bg-gradient-to-r from-[#071A3D] to-[#24549A]" />
          <StatCard label="Verified Entries" value={verifiedCount} description="Entries currently marked as verified in storage." icon={CheckCircle2} accent="bg-gradient-to-r from-emerald-500 to-teal-500" />
          <StatCard label="Unique Trigger Keywords" value={keywordCount} description="Distinct terms used to match likely customer questions." icon={Tags} accent="bg-gradient-to-r from-amber-400 to-[#B88925]" />
        </section>

        {/* Search */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-md shadow-slate-900/[0.03] sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <Input
                type="search"
                placeholder="Search topics, answers, categories or keywords…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-11 border-slate-200 bg-slate-50/70 pl-9 pr-9 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:border-amber-400 focus-visible:ring-4 focus-visible:ring-amber-400/10"
                aria-label="Search chatbot knowledge base"
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="shrink-0 text-xs text-slate-500" aria-live="polite">
              Showing <span className="font-bold text-[#102347]">{filteredKb.length}</span> of <span className="font-bold text-[#102347]">{kbList.length}</span> entries
            </p>
          </div>
        </section>

        {/* Knowledge cards */}
        {filteredKb.length === 0 ? (
          <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-100 text-[#936711]">
              <Search className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#102347]">{search ? 'No matching knowledge entries' : 'No knowledge entries yet'}</h2>
            <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500">
              {search ? 'Try another topic, keyword or answer phrase.' : 'Add a verified entry to give the assistant reviewed company information to work from.'}
            </p>
            {search ? (
              <Button type="button" onClick={() => setSearch('')} variant="outline" className="mt-5 border-amber-300 text-[#8B6518] hover:bg-amber-50">Clear search</Button>
            ) : (
              <Button type="button" onClick={() => setShowAddModal(true)} className="mt-5 gap-2 bg-amber-400 font-bold text-[#071A3D] hover:bg-amber-300"><Plus className="h-4 w-4" /> Add knowledge entry</Button>
            )}
          </section>
        ) : (
          <section aria-label="Knowledge base entries" className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {filteredKb.map((item) => (
              <article key={item.id} className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/[0.03] transition duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-xl">
                <div className="h-1 bg-gradient-to-r from-[#071A3D] via-[#24549A] to-amber-400" />
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#8B6518]">{normalizeText(item.category) || 'General'}</span>
                        {item.verified ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700"><CheckCircle2 className="h-3 w-3" /> Verified</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-500">Review required</span>
                        )}
                      </div>
                      <h2 className="mt-3 break-words font-display text-base font-bold leading-6 text-[#102347]">{item.topic}</h2>
                    </div>
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400 transition group-hover:bg-amber-50 group-hover:text-[#936711] sm:flex"><BookOpenText className="h-5 w-5" /></div>
                  </div>

                  {Array.isArray(item.keywords) && item.keywords.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500"><Hash className="h-3.5 w-3.5 text-[#B88925]" /> Trigger keywords</div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.keywords.map((keyword, index) => (
                          <span key={`${item.id}-${keyword}-${index}`} className="max-w-full break-words rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600">{keyword}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Approved answer</div>
                    <p className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-600">{item.answer}</p>
                  </div>
                </div>
                <footer className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3 sm:px-6">
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-400"><ShieldCheck className="h-3.5 w-3.5" /> Knowledge source</span>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setDeleteTarget(item)} className="h-8 rounded-lg px-3 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 focus-visible:ring-rose-500">
                    <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Remove <ChevronRight className="ml-1 h-3 w-3 opacity-50" />
                  </Button>
                </footer>
              </article>
            ))}
          </section>
        )}

        <footer className="flex flex-col gap-2 border-t border-slate-200 px-1 pt-4 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold tracking-wide">ADYANTA TECHNOLOGIES · BUILD SMARTER. GROW FASTER.</p>
          <p>Knowledge entries are stored using the current application storage service.</p>
        </footer>

        {/* Add modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06142C]/70 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeAddModal(); }}>
            <section role="dialog" aria-modal="true" aria-labelledby="add-knowledge-title" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-black/25">
              <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#071A3D] to-[#24549A] text-amber-200"><Bot className="h-5 w-5" /></div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">Knowledge curation</p>
                    <h2 id="add-knowledge-title" className="mt-1 text-lg font-bold text-[#102347]">Add grounding entry</h2>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Provide a concise answer that the team can verify.</p>
                  </div>
                </div>
                <button type="button" onClick={closeAddModal} disabled={isSaving} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50" aria-label="Close add knowledge dialog"><X className="h-4 w-4" /></button>
              </header>

              <form onSubmit={handleAddItem} className="space-y-5 p-5 sm:p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><label htmlFor="kb-topic" className="text-xs font-bold text-slate-700">Topic title <span className="text-rose-500">*</span></label><span className="text-[10px] tabular-nums text-slate-400">{newItem.topic.length}/{MAX_TOPIC_LENGTH}</span></div>
                  <Input id="kb-topic" name="topic" value={newItem.topic} maxLength={MAX_TOPIC_LENGTH} onChange={(event) => setNewItem((current) => ({ ...current, topic: event.target.value }))} placeholder="e.g. Corporate office location" className="h-11 border-slate-200 focus-visible:border-amber-400 focus-visible:ring-4 focus-visible:ring-amber-400/10" required disabled={isSaving} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><label htmlFor="kb-keywords" className="text-xs font-bold text-slate-700">Trigger keywords</label><span className="text-[10px] text-slate-400">Comma separated · {newItem.keywords.length}/{MAX_KEYWORDS_LENGTH}</span></div>
                  <Input id="kb-keywords" name="keywords" value={newItem.keywords} maxLength={MAX_KEYWORDS_LENGTH} onChange={(event) => setNewItem((current) => ({ ...current, keywords: event.target.value }))} placeholder="office, address, location, contact" className="h-11 border-slate-200 focus-visible:border-amber-400 focus-visible:ring-4 focus-visible:ring-amber-400/10" disabled={isSaving} />
                  <p className="text-[10px] leading-4 text-slate-400">Use natural phrases that customers are likely to search or ask.</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><label htmlFor="kb-answer" className="text-xs font-bold text-slate-700">Grounded factual answer <span className="text-rose-500">*</span></label><span className="text-[10px] tabular-nums text-slate-400">{newItem.answer.length}/{MAX_ANSWER_LENGTH}</span></div>
                  <Textarea id="kb-answer" name="answer" rows={7} value={newItem.answer} maxLength={MAX_ANSWER_LENGTH} onChange={(event) => setNewItem((current) => ({ ...current, answer: event.target.value }))} placeholder="Write a precise answer based on reviewed company information…" className="resize-y border-slate-200 text-sm leading-6 focus-visible:border-amber-400 focus-visible:ring-4 focus-visible:ring-amber-400/10" required disabled={isSaving} />
                </div>

                <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4">
                  <div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B88925]" /><p className="text-[11px] leading-5 text-amber-900/75">Only mark information as verified after it has been reviewed. Do not add unsupported claims or sensitive personal information.</p></div>
                </div>

                <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                  <Button type="button" variant="outline" onClick={closeAddModal} disabled={isSaving} className="border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</Button>
                  <Button type="submit" disabled={isSaving} className="gap-2 bg-gradient-to-r from-amber-300 to-yellow-400 font-bold text-[#071A3D] shadow-sm hover:from-amber-200 hover:to-yellow-300 disabled:opacity-60"><CheckCircle2 className="h-4 w-4" />{isSaving ? 'Saving…' : 'Save knowledge entry'}</Button>
                </footer>
              </form>
            </section>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteTarget && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#06142C]/70 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !isDeleting) setDeleteTarget(null); }}>
            <section role="alertdialog" aria-modal="true" aria-labelledby="delete-knowledge-title" className="w-full max-w-md rounded-2xl border border-white/50 bg-white p-6 shadow-2xl shadow-black/25">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600"><Trash2 className="h-5 w-5" /></div>
              <h2 id="delete-knowledge-title" className="mt-4 text-lg font-bold text-[#102347]">Remove knowledge entry?</h2>
              <p className="mt-2 break-words text-xs leading-6 text-slate-500">This will remove <strong className="text-slate-800">“{deleteTarget.topic}”</strong> from the current chatbot knowledge base.</p>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" disabled={isDeleting} onClick={() => setDeleteTarget(null)} className="border-slate-200">Cancel</Button>
                <Button type="button" disabled={isDeleting} onClick={() => handleDeleteItem(deleteTarget)} className="gap-2 bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-60"><Trash2 className="h-4 w-4" />{isDeleting ? 'Removing…' : 'Remove entry'}</Button>
              </div>
            </section>
          </div>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminChatbotKbPage;
