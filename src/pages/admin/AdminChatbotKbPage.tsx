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

export const AdminChatbotKbPage: FC = () => {
  const [kbList, setKbList] = useState<ChatbotKnowledgeItem[]>([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] =
    useState<ChatbotKnowledgeItem | null>(null);

  const [newItem, setNewItem] = useState({
    topic: '',
    keywords: '',
    answer: '',
  });

  const loadKnowledgeBase = () => {
    setKbList(storageService.getChatbotKnowledge());
  };

  useEffect(() => {
    loadKnowledgeBase();
  }, []);

  useEffect(() => {
    if (!showAddModal && !deleteTarget) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (deleteTarget) {
          setDeleteTarget(null);
          return;
        }

        setShowAddModal(false);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showAddModal, deleteTarget]);

  useEffect(() => {
    if (showAddModal || deleteTarget) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [showAddModal, deleteTarget]);

  const filteredKb = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return kbList;
    }

    return kbList.filter((item) => {
      const topicMatch = item.topic
        .toLowerCase()
        .includes(normalizedSearch);

      const answerMatch = item.answer
        .toLowerCase()
        .includes(normalizedSearch);

      const keywordMatch = item.keywords.some((keyword) =>
        keyword.toLowerCase().includes(normalizedSearch),
      );

      const categoryMatch = item.category
        .toLowerCase()
        .includes(normalizedSearch);

      return (
        topicMatch ||
        answerMatch ||
        keywordMatch ||
        categoryMatch
      );
    });
  }, [kbList, search]);

  const verifiedCount = useMemo(
    () => kbList.filter((item) => item.verified).length,
    [kbList],
  );

  const keywordCount = useMemo(
    () =>
      new Set(
        kbList.flatMap((item) => item.keywords),
      ).size,
    [kbList],
  );

  const resetForm = () => {
    setNewItem({
      topic: '',
      keywords: '',
      answer: '',
    });
  };

  const closeAddModal = () => {
    if (isSaving) {
      return;
    }

    setShowAddModal(false);
    resetForm();
  };

  const handleAddItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const topic = newItem.topic.trim();
    const answer = newItem.answer.trim();

    if (!topic) {
      toast.error('Topic title is required.');
      return;
    }

    if (!answer) {
      toast.error('A grounded factual answer is required.');
      return;
    }

    if (topic.length > MAX_TOPIC_LENGTH) {
      toast.error(
        `Topic title must be ${MAX_TOPIC_LENGTH} characters or fewer.`,
      );
      return;
    }

    if (answer.length > MAX_ANSWER_LENGTH) {
      toast.error(
        `Answer must be ${MAX_ANSWER_LENGTH} characters or fewer.`,
      );
      return;
    }

    const keywords = Array.from(
      new Set(
        newItem.keywords
          .split(',')
          .map((keyword) => keyword.trim())
          .filter(Boolean)
          .map((keyword) => keyword.slice(0, 80)),
      ),
    );

    if (newItem.keywords.length > MAX_KEYWORDS_LENGTH) {
      toast.error(
        `Keywords must be ${MAX_KEYWORDS_LENGTH} characters or fewer.`,
      );
      return;
    }

    const normalizedTopic = topic.toLowerCase();

    const duplicate = kbList.some(
      (item) =>
        item.topic.trim().toLowerCase() === normalizedTopic,
    );

    if (duplicate) {
      toast.error(
        'A knowledge entry with this topic already exists.',
      );
      return;
    }

    try {
      setIsSaving(true);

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

      toast.success(
        'Verified knowledge entry published successfully.',
      );
    } catch {
      toast.error(
        'Unable to publish the knowledge entry. Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteItem = (item: ChatbotKnowledgeItem) => {
    try {
      storageService.deleteChatbotKnowledgeItem(item.id);
      loadKnowledgeBase();
      setDeleteTarget(null);

      toast.success('Knowledge entry removed successfully.');
    } catch {
      toast.error(
        'Unable to remove this knowledge entry. Please try again.',
      );
    }
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-7xl space-y-6">
        {/* Header */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20"
                aria-hidden="true"
              >
                <Bot className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                    AI Operations
                  </p>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    Grounded
                  </span>
                </div>

                <h1 className="mt-1 font-display text-2xl font-bold text-foreground">
                  AI Chatbot Knowledge Base
                </h1>

                <p className="mt-1 max-w-3xl text-xs leading-5 text-muted-foreground">
                  Manage verified company facts, trigger keywords and
                  approved answers used by the ADYANTA AI assistant.
                  Only reviewed knowledge should be published.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              <Plus className="h-4 w-4" />
              Add Verified Entry
            </Button>
          </div>
        </section>

        {/* Guardrails */}
        <section
          aria-label="AI grounding guardrails"
          className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground">
                Grounding &amp; Verification Guardrail
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Entries in this knowledge base should contain factual,
                reviewable information only. Avoid invented statistics,
                certifications, awards, guarantees, unsupported client
                claims or unverified operational details.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section
          aria-label="Knowledge base statistics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Knowledge Entries
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-foreground">
                  {kbList.length}
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                <Bot className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Verified Entries
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                  {verifiedCount}
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Unique Trigger Keywords
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-foreground">
                  {keywordCount}
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Hash className="h-5 w-5" />
              </span>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />

              <Input
                type="search"
                placeholder="Search topics, answers, categories or keywords..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-10 pl-9 pr-9 text-sm focus-visible:ring-amber-500"
                aria-label="Search chatbot knowledge base"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                  aria-label="Clear search"
                  title="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              className="text-xs text-muted-foreground"
              aria-live="polite"
            >
              Showing{' '}
              <span className="font-semibold text-foreground">
                {filteredKb.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-foreground">
                {kbList.length}
              </span>{' '}
              entries
            </div>
          </div>
        </section>

        {/* Knowledge items */}
        {filteredKb.length === 0 ? (
          <section className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
              <Search className="h-6 w-6" />
            </div>

            <h2 className="mt-4 text-lg font-bold text-foreground">
              {search
                ? 'No matching knowledge entries'
                : 'No knowledge entries yet'}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
              {search
                ? 'Try a different topic, keyword or answer phrase.'
                : 'Add the first verified knowledge entry to give the AI assistant grounded company information.'}
            </p>

            {search ? (
              <Button
                type="button"
                onClick={() => setSearch('')}
                variant="outline"
                className="mt-5 rounded-md border-amber-500 bg-background px-5 py-2 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
              >
                Clear Search
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                <Plus className="h-4 w-4" />
                Add Verified Entry
              </Button>
            )}
          </section>
        ) : (
          <section
            aria-label="Knowledge base entries"
            className="grid grid-cols-1 gap-4 xl:grid-cols-2"
          >
            {filteredKb.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-amber-500/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                          {item.category}
                        </span>

                        {item.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2 font-display text-base font-bold leading-6 text-foreground">
                        {item.topic}
                      </h2>
                    </div>
                  </div>

                  {item.keywords.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        <Hash className="h-3.5 w-3.5" />
                        Trigger Keywords
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {item.keywords.map((keyword) => (
                          <span
                            key={`${item.id}-${keyword}`}
                            className="rounded-md border border-border bg-muted/40 px-2 py-1 text-[10px] font-medium text-muted-foreground"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Grounded Answer
                    </div>

                    <p className="whitespace-pre-wrap text-xs leading-6 text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                  <span className="text-[10px] text-muted-foreground">
                    AI source: verified knowledge
                  </span>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(item)}
                    className="h-8 rounded-md px-3 text-xs text-destructive hover:bg-destructive/10 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  >
                    <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                    Remove
                  </Button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Add Modal */}
        {showAddModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeAddModal();
              }
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-knowledge-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card px-6 py-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                      <Bot className="h-4.5 w-4.5" />
                    </span>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                        Verified Knowledge
                      </p>

                      <h2
                        id="add-knowledge-title"
                        className="text-lg font-bold text-foreground"
                      >
                        Add Grounding Entry
                      </h2>
                    </div>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Publish only information that can be verified and
                    maintained by the business.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeAddModal}
                  disabled={isSaving}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Close add knowledge dialog"
                  title="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={handleAddItem}
                className="space-y-5 p-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="kb-topic"
                      className="text-xs font-semibold text-foreground"
                    >
                      Topic Title
                      <span
                        className="ml-1 text-red-500"
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </label>

                    <span className="text-[10px] text-muted-foreground">
                      {newItem.topic.length}/{MAX_TOPIC_LENGTH}
                    </span>
                  </div>

                  <Input
                    id="kb-topic"
                    name="topic"
                    value={newItem.topic}
                    maxLength={MAX_TOPIC_LENGTH}
                    onChange={(event) =>
                      setNewItem((current) => ({
                        ...current,
                        topic: event.target.value,
                      }))
                    }
                    placeholder="e.g. Corporate Office Location"
                    className="h-11 text-sm focus-visible:ring-amber-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="kb-keywords"
                      className="text-xs font-semibold text-foreground"
                    >
                      Trigger Keywords
                    </label>

                    <span className="text-[10px] text-muted-foreground">
                      Comma separated
                    </span>
                  </div>

                  <Input
                    id="kb-keywords"
                    name="keywords"
                    value={newItem.keywords}
                    maxLength={MAX_KEYWORDS_LENGTH}
                    onChange={(event) =>
                      setNewItem((current) => ({
                        ...current,
                        keywords: event.target.value,
                      }))
                    }
                    placeholder="location, address, office, kamothe, navi mumbai"
                    className="h-11 text-sm focus-visible:ring-amber-500"
                  />

                  <p className="text-[10px] leading-4 text-muted-foreground">
                    Use natural phrases customers are likely to type.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="kb-answer"
                      className="text-xs font-semibold text-foreground"
                    >
                      Grounded Factual Answer
                      <span
                        className="ml-1 text-red-500"
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </label>

                    <span className="text-[10px] text-muted-foreground">
                      {newItem.answer.length}/{MAX_ANSWER_LENGTH}
                    </span>
                  </div>

                  <Textarea
                    id="kb-answer"
                    name="answer"
                    rows={7}
                    value={newItem.answer}
                    maxLength={MAX_ANSWER_LENGTH}
                    onChange={(event) =>
                      setNewItem((current) => ({
                        ...current,
                        answer: event.target.value,
                      }))
                    }
                    placeholder="Write a precise, verifiable answer based on approved company information..."
                    className="resize-y text-sm leading-6 focus-visible:ring-amber-500"
                    required
                  />
                </div>

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />

                    <p className="text-[11px] leading-5 text-muted-foreground">
                      By publishing this entry, it will be treated as
                      verified grounding information. Do not add
                      unsupported claims, estimated statistics or
                      information that has not been reviewed.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeAddModal}
                    disabled={isSaving}
                    className="rounded-md border-amber-500 bg-background px-5 py-2.5 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isSaving
                      ? 'Publishing...'
                      : 'Publish Verified Entry'}
                  </Button>
                </div>
              </form>
            </section>
          </div>
        )}

        {/* Delete Confirmation */}
        {deleteTarget && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setDeleteTarget(null);
              }
            }}
          >
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-knowledge-title"
              className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 className="h-5 w-5" />
              </div>

              <h2
                id="delete-knowledge-title"
                className="mt-4 text-lg font-bold text-foreground"
              >
                Remove knowledge entry?
              </h2>

              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                This will remove{' '}
                <span className="font-semibold text-foreground">
                  "{deleteTarget.topic}"
                </span>{' '}
                from the local chatbot knowledge base.
              </p>

              <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDeleteTarget(null)}
                  className="rounded-md border-border px-5 py-2.5 text-sm font-semibold"
                >
                  Cancel
                </Button>

                <Button
                  type="button"
                  onClick={() => handleDeleteItem(deleteTarget)}
                  className="rounded-md bg-destructive px-5 py-2.5 text-sm font-semibold text-destructive-foreground hover:bg-destructive/90 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <Trash2 className="mr-1.5 h-4 w-4" />
                  Remove Entry
                </Button>
              </div>
            </section>
          </div>
        )}
      </main>
    </AdminLayout>
  );
};