import {
  Fragment,
  useMemo,
  useState,
  type FC,
  type FormEvent,
  type ReactNode,
} from 'react';

import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Edit2,
  ExternalLink,
  FileText,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import type {
  PortfolioItem,
  ServiceItem,
  InsightArticle,
  GalleryItem,
  TestimonialItem,
  IndustryItem,
  SolutionItem,
} from '@/types/adyanta';
import { toast } from 'sonner';

/* =========================================================
   ADYANTA CONTENT CONTROL CENTER
   Brand palette: deep navy, warm gold, cool slate, white.
========================================================= */

type CMSTab =
  | 'portfolio'
  | 'services'
  | 'industries'
  | 'solutions'
  | 'articles'
  | 'gallery'
  | 'testimonials'
  | 'locations'
  | 'faqs';

type EditableTab = 'portfolio' | 'services' | 'gallery' | 'testimonials';

type FormDataState = {
  title: string;
  client: string;
  category: string;
  slug: string;
  summary: string;
  liveUrl: string;
  author: string;
  review: string;
  rating: number;
  imageUrl: string;
  altText: string;
};

type DeleteTarget = { tab: EditableTab; id: string; label: string } | null;

type TabMeta = {
  id: CMSTab;
  label: string;
  icon: typeof FolderKanban;
  editable: boolean;
  description: string;
};

const TAB_META: TabMeta[] = [
  { id: 'portfolio', label: 'Portfolio', icon: FolderKanban, editable: true, description: 'Case studies and delivered projects' },
  { id: 'services', label: 'Services', icon: Layers, editable: true, description: 'Service catalog and offerings' },
  { id: 'industries', label: 'Industries', icon: Building2, editable: false, description: 'Industry coverage' },
  { id: 'solutions', label: 'Solutions', icon: CheckCircle2, editable: false, description: 'Solution catalog' },
  { id: 'articles', label: 'Insights', icon: FileText, editable: false, description: 'Articles and thought leadership' },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon, editable: true, description: 'Visual assets and media' },
  { id: 'testimonials', label: 'Reviews', icon: Star, editable: true, description: 'Customer feedback and reviews' },
  { id: 'locations', label: 'Locations', icon: MapPin, editable: false, description: 'Company location settings' },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle, editable: false, description: 'Frequently asked questions' },
];

const EMPTY_FORM: FormDataState = {
  title: '', client: '', category: '', slug: '', summary: '', liveUrl: '',
  author: 'ADYANTA Engineering Lead', review: '', rating: 5, imageUrl: '', altText: '',
};

const BRAND = {
  navy: '#071A3D',
  navy2: '#102B59',
  gold: '#D6A739',
  goldText: '#946B17',
};

/* =========================================================
   HELPERS
========================================================= */

function slugify(value: string): string {
  return value.normalize('NFKD').trim().toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140)
    .replace(/-+$/g, '');
}

function normalizeText(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value).trim();
  }
  return '';
}

function normalizeRating(value: number): number {
  if (!Number.isFinite(value)) return 5;
  return Math.min(5, Math.max(1, Math.round(value)));
}

function makeHttpUrl(value: string): string | undefined {
  const raw = normalizeText(value);
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value);
}

function isEditableTab(tab: CMSTab): tab is EditableTab {
  return tab === 'portfolio' || tab === 'services' || tab === 'gallery' || tab === 'testimonials';
}

/* =========================================================
   SMALL REUSABLE UI COMPONENTS
========================================================= */

function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon = Search,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: typeof Search;
}) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-100 text-[#946B17]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-base font-bold text-[#102347]">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>
      {actionLabel && onAction && (
        <Button type="button" onClick={onAction} className="mt-5 gap-2 bg-amber-400 font-semibold text-[#071A3D] hover:bg-amber-300">
          <Plus className="h-4 w-4" />{actionLabel}
        </Button>
      )}
    </div>
  );
}

function SectionKicker({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88925]">{children}</p>;
}

function ContentCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <article className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:border-amber-200 hover:shadow-md ${className}`}>{children}</article>;
}

function FormField({
  label,
  required = false,
  children,
  description,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-[#102347]">
        {label}{required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
      </label>
      {children}
      {description && <p className="text-xs leading-5 text-slate-500">{description}</p>}
    </div>
  );
}

type ReadOnlyGridProps<T> = {
  items: T[];
  emptyTitle: string;
  emptyDescription: string;
  renderItem: (item: T, index: number) => ReactNode;
};

function ReadOnlyGrid<T>({ items, emptyTitle, emptyDescription, renderItem }: ReadOnlyGridProps<T>) {
  if (!items.length) {
    return <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"><EmptyState title={emptyTitle} description={emptyDescription} /></div>;
  }
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((item, index) => <Fragment key={index}>{renderItem(item, index)}</Fragment>)}</div>;
}

/* =========================================================
   MAIN PAGE
========================================================= */

export const AdminContentPage: FC = () => {
  const [activeTab, setActiveTab] = useState<CMSTab>('portfolio');
  const [search, setSearch] = useState('');

  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(() => storageService.getPortfolio());
  const [servicesList, setServicesList] = useState<ServiceItem[]>(() => storageService.getServices());
  const [articlesList] = useState<InsightArticle[]>(() => storageService.getArticles());
  const [industriesList] = useState<IndustryItem[]>(() => storageService.getIndustries());
  const [solutionsList] = useState<SolutionItem[]>(() => storageService.getSolutions());
  const [galleryList, setGalleryList] = useState<GalleryItem[]>(() => storageService.getGallery());
  const [testimonialsList, setTestimonialsList] = useState<TestimonialItem[]>(() => storageService.getTestimonials());
  const [faqsList] = useState(() => storageService.getFaqs());

  const [locationsList] = useState(() => {
    const settings = storageService.getCompanySettings();
    const location = normalizeText(settings.location);
    if (!location) return [];
    return [{ city: location, state: '', country: '', address: location, phone: normalizeText(settings.phone) }];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [formData, setFormData] = useState<FormDataState>(EMPTY_FORM);

  const currentTabMeta = useMemo(() => TAB_META.find((item) => item.id === activeTab) ?? TAB_META[0], [activeTab]);

  const searchableItems = useMemo<unknown[]>(() => {
    switch (activeTab) {
      case 'portfolio': return portfolioList;
      case 'services': return servicesList;
      case 'industries': return industriesList;
      case 'solutions': return solutionsList;
      case 'articles': return articlesList;
      case 'gallery': return galleryList;
      case 'testimonials': return testimonialsList;
      case 'locations': return locationsList;
      case 'faqs': return faqsList;
      default: return [];
    }
  }, [activeTab, portfolioList, servicesList, industriesList, solutionsList, articlesList, galleryList, testimonialsList, locationsList, faqsList]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return searchableItems;
    return searchableItems.filter((item) => {
      try { return JSON.stringify(item ?? '').toLowerCase().includes(query); }
      catch { return false; }
    });
  }, [search, searchableItems]);

  const currentCount = searchableItems.length;
  const totalContentItems = portfolioList.length + servicesList.length + industriesList.length + solutionsList.length + articlesList.length + galleryList.length + testimonialsList.length + locationsList.length + faqsList.length;
  const verifiedPortfolioCount = portfolioList.filter((item) => item.verified).length;
  const publishedTestimonials = testimonialsList.filter((item) => item.published).length;

  const resetForm = () => setFormData({ ...EMPTY_FORM });
  const closeModal = () => { setIsModalOpen(false); setEditingId(null); resetForm(); };
  const openModal = (mode: 'create' | 'edit', id: string | null, data: FormDataState) => {
    setModalMode(mode); setEditingId(id); setFormData(data); setIsModalOpen(true);
  };

  const handleOpenCreate = () => {
    if (!currentTabMeta.editable) {
      toast.info(`${currentTabMeta.label} are currently read-only in this CMS view.`);
      return;
    }
    openModal('create', null, { ...EMPTY_FORM });
  };

  const handleOpenEdit = (tab: EditableTab, id: string) => {
    if (tab === 'portfolio') {
      const item = portfolioList.find((entry) => entry.id === id);
      if (!item) return;
      openModal('edit', id, { ...EMPTY_FORM, title: item.name, client: item.client, category: item.category, slug: item.slug, summary: item.shortSummary, liveUrl: item.liveUrl ?? '' });
      return;
    }
    if (tab === 'services') {
      const item = servicesList.find((entry) => entry.id === id);
      if (!item) return;
      openModal('edit', id, { ...EMPTY_FORM, title: item.title, category: item.category, slug: item.slug, summary: item.overview || item.shortDesc });
      return;
    }
    if (tab === 'gallery') {
      const item = galleryList.find((entry) => entry.id === id);
      if (!item) return;
      openModal('edit', id, { ...EMPTY_FORM, title: item.title, category: item.category, summary: item.caption, imageUrl: item.imageUrl, altText: item.altText });
      return;
    }
    const item = testimonialsList.find((entry) => entry.id === id);
    if (!item) return;
    openModal('edit', id, { ...EMPTY_FORM, title: item.company, client: item.clientName, category: item.designation, slug: item.projectSlug ?? '', review: item.review, rating: normalizeRating(item.rating) });
  };

  const handleSaveItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = normalizeText(formData.title);
    const client = normalizeText(formData.client);
    const category = normalizeText(formData.category);
    const summary = normalizeText(formData.summary);
    const liveUrlInput = normalizeText(formData.liveUrl);
    const imageUrlInput = normalizeText(formData.imageUrl);
    const altText = normalizeText(formData.altText);
    const review = normalizeText(formData.review);
    const slug = slugify(formData.slug || title);

    if (!currentTabMeta.editable || !isEditableTab(activeTab)) {
      toast.error('This content section is read-only.');
      return;
    }

    if (activeTab === 'portfolio') {
      if (!title || !client) { toast.error('Project name and client entity are required.'); return; }
      let safeLiveUrl: string | undefined;
      if (liveUrlInput) {
        safeLiveUrl = makeHttpUrl(liveUrlInput);
        if (!safeLiveUrl) { toast.error('Please enter a valid HTTP or HTTPS project URL.'); return; }
      }
      const existing = editingId ? portfolioList.find((item) => item.id === editingId) : undefined;
      const baseItem: PortfolioItem = existing ?? ({
        id: `port-${Date.now()}`, name: title, slug, client,
        industry: category || 'Government & Municipal', projectType: 'Enterprise Software Platform',
        category: category || 'Government & Municipal', technologies: [], shortSummary: summary,
        businessProblem: '', projectObjective: '', solutionDelivered: '', modules: [], workflow: '',
        integrations: [], verified: false, featured: false,
      } as PortfolioItem);
      const updatedItem: PortfolioItem = {
        ...baseItem, name: title, slug, client,
        industry: category || baseItem.industry,
        category: (category || baseItem.category) as PortfolioItem['category'],
        shortSummary: summary || baseItem.shortSummary,
        liveUrl: safeLiveUrl,
      };
      const updated = modalMode === 'edit' && editingId
        ? portfolioList.map((item) => item.id === editingId ? updatedItem : item)
        : [updatedItem, ...portfolioList];
      try {
        storageService.savePortfolio(updated); setPortfolioList(updated);
        toast.success(modalMode === 'edit' ? 'Portfolio record updated.' : 'Portfolio record created.'); closeModal();
      } catch { toast.error('Portfolio could not be saved. Please try again.'); }
      return;
    }

    if (activeTab === 'services') {
      if (!title) { toast.error('Service title is required.'); return; }
      const existing = editingId ? servicesList.find((item) => item.id === editingId) : undefined;
      const baseItem: ServiceItem = existing ?? ({
        id: `serv-${Date.now()}`, title, slug, category: category || 'Software Engineering',
        shortDesc: summary, overview: summary, businessProblems: [], solution: '', features: [], benefits: [],
        technologies: [], process: [], useCases: [], deliverables: [], faqs: [], relatedServices: [], relatedIndustries: [],
      } as ServiceItem);
      const updatedItem: ServiceItem = { ...baseItem, title, slug, category: category || baseItem.category, shortDesc: summary || baseItem.shortDesc, overview: summary || baseItem.overview };
      const updated = modalMode === 'edit' && editingId
        ? servicesList.map((item) => item.id === editingId ? updatedItem : item)
        : [updatedItem, ...servicesList];
      try {
        storageService.saveServices(updated); setServicesList(updated);
        toast.success(modalMode === 'edit' ? 'Service record updated.' : 'Service record created.'); closeModal();
      } catch { toast.error('Service could not be saved. Please try again.'); }
      return;
    }

    if (activeTab === 'gallery') {
      if (!title || !imageUrlInput) { toast.error('Asset title and image URL are required.'); return; }
      const safeImageUrl = makeHttpUrl(imageUrlInput);
      if (!safeImageUrl) { toast.error('Please enter a valid HTTP or HTTPS image URL.'); return; }
      const existing = editingId ? galleryList.find((item) => item.id === editingId) : undefined;
      const newAsset: GalleryItem = {
        id: existing?.id ?? `gal-${Date.now()}`, title, category: category || 'Technology',
        imageUrl: safeImageUrl, altText: altText || title, caption: summary || title,
        tags: Array.from(new Set([category || 'Technology', 'Engineering'])), featured: existing?.featured ?? false,
      };
      const updated = modalMode === 'edit' && editingId
        ? galleryList.map((item) => item.id === editingId ? newAsset : item)
        : [newAsset, ...galleryList];
      try {
        storageService.saveGallery(updated); setGalleryList(updated);
        toast.success(modalMode === 'edit' ? 'Gallery asset updated.' : 'Gallery asset added.'); closeModal();
      } catch { toast.error('Gallery asset could not be saved.'); }
      return;
    }

    if (activeTab === 'testimonials') {
      if (!client || !review) { toast.error('Client representative and review are required.'); return; }
      const existing = editingId ? testimonialsList.find((item) => item.id === editingId) : undefined;
      const newReview: TestimonialItem = {
        id: existing?.id ?? `test-${Date.now()}`, clientName: client,
        company: title || 'Verified Partner Entity', designation: category || 'Project Representative',
        review, rating: normalizeRating(formData.rating), projectSlug: normalizeText(formData.slug) || undefined,
        published: existing?.published ?? true, order: existing?.order ?? testimonialsList.length + 1,
      };
      const updated = modalMode === 'edit' && editingId
        ? testimonialsList.map((item) => item.id === editingId ? newReview : item)
        : [newReview, ...testimonialsList];
      try {
        storageService.saveTestimonials(updated); setTestimonialsList(updated);
        toast.success(modalMode === 'edit' ? 'Review record updated.' : 'Review record created.'); closeModal();
      } catch { toast.error('Review could not be saved.'); }
    }
  };

  const requestDelete = (tab: EditableTab, id: string, label: string) => setDeleteTarget({ tab, id, label });

  const confirmDelete = () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.tab === 'portfolio') {
        const updated = portfolioList.filter((item) => item.id !== deleteTarget.id);
        storageService.savePortfolio(updated); setPortfolioList(updated);
      } else if (deleteTarget.tab === 'services') {
        const updated = servicesList.filter((item) => item.id !== deleteTarget.id);
        storageService.saveServices(updated); setServicesList(updated);
      } else if (deleteTarget.tab === 'gallery') {
        const updated = galleryList.filter((item) => item.id !== deleteTarget.id);
        storageService.saveGallery(updated); setGalleryList(updated);
      } else {
        const updated = testimonialsList.filter((item) => item.id !== deleteTarget.id);
        storageService.saveTestimonials(updated); setTestimonialsList(updated);
      }
      toast.success('Record removed successfully.'); setDeleteTarget(null);
    } catch { toast.error('Record could not be removed. Please try again.'); }
  };

  const renderActions = (tab: EditableTab, id: string, label: string) => (
    <div className="flex items-center gap-1">
      <Button type="button" variant="ghost" size="sm" onClick={() => handleOpenEdit(tab, id)} aria-label={`Edit ${label}`} className="h-8 text-[#946B17] hover:bg-amber-50">
        <Edit2 className="h-4 w-4" />
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => requestDelete(tab, id, label)} aria-label={`Delete ${label}`} className="h-8 text-rose-600 hover:bg-rose-50">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  const counts: Record<CMSTab, number> = {
    portfolio: portfolioList.length, services: servicesList.length, industries: industriesList.length,
    solutions: solutionsList.length, articles: articlesList.length, gallery: galleryList.length,
    testimonials: testimonialsList.length, locations: locationsList.length, faqs: faqsList.length,
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 pb-8">
        {/* Branded hero */}
        <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] p-5 text-white shadow-xl shadow-[#071A3D]/15 sm:p-7 lg:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute right-12 top-[-30px] -z-10 h-48 w-48 rounded-full border border-amber-300/20" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[-100px] right-[25%] -z-10 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                <ShieldCheck className="h-3.5 w-3.5" /> ADYANTA · CONTENT OPERATIONS
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-300 shadow-inner sm:h-12 sm:w-12">
                  <FolderKanban className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Content &amp; Catalog Management</h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100/75">
                    Manage portfolio projects, services, gallery assets and customer reviews from one organized workspace.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs text-blue-100/80">{formatCount(totalContentItems)} catalog records</span>
              <Button type="button" onClick={handleOpenCreate} disabled={!currentTabMeta.editable} className="gap-2 bg-gradient-to-r from-amber-300 to-yellow-400 font-bold text-[#071A3D] shadow-lg hover:from-amber-200 hover:to-yellow-300 disabled:opacity-50">
                <Plus className="h-4 w-4" /> Create {currentTabMeta.label}
              </Button>
            </div>
          </div>
        </header>

        {/* Governance notice */}
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-yellow-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-white text-[#946B17] shadow-sm"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <h2 className="text-sm font-bold text-[#102347]">Content governance</h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">Keep public content factual and approved. Publish only authentic client feedback and verified project claims.</p>
            </div>
          </div>
        </section>

        {/* Summary cards */}
        <section aria-label="CMS summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total catalog records', value: totalContentItems, icon: Layers, accent: 'from-blue-600 to-indigo-700', sub: 'Across all content sections' },
            { label: 'Verified portfolio', value: verifiedPortfolioCount, icon: ShieldCheck, accent: 'from-emerald-500 to-teal-600', sub: 'Verified project records' },
            { label: 'Published reviews', value: publishedTestimonials, icon: Star, accent: 'from-amber-400 to-orange-500', sub: 'Approved customer feedback' },
            { label: 'Current section', value: currentCount, icon: FileText, accent: 'from-violet-500 to-purple-700', sub: currentTabMeta.label },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <article key={stat.label} className="group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-lg shadow-slate-900/[0.04] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`} />
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-xs font-semibold text-slate-500">{stat.label}</p><p className="mt-2 text-3xl font-bold tracking-tight text-[#102347]">{formatCount(stat.value)}</p></div>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.accent} text-white shadow-md`}><Icon className="h-5 w-5" /></div>
                </div>
                <p className="mt-3 border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-400">{stat.sub}</p>
              </article>
            );
          })}
        </section>

        {/* Tab selector and search */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-amber-50/60 p-3">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5" role="tablist" aria-label="CMS content sections">
              {TAB_META.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={active} aria-controls={`panel-${tab.id}`} onClick={() => { setActiveTab(tab.id); setSearch(''); }} className={[
                    'flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
                    active ? 'bg-[#071A3D] text-white shadow-md shadow-[#071A3D]/15' : 'text-slate-500 hover:bg-slate-100 hover:text-[#102347]',
                  ].join(' ')}>
                    <Icon className={`h-4 w-4 ${active ? 'text-amber-300' : ''}`} />
                    {tab.label}
                    <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${active ? 'bg-white/10 text-amber-200' : 'bg-slate-100 text-slate-500'}`}>{counts[tab.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative min-w-0 flex-1 sm:max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${currentTabMeta.label.toLowerCase()}...`} aria-label={`Search ${currentTabMeta.label}`} className="h-10 border-slate-200 bg-slate-50/60 pl-9 text-sm focus-visible:ring-amber-500" />
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-xs text-slate-500">Showing <span className="font-bold text-[#102347]">{filteredItems.length}</span> of {currentCount} records</p>
              {!currentTabMeta.editable && <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-500">Read only</span>}
            </div>
          </div>
        </section>

        {/* Content panels */}
        <section id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="space-y-4">
          {activeTab === 'portfolio' && (
            filteredItems.length === 0 ? <EmptyState title="No portfolio records found" description="Try a different search or create a new portfolio entry." actionLabel="Create portfolio" onAction={handleOpenCreate} /> :
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as PortfolioItem[]).map((item) => (
                  <ContentCard key={item.id} className="flex flex-col justify-between">
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0"><span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-[#946B17]">{item.category}</span><h2 className="mt-3 text-base font-bold text-[#102347]">{item.name}</h2></div>
                        {item.verified && <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" aria-label="Verified portfolio item" />}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">Client: {item.client}</p>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{item.shortSummary || 'No summary provided.'}</p>
                      {item.technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{item.technologies.slice(0, 5).map((technology) => <span key={technology} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-600">{technology}</span>)}</div>}
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
                      {item.liveUrl && makeHttpUrl(item.liveUrl) ? <a href={makeHttpUrl(item.liveUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#946B17] hover:underline">Open project <ExternalLink className="h-3 w-3" /></a> : <span className="text-[10px] text-slate-400">Internal record</span>}
                      {renderActions('portfolio', item.id, item.name)}
                    </div>
                  </ContentCard>
                ))}
              </div>
          )}

          {activeTab === 'services' && (
            filteredItems.length === 0 ? <EmptyState title="No services found" description="Try a different search or add a service." actionLabel="Create service" onAction={handleOpenCreate} /> :
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as ServiceItem[]).map((item) => (
                  <ContentCard key={item.id} className="flex flex-col justify-between">
                    <div className="p-5"><span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">{item.category}</span><h2 className="mt-3 text-base font-bold text-[#102347]">{item.title}</h2><p className="mt-2 line-clamp-4 text-sm leading-6 text-slate-600">{item.overview || item.shortDesc || 'No description provided.'}</p><p className="mt-3 break-all font-mono text-[10px] text-slate-400">/{item.slug}</p></div>
                    <div className="flex justify-end border-t border-slate-100 px-5 py-3">{renderActions('services', item.id, item.title)}</div>
                  </ContentCard>
                ))}
              </div>
          )}

          {activeTab === 'industries' && <ReadOnlyGrid items={filteredItems as IndustryItem[]} emptyTitle="No industries found" emptyDescription="Try a different search term." renderItem={(item) => <ContentCard key={item.id} className="p-5"><SectionKicker>{item.category}</SectionKicker><h2 className="mt-2 text-base font-bold text-[#102347]">{item.name}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.overview}</p><p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">Verified case studies: {item.verifiedCaseStudies.length}</p></ContentCard>} />}

          {activeTab === 'solutions' && <ReadOnlyGrid items={filteredItems as SolutionItem[]} emptyTitle="No solutions found" emptyDescription="Try a different search term." renderItem={(item) => <ContentCard key={item.id} className="p-5"><SectionKicker>{item.category}</SectionKicker><h2 className="mt-2 text-base font-bold text-[#102347]">{item.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.overview}</p></ContentCard>} />}

          {activeTab === 'articles' && <ReadOnlyGrid items={filteredItems as InsightArticle[]} emptyTitle="No insights found" emptyDescription="Try a different search term." renderItem={(item) => <ContentCard key={item.id} className="p-5"><div className="flex items-center justify-between gap-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">{item.category}</span><span className="text-[10px] text-slate-400">{item.publishedDate}</span></div><h2 className="mt-3 text-base font-bold text-[#102347]">{item.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p><p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">Author: {item.author}</p></ContentCard>} />}

          {activeTab === 'gallery' && (
            filteredItems.length === 0 ? <EmptyState title="No gallery assets found" description="Try a different search or add a media asset." actionLabel="Add media asset" onAction={handleOpenCreate} icon={ImageIcon} /> :
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as GalleryItem[]).map((item) => (
                  <ContentCard key={item.id} className="group">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100"><img src={makeHttpUrl(item.imageUrl)} alt={item.altText || item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /><span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[9px] font-bold text-[#102347] shadow-sm">{item.category}</span></div>
                    <div className="p-5"><h2 className="text-base font-bold text-[#102347]">{item.title}</h2><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{item.caption}</p><div className="mt-4 flex justify-end border-t border-slate-100 pt-3">{renderActions('gallery', item.id, item.title)}</div></div>
                  </ContentCard>
                ))}
              </div>
          )}

          {activeTab === 'testimonials' && <>
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-4"><div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#946B17]" /><p className="text-xs leading-5 text-slate-600">Publish only authentic customer feedback that is approved for public use.</p></div></div>
            {filteredItems.length === 0 ? <EmptyState title="No review records found" description="Try a different search or add a verified review." actionLabel="Add review" onAction={handleOpenCreate} icon={Star} /> :
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(filteredItems as TestimonialItem[]).map((item) => <ContentCard key={item.id} className="p-5"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-1 text-amber-500">{Array.from({ length: normalizeRating(item.rating) }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</div><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{item.published ? 'Published' : 'Draft'}</span></div><p className="mt-4 text-sm leading-6 text-slate-600">“{item.review}”</p><div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-100 pt-4"><div className="min-w-0"><h2 className="truncate text-sm font-bold text-[#102347]">{item.clientName}</h2><p className="mt-1 truncate text-xs text-slate-500">{item.company} · {item.designation}</p></div>{renderActions('testimonials', item.id, item.clientName)}</div></ContentCard>)}
              </div>}
          </>}

          {activeTab === 'locations' && <ReadOnlyGrid items={filteredItems} emptyTitle="No locations found" emptyDescription="No company location is configured in settings." renderItem={(location, index) => {
            const item = location as { city?: string; state?: string; country?: string; address?: string; phone?: string };
            return <ContentCard key={`${normalizeText(item.city)}-${index}`} className="p-5"><div className="flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#946B17]"><MapPin className="h-5 w-5" /></div><div><h2 className="font-bold text-[#102347]">{normalizeText(item.city) || 'Company location'}</h2><p className="mt-1 text-xs text-slate-500">{[item.state, item.country].map(normalizeText).filter(Boolean).join(', ')}</p></div></div><p className="mt-4 text-sm leading-6 text-slate-600">{normalizeText(item.address) || 'Address not available'}</p>{normalizeText(item.phone) && <p className="mt-3 text-xs font-semibold text-[#102347]">{normalizeText(item.phone)}</p>}</ContentCard>;
          }} />}

          {activeTab === 'faqs' && <ReadOnlyGrid items={filteredItems} emptyTitle="No FAQs found" emptyDescription="No matching questions were found." renderItem={(faq, index) => {
            const item = faq as { category?: string; question?: string; answer?: string };
            return <ContentCard key={`${normalizeText(item.question)}-${index}`} className="p-5"><SectionKicker>{normalizeText(item.category) || 'General'}</SectionKicker><h2 className="mt-3 text-base font-bold leading-6 text-[#102347]">{normalizeText(item.question)}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{normalizeText(item.answer)}</p></ContentCard>;
          }} />}
        </section>

        {/* Create / edit modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06142C]/70 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
            <section role="dialog" aria-modal="true" aria-labelledby="cms-modal-title" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/50 bg-white shadow-2xl shadow-black/25">
              <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-white to-amber-50/70 px-6 py-5"><div><SectionKicker>Content record</SectionKicker><h2 id="cms-modal-title" className="mt-1 text-lg font-bold text-[#102347]">{modalMode === 'create' ? 'Create' : 'Edit'} {currentTabMeta.label}</h2><p className="mt-1 text-xs text-slate-500">{currentTabMeta.description}</p></div><button type="button" onClick={closeModal} className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500" aria-label="Close dialog"><X className="h-4 w-4" /></button></header>
              <form onSubmit={handleSaveItem} className="space-y-5 p-6">
                {(activeTab === 'portfolio' || activeTab === 'services') && <>
                  <FormField label={activeTab === 'portfolio' ? 'Project name' : 'Service title'} required><Input value={formData.title} onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))} required maxLength={180} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="Enter a clear, descriptive title" /></FormField>
                  {activeTab === 'portfolio' && <FormField label="Client entity" required><Input value={formData.client} onChange={(event) => setFormData((current) => ({ ...current, client: event.target.value }))} required maxLength={180} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="Approved organization name" /></FormField>}
                  <div className="grid gap-5 sm:grid-cols-2"><FormField label="Category"><Input value={formData.category} onChange={(event) => setFormData((current) => ({ ...current, category: event.target.value }))} maxLength={100} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="Category" /></FormField><FormField label="Slug"><Input value={formData.slug} onChange={(event) => setFormData((current) => ({ ...current, slug: event.target.value }))} maxLength={140} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="generated-from-title" /></FormField></div>
                  {activeTab === 'portfolio' && <FormField label="Live project URL"><Input type="url" value={formData.liveUrl} onChange={(event) => setFormData((current) => ({ ...current, liveUrl: event.target.value }))} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="https://example.com" /></FormField>}
                  <FormField label="Summary"><Textarea rows={5} value={formData.summary} onChange={(event) => setFormData((current) => ({ ...current, summary: event.target.value }))} maxLength={3000} className="resize-y border-slate-200 leading-6 focus-visible:ring-amber-500" placeholder="Enter accurate, approved information." /></FormField>
                </>}
                {activeTab === 'gallery' && <>
                  <FormField label="Asset title" required><Input value={formData.title} onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))} required maxLength={180} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField>
                  <div className="grid gap-5 sm:grid-cols-2"><FormField label="Category"><Input value={formData.category} onChange={(event) => setFormData((current) => ({ ...current, category: event.target.value }))} maxLength={100} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField><FormField label="Image URL" required><Input type="url" value={formData.imageUrl} onChange={(event) => setFormData((current) => ({ ...current, imageUrl: event.target.value }))} required className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="https://example.com/image.webp" /></FormField></div>
                  {makeHttpUrl(formData.imageUrl) && <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"><img src={makeHttpUrl(formData.imageUrl)} alt={formData.altText || formData.title || 'Preview'} className="max-h-56 w-full object-contain" onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /></div>}
                  <FormField label="Alt text"><Input value={formData.altText} onChange={(event) => setFormData((current) => ({ ...current, altText: event.target.value }))} maxLength={250} className="h-11 border-slate-200 focus-visible:ring-amber-500" placeholder="Describe the image for accessibility" /></FormField>
                  <FormField label="Caption"><Textarea rows={4} value={formData.summary} onChange={(event) => setFormData((current) => ({ ...current, summary: event.target.value }))} maxLength={1000} className="border-slate-200 focus-visible:ring-amber-500" /></FormField>
                </>}
                {activeTab === 'testimonials' && <>
                  <FormField label="Client representative" required><Input value={formData.client} onChange={(event) => setFormData((current) => ({ ...current, client: event.target.value }))} required maxLength={180} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField>
                  <div className="grid gap-5 sm:grid-cols-2"><FormField label="Company / organization"><Input value={formData.title} onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))} maxLength={180} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField><FormField label="Designation"><Input value={formData.category} onChange={(event) => setFormData((current) => ({ ...current, category: event.target.value }))} maxLength={120} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField></div>
                  <FormField label="Related project slug"><Input value={formData.slug} onChange={(event) => setFormData((current) => ({ ...current, slug: event.target.value }))} maxLength={140} className="h-11 border-slate-200 focus-visible:ring-amber-500" /></FormField>
                  <FormField label="Review text" required><Textarea rows={5} value={formData.review} onChange={(event) => setFormData((current) => ({ ...current, review: event.target.value }))} required maxLength={4000} className="border-slate-200 leading-6 focus-visible:ring-amber-500" placeholder="Enter authentic, approved client feedback." /></FormField>
                  <FormField label="Rating"><select value={formData.rating} onChange={(event) => setFormData((current) => ({ ...current, rating: normalizeRating(Number(event.target.value)) }))} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-[#102347] outline-none focus:ring-2 focus:ring-amber-500">{[1, 2, 3, 4, 5].map((rating) => <option key={rating} value={rating}>{rating} / 5</option>)}</select></FormField>
                </>}
                <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-4"><div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#946B17]" /><p className="text-xs leading-5 text-slate-600">Review all information before saving. Public content should be accurate and authorized for publication.</p></div></div>
                <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={closeModal} className="sm:min-w-28">Cancel</Button><Button type="submit" className="gap-2 bg-gradient-to-r from-amber-300 to-yellow-400 font-bold text-[#071A3D] hover:from-amber-200 hover:to-yellow-300 sm:min-w-36"><CheckCircle2 className="h-4 w-4" />{modalMode === 'create' ? 'Create record' : 'Save changes'}</Button></footer>
              </form>
            </section>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteTarget && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#06142C]/70 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setDeleteTarget(null); }}><section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-md rounded-2xl border border-white/50 bg-white p-6 shadow-2xl"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600"><Trash2 className="h-5 w-5" /></div><h2 id="delete-title" className="mt-4 text-lg font-bold text-[#102347]">Delete this record?</h2><p className="mt-2 break-words text-sm leading-6 text-slate-600">You are about to remove <strong className="text-[#102347]">{deleteTarget.label}</strong>. This action cannot be undone from this screen.</p><div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button><Button type="button" onClick={confirmDelete} className="gap-2 bg-rose-600 text-white hover:bg-rose-700"><Trash2 className="h-4 w-4" />Delete record</Button></div></section></div>}
      </main>
    </AdminLayout>
  );
};

export default AdminContentPage;
