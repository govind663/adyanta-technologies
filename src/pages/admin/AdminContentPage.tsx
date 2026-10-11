import {
  Fragment,
  useMemo,
  useState,
  type FC,
  type FormEvent,
} from 'react';

import {
  AlertTriangle,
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
  Building2,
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

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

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

type EditableTab =
  | 'portfolio'
  | 'services'
  | 'gallery'
  | 'testimonials';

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

type DeleteTarget = {
  tab: EditableTab;
  id: string;
  label: string;
} | null;

type TabMeta = {
  id: CMSTab;
  label: string;
  icon: typeof FolderKanban;
  editable: boolean;
};

/* -------------------------------------------------------------------------- */
/* Tab Metadata                                                               */
/* -------------------------------------------------------------------------- */

const TAB_META: TabMeta[] = [
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: FolderKanban,
    editable: true,
  },
  {
    id: 'services',
    label: 'Services',
    icon: Layers,
    editable: true,
  },
  {
    id: 'industries',
    label: 'Industries',
    icon: Building2,
    editable: false,
  },
  {
    id: 'solutions',
    label: 'Solutions',
    icon: CheckCircle2,
    editable: false,
  },
  {
    id: 'articles',
    label: 'Insights',
    icon: FileText,
    editable: false,
  },
  {
    id: 'gallery',
    label: 'Gallery',
    icon: ImageIcon,
    editable: true,
  },
  {
    id: 'testimonials',
    label: 'Reviews',
    icon: Star,
    editable: true,
  },
  {
    id: 'locations',
    label: 'Locations',
    icon: MapPin,
    editable: false,
  },
  {
    id: 'faqs',
    label: 'FAQs',
    icon: HelpCircle,
    editable: false,
  },
];

/* -------------------------------------------------------------------------- */
/* Default Form Data                                                          */
/* -------------------------------------------------------------------------- */

const EMPTY_FORM: FormDataState = {
  title: '',
  client: '',
  category: '',
  slug: '',
  summary: '',
  liveUrl: '',
  author: 'ADYANTA Engineering Lead',
  review: '',
  rating: 5,
  imageUrl: '',
  altText: '',
};

/* -------------------------------------------------------------------------- */
/* Utility Functions                                                          */
/* -------------------------------------------------------------------------- */

function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .trim()
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140)
    .replace(/-+$/g, '');
}

function normalizeText(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return String(value).trim();
  }

  return '';
}

function normalizeRating(value: number): number {
  if (!Number.isFinite(value)) {
    return 5;
  }

  return Math.min(5, Math.max(1, Math.round(value)));
}

export const AdminContentPage: FC = () => {
  const [activeTab, setActiveTab] =
    useState<CMSTab>('portfolio');

  const [search, setSearch] = useState('');

  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(
    () => storageService.getPortfolio(),
  );

  const [servicesList, setServicesList] = useState<ServiceItem[]>(
    () => storageService.getServices(),
  );

  const [articlesList] = useState<InsightArticle[]>(
    () => storageService.getArticles(),
  );

  const [industriesList] = useState<IndustryItem[]>(
    () => storageService.getIndustries(),
  );

  const [solutionsList] = useState<SolutionItem[]>(
    () => storageService.getSolutions(),
  );

  const [galleryList, setGalleryList] = useState<GalleryItem[]>(
    () => storageService.getGallery(),
  );

  const [testimonialsList, setTestimonialsList] =
    useState<TestimonialItem[]>(
      () => storageService.getTestimonials(),
    );

  const [faqsList] = useState(() => storageService.getFaqs());

  const [locationsList] = useState(() => {
    const settings = storageService.getCompanySettings();
    const location = normalizeText(settings.location);

    if (!location) return [];

    return [
      {
        city: location,
        state: '',
        country: '',
        address: location,
        phone: normalizeText(settings.phone),
      },
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [formData, setFormData] = useState<FormDataState>(EMPTY_FORM);

  const currentTabMeta = useMemo(
    () => TAB_META.find((item) => item.id === activeTab) ?? TAB_META[0],
    [activeTab],
  );

  const searchableItems = useMemo<unknown[]>(() => {
    switch (activeTab) {
      case 'portfolio':
        return portfolioList;
      case 'services':
        return servicesList;
      case 'industries':
        return industriesList;
      case 'solutions':
        return solutionsList;
      case 'articles':
        return articlesList;
      case 'gallery':
        return galleryList;
      case 'testimonials':
        return testimonialsList;
      case 'locations':
        return locationsList;
      case 'faqs':
        return faqsList;
      default:
        return [];
    }
  }, [
    activeTab,
    portfolioList,
    servicesList,
    industriesList,
    solutionsList,
    articlesList,
    galleryList,
    testimonialsList,
    locationsList,
    faqsList,
  ]);

  const filteredItems = useMemo<unknown[]>(() => {
    const query = search.trim().toLowerCase();

    if (!query) return searchableItems;

    return searchableItems.filter((item: unknown) => {
      try {
        return JSON.stringify(item ?? '')
          .toLowerCase()
          .includes(query);
      } catch {
        return false;
      }
    });
  }, [search, searchableItems]);

  const currentCount = searchableItems.length;

  const totalContentItems =
    portfolioList.length +
    servicesList.length +
    industriesList.length +
    solutionsList.length +
    articlesList.length +
    galleryList.length +
    testimonialsList.length +
    locationsList.length +
    faqsList.length;

  const verifiedPortfolioCount = portfolioList.filter(
    (item) => item.verified,
  ).length;

  const publishedTestimonials = testimonialsList.filter(
    (item) => item.published,
  ).length;

  const resetForm = () => setFormData(EMPTY_FORM);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    resetForm();
  };

  const openModal = (
    mode: 'create' | 'edit',
    id: string | null,
    data: FormDataState,
  ) => {
    setModalMode(mode);
    setEditingId(id);
    setFormData(data);
    setIsModalOpen(true);
  };

  const handleOpenCreate = () => {
    if (!currentTabMeta.editable) {
      toast.info(
        `${currentTabMeta.label} are currently read-only in this CMS view.`,
      );
      return;
    }

    openModal('create', null, { ...EMPTY_FORM });
  };

  const handleOpenEdit = (tab: EditableTab, id: string) => {
    if (tab === 'portfolio') {
      const item = portfolioList.find((entry) => entry.id === id);
      if (!item) return;

      openModal('edit', id, {
        ...EMPTY_FORM,
        title: item.name,
        client: item.client,
        category: item.category,
        slug: item.slug,
        summary: item.shortSummary,
        liveUrl: item.liveUrl ?? '',
      });
      return;
    }

    if (tab === 'services') {
      const item = servicesList.find((entry) => entry.id === id);
      if (!item) return;

      openModal('edit', id, {
        ...EMPTY_FORM,
        title: item.title,
        category: item.category,
        slug: item.slug,
        summary: item.overview || item.shortDesc,
      });
      return;
    }

    if (tab === 'gallery') {
      const item = galleryList.find((entry) => entry.id === id);
      if (!item) return;

      openModal('edit', id, {
        ...EMPTY_FORM,
        title: item.title,
        category: item.category,
        summary: item.caption,
        imageUrl: item.imageUrl,
        altText: item.altText,
      });
      return;
    }

    const item = testimonialsList.find((entry) => entry.id === id);
    if (!item) return;

    openModal('edit', id, {
      ...EMPTY_FORM,
      title: item.company,
      client: item.clientName,
      category: item.designation,
      slug: item.projectSlug ?? '',
      review: item.review,
      rating: normalizeRating(item.rating),
    });
  };

  const makeHttpUrl = (value: string): string | undefined => {
    const raw = normalizeText(value);
    if (!raw) return undefined;

    try {
      const parsed = new URL(raw);

      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return undefined;
      }

      return parsed.toString();
    } catch {
      return undefined;
    }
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

    if (!currentTabMeta.editable) {
      toast.error('This content section is read-only.');
      return;
    }

    if (activeTab === 'portfolio') {
      if (!title || !client) {
        toast.error('Project name and client entity are required.');
        return;
      }

      let safeLiveUrl: string | undefined;

      if (liveUrlInput) {
        safeLiveUrl = makeHttpUrl(liveUrlInput);

        if (!safeLiveUrl) {
          toast.error('Please enter a valid HTTP or HTTPS project URL.');
          return;
        }
      }

      const existing = editingId
        ? portfolioList.find((item) => item.id === editingId)
        : undefined;

      const baseItem: PortfolioItem =
        existing ??
        ({
          id: `port-${Date.now()}`,
          name: title,
          slug,
          client,
          industry: category || 'Government & Municipal',
          projectType: 'Enterprise Software Platform',
          category: category || 'Government & Municipal',
          technologies: [],
          shortSummary: summary,
          businessProblem: '',
          projectObjective: '',
          solutionDelivered: '',
          modules: [],
          workflow: '',
          integrations: [],
          verified: false,
          featured: false,
        } as PortfolioItem);

      const updatedItem: PortfolioItem = {
        ...baseItem,
        name: title,
        slug,
        client,
        industry: category || baseItem.industry,
        category: (category || baseItem.category) as PortfolioItem['category'],
        shortSummary: summary || baseItem.shortSummary,
        liveUrl: safeLiveUrl,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? portfolioList.map((item) =>
              item.id === editingId ? updatedItem : item,
            )
          : [updatedItem, ...portfolioList];

      try {
        storageService.savePortfolio(updated);
        setPortfolioList(updated);
        toast.success(
          modalMode === 'edit'
            ? 'Portfolio record updated.'
            : 'Portfolio record created.',
        );
        closeModal();
      } catch {
        toast.error('Portfolio could not be saved. Please try again.');
      }

      return;
    }

    if (activeTab === 'services') {
      if (!title) {
        toast.error('Service title is required.');
        return;
      }

      const existing = editingId
        ? servicesList.find((item) => item.id === editingId)
        : undefined;

      const baseItem: ServiceItem =
        existing ??
        ({
          id: `serv-${Date.now()}`,
          title,
          slug,
          category: category || 'Software Engineering',
          shortDesc: summary,
          overview: summary,
          businessProblems: [],
          solution: '',
          features: [],
          benefits: [],
          technologies: [],
          process: [],
          useCases: [],
          deliverables: [],
          faqs: [],
          relatedServices: [],
          relatedIndustries: [],
        } as ServiceItem);

      const updatedItem: ServiceItem = {
        ...baseItem,
        title,
        slug,
        category: category || baseItem.category,
        shortDesc: summary || baseItem.shortDesc,
        overview: summary || baseItem.overview,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? servicesList.map((item) =>
              item.id === editingId ? updatedItem : item,
            )
          : [updatedItem, ...servicesList];

      try {
        storageService.saveServices(updated);
        setServicesList(updated);
        toast.success(
          modalMode === 'edit'
            ? 'Service record updated.'
            : 'Service record created.',
        );
        closeModal();
      } catch {
        toast.error('Service could not be saved. Please try again.');
      }

      return;
    }

    if (activeTab === 'gallery') {
      if (!title || !imageUrlInput) {
        toast.error('Asset title and image URL are required.');
        return;
      }

      const safeImageUrl = makeHttpUrl(imageUrlInput);

      if (!safeImageUrl) {
        toast.error('Please enter a valid HTTP or HTTPS image URL.');
        return;
      }

      const existing = editingId
        ? galleryList.find((item) => item.id === editingId)
        : undefined;

      const newAsset: GalleryItem = {
        id: existing?.id ?? `gal-${Date.now()}`,
        title,
        category: category || 'Technology',
        imageUrl: safeImageUrl,
        altText: altText || title,
        caption: summary || title,
        tags: Array.from(
          new Set([category || 'Technology', 'Engineering']),
        ),
        featured: existing?.featured ?? false,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? galleryList.map((item) =>
              item.id === editingId ? newAsset : item,
            )
          : [newAsset, ...galleryList];

      try {
        storageService.saveGallery(updated);
        setGalleryList(updated);
        toast.success(
          modalMode === 'edit'
            ? 'Gallery asset updated.'
            : 'Gallery asset added.',
        );
        closeModal();
      } catch {
        toast.error('Gallery asset could not be saved.');
      }

      return;
    }

    if (activeTab === 'testimonials') {
      if (!client || !review) {
        toast.error('Client representative and review are required.');
        return;
      }

      const existing = editingId
        ? testimonialsList.find((item) => item.id === editingId)
        : undefined;

      const newReview: TestimonialItem = {
        id: existing?.id ?? `test-${Date.now()}`,
        clientName: client,
        company: title || 'Verified Partner Entity',
        designation: category || 'Project Representative',
        review,
        rating: normalizeRating(formData.rating),
        projectSlug: normalizeText(formData.slug) || undefined,
        published: existing?.published ?? true,
        order: existing?.order ?? testimonialsList.length + 1,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? testimonialsList.map((item) =>
              item.id === editingId ? newReview : item,
            )
          : [newReview, ...testimonialsList];

      try {
        storageService.saveTestimonials(updated);
        setTestimonialsList(updated);
        toast.success(
          modalMode === 'edit'
            ? 'Review record updated.'
            : 'Review record created.',
        );
        closeModal();
      } catch {
        toast.error('Review could not be saved.');
      }
    }
  };

  const requestDelete = (
    tab: EditableTab,
    id: string,
    label: string,
  ) => {
    setDeleteTarget({ tab, id, label });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.tab === 'portfolio') {
        const updated = portfolioList.filter(
          (item) => item.id !== deleteTarget.id,
        );
        storageService.savePortfolio(updated);
        setPortfolioList(updated);
      } else if (deleteTarget.tab === 'services') {
        const updated = servicesList.filter(
          (item) => item.id !== deleteTarget.id,
        );
        storageService.saveServices(updated);
        setServicesList(updated);
      } else if (deleteTarget.tab === 'gallery') {
        const updated = galleryList.filter(
          (item) => item.id !== deleteTarget.id,
        );
        storageService.saveGallery(updated);
        setGalleryList(updated);
      } else {
        const updated = testimonialsList.filter(
          (item) => item.id !== deleteTarget.id,
        );
        storageService.saveTestimonials(updated);
        setTestimonialsList(updated);
      }

      toast.success('Record removed successfully.');
      setDeleteTarget(null);
    } catch {
      toast.error('Record could not be removed. Please try again.');
    }
  };

  const renderActions = (
    tab: EditableTab,
    id: string,
    label: string,
  ) => (
    <div className="flex items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => handleOpenEdit(tab, id)}
        aria-label={`Edit ${label}`}
        className="h-8 text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
      >
        <Edit2 className="h-4 w-4" />
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => requestDelete(tab, id, label)}
        aria-label={`Delete ${label}`}
        className="h-8 text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-7xl space-y-6">
        <header className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
                <FolderKanban className="h-6 w-6" />
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Content Operations
                </p>
                <h1 className="mt-1 text-2xl font-bold text-foreground">
                  Content &amp; Catalog Management
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                  Manage portfolio entries, services, gallery assets and
                  customer reviews from one organized workspace.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleOpenCreate}
              disabled={!currentTabMeta.editable}
              className="gap-2 bg-amber-500 text-[#071A3D] hover:bg-amber-600 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Create {currentTabMeta.label}
            </Button>
          </div>
        </header>

        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <div>
              <h2 className="text-sm font-bold text-foreground">
                Content governance
              </h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Keep public content factual and approved. Publish only
                authentic client feedback and verified project claims.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label="CMS summary"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {[
            {
              label: 'Total catalog records',
              value: totalContentItems,
              icon: Layers,
            },
            {
              label: 'Verified portfolio',
              value: verifiedPortfolioCount,
              icon: ShieldCheck,
            },
            {
              label: 'Published reviews',
              value: publishedTestimonials,
              icon: Star,
            },
            {
              label: 'Current section records',
              value: currentCount,
              icon: FileText,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <Icon className="h-4 w-4 text-amber-500" />
                </div>
                <p className="mt-3 text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
              </article>
            );
          })}
        </section>

        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div
            className="flex gap-1 overflow-x-auto border-b border-border p-2"
            role="tablist"
            aria-label="CMS content sections"
          >
            {TAB_META.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              const countByTab: Record<CMSTab, number> = {
                portfolio: portfolioList.length,
                services: servicesList.length,
                industries: industriesList.length,
                solutions: solutionsList.length,
                articles: articlesList.length,
                gallery: galleryList.length,
                testimonials: testimonialsList.length,
                locations: locationsList.length,
                faqs: faqsList.length,
              };

              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearch('');
                  }}
                  className={[
                    'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
                    active
                      ? 'bg-amber-500 text-[#071A3D]'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  <span className="rounded-full bg-black/5 px-1.5 py-0.5 text-[10px] dark:bg-white/10">
                    {countByTab[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search ${currentTabMeta.label.toLowerCase()}...`}
                aria-label={`Search ${currentTabMeta.label}`}
                className="h-10 pl-9 focus-visible:ring-amber-500"
              />
            </div>

            <p className="text-xs text-muted-foreground">
              Showing{' '}
              <span className="font-bold text-foreground">
                {filteredItems.length}
              </span>{' '}
              of {currentCount} records
            </p>
          </div>
        </section>

        <section
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="space-y-4"
        >
          {activeTab === 'portfolio' && (
            filteredItems.length === 0 ? (
              <EmptyState
                title="No portfolio records found"
                description="Try a different search or create a new portfolio entry."
                actionLabel="Create portfolio"
                onAction={handleOpenCreate}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as PortfolioItem[]).map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                            {item.category}
                          </span>
                          <h2 className="mt-3 text-base font-bold text-foreground">
                            {item.name}
                          </h2>
                        </div>
                        {item.verified && (
                          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" />
                        )}
                      </div>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Client: {item.client}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                        {item.shortSummary || 'No summary provided.'}
                      </p>

                      {item.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.technologies.slice(0, 5).map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3">
                      {item.liveUrl && makeHttpUrl(item.liveUrl) ? (
                        <a
                          href={makeHttpUrl(item.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
                        >
                          Open project <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">
                          Internal record
                        </span>
                      )}
                      {renderActions('portfolio', item.id, item.name)}
                    </div>
                  </article>
                ))}
              </div>
            )
          )}

          {activeTab === 'services' && (
            filteredItems.length === 0 ? (
              <EmptyState
                title="No services found"
                description="Try a different search or add a service."
                actionLabel="Create service"
                onAction={handleOpenCreate}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as ServiceItem[]).map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div>
                      <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                        {item.category}
                      </span>
                      <h2 className="mt-3 text-base font-bold text-foreground">
                        {item.title}
                      </h2>
                      <p className="mt-2 line-clamp-4 text-sm leading-6 text-muted-foreground">
                        {item.overview || item.shortDesc || 'No description provided.'}
                      </p>
                      <p className="mt-3 break-all font-mono text-[10px] text-muted-foreground">
                        /{item.slug}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end border-t border-border pt-3">
                      {renderActions('services', item.id, item.title)}
                    </div>
                  </article>
                ))}
              </div>
            )
          )}

          {activeTab === 'industries' && (
            <ReadOnlyGrid
              items={filteredItems as IndustryItem[]}
              emptyTitle="No industries found"
              emptyDescription="Try a different search term."
              renderItem={(item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-base font-bold text-foreground">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.overview}
                  </p>
                  <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                    Verified case studies: {item.verifiedCaseStudies.length}
                  </p>
                </article>
              )}
            />
          )}

          {activeTab === 'solutions' && (
            <ReadOnlyGrid
              items={filteredItems as SolutionItem[]}
              emptyTitle="No solutions found"
              emptyDescription="Try a different search term."
              renderItem={(item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-base font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.overview}
                  </p>
                </article>
              )}
            />
          )}

          {activeTab === 'articles' && (
            <ReadOnlyGrid
              items={filteredItems as InsightArticle[]}
              emptyTitle="No insights found"
              emptyDescription="Try a different search term."
              renderItem={(item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-semibold text-muted-foreground">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {item.publishedDate}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.summary}
                  </p>
                  <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                    Author: {item.author}
                  </p>
                </article>
              )}
            />
          )}

          {activeTab === 'gallery' && (
            filteredItems.length === 0 ? (
              <EmptyState
                title="No gallery assets found"
                description="Try a different search or add a media asset."
                actionLabel="Add media asset"
                onAction={handleOpenCreate}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {(filteredItems as GalleryItem[]).map((item) => (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={makeHttpUrl(item.imageUrl)}
                        alt={item.altText || item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.style.visibility = 'hidden';
                        }}
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                        {item.category}
                      </span>
                      <h2 className="mt-2 text-base font-bold text-foreground">
                        {item.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {item.caption}
                      </p>
                      <div className="mt-4 flex justify-end border-t border-border pt-3">
                        {renderActions('gallery', item.id, item.title)}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )
          )}

          {activeTab === 'testimonials' && (
            <>
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <p className="text-xs leading-5 text-muted-foreground">
                  Publish only authentic customer feedback that is approved
                  for public use.
                </p>
              </div>

              {filteredItems.length === 0 ? (
                <EmptyState
                  title="No review records found"
                  description="Try a different search or add a verified review."
                  actionLabel="Add review"
                  onAction={handleOpenCreate}
                />
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {(filteredItems as TestimonialItem[]).map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1 text-amber-500">
                          {Array.from({
                            length: normalizeRating(item.rating),
                          }).map((_, index) => (
                            <Star
                              key={index}
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </div>
                        <span
                          className={[
                            'rounded-full px-2.5 py-1 text-[10px] font-bold',
                            item.published
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : 'bg-muted text-muted-foreground',
                          ].join(' ')}
                        >
                          {item.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">
                        “{item.review}”
                      </p>
                      <div className="mt-4 flex items-end justify-between gap-3 border-t border-border pt-4">
                        <div className="min-w-0">
                          <h2 className="truncate text-sm font-bold text-foreground">
                            {item.clientName}
                          </h2>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {item.company} · {item.designation}
                          </p>
                        </div>
                        {renderActions('testimonials', item.id, item.clientName)}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'locations' && (
            <ReadOnlyGrid
              items={filteredItems}
              emptyTitle="No locations found"
              emptyDescription="No company location is configured in settings."
              renderItem={(location, index) => {
                const item = location as {
                  city?: string;
                  state?: string;
                  country?: string;
                  address?: string;
                  phone?: string;
                };

                return (
                  <article
                    key={`${normalizeText(item.city)}-${index}`}
                    className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-bold text-foreground">
                          {normalizeText(item.city) || 'Company location'}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {[item.state, item.country]
                            .map(normalizeText)
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      {normalizeText(item.address) || 'Address not available'}
                    </p>
                    {normalizeText(item.phone) && (
                      <p className="mt-3 text-xs font-semibold text-foreground">
                        {normalizeText(item.phone)}
                      </p>
                    )}
                  </article>
                );
              }}
            />
          )}

          {activeTab === 'faqs' && (
            <ReadOnlyGrid
              items={filteredItems}
              emptyTitle="No FAQs found"
              emptyDescription="No matching questions were found."
              renderItem={(faq, index) => {
                const item = faq as {
                  category?: string;
                  question?: string;
                  answer?: string;
                };

                return (
                  <article
                    key={`${normalizeText(item.question)}-${index}`}
                    className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                      {normalizeText(item.category) || 'General'}
                    </span>
                    <h2 className="mt-3 text-base font-bold leading-6 text-foreground">
                      {normalizeText(item.question)}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {normalizeText(item.answer)}
                    </p>
                  </article>
                );
              }}
            />
          )}
        </section>

        {/* Create / Edit modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="cms-modal-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
            >
              <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card px-6 py-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                    Content record
                  </p>
                  <h2 id="cms-modal-title" className="mt-1 text-lg font-bold text-foreground">
                    {modalMode === 'create' ? 'Create' : 'Edit'} {currentTabMeta.label}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  aria-label="Close dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <form onSubmit={handleSaveItem} className="space-y-5 p-6">
                {(activeTab === 'portfolio' || activeTab === 'services') && (
                  <>
                    <FormField
                      label={activeTab === 'portfolio' ? 'Project name' : 'Service title'}
                      required
                    >
                      <Input
                        value={formData.title}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            title: event.target.value,
                          }))
                        }
                        required
                        maxLength={180}
                        className="h-11 focus-visible:ring-amber-500"
                        placeholder="Enter a clear, descriptive title"
                      />
                    </FormField>

                    {activeTab === 'portfolio' && (
                      <FormField label="Client entity" required>
                        <Input
                          value={formData.client}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              client: event.target.value,
                            }))
                          }
                          required
                          maxLength={180}
                          className="h-11 focus-visible:ring-amber-500"
                          placeholder="Approved organization name"
                        />
                      </FormField>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Category">
                        <Input
                          value={formData.category}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              category: event.target.value,
                            }))
                          }
                          maxLength={100}
                          className="h-11 focus-visible:ring-amber-500"
                          placeholder="Category"
                        />
                      </FormField>
                      <FormField label="Slug">
                        <Input
                          value={formData.slug}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              slug: event.target.value,
                            }))
                          }
                          maxLength={140}
                          className="h-11 focus-visible:ring-amber-500"
                          placeholder="generated-from-title"
                        />
                      </FormField>
                    </div>

                    {activeTab === 'portfolio' && (
                      <FormField label="Live project URL">
                        <Input
                          type="url"
                          value={formData.liveUrl}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              liveUrl: event.target.value,
                            }))
                          }
                          className="h-11 focus-visible:ring-amber-500"
                          placeholder="https://example.com"
                        />
                      </FormField>
                    )}

                    <FormField label="Summary">
                      <Textarea
                        rows={5}
                        value={formData.summary}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            summary: event.target.value,
                          }))
                        }
                        maxLength={3000}
                        className="resize-y leading-6 focus-visible:ring-amber-500"
                        placeholder="Enter accurate, approved information."
                      />
                    </FormField>
                  </>
                )}

                {activeTab === 'gallery' && (
                  <>
                    <FormField label="Asset title" required>
                      <Input
                        value={formData.title}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            title: event.target.value,
                          }))
                        }
                        required
                        maxLength={180}
                        className="h-11 focus-visible:ring-amber-500"
                      />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Category">
                        <Input
                          value={formData.category}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              category: event.target.value,
                            }))
                          }
                          maxLength={100}
                          className="h-11 focus-visible:ring-amber-500"
                        />
                      </FormField>
                      <FormField label="Image URL" required>
                        <Input
                          type="url"
                          value={formData.imageUrl}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              imageUrl: event.target.value,
                            }))
                          }
                          required
                          className="h-11 focus-visible:ring-amber-500"
                          placeholder="https://example.com/image.webp"
                        />
                      </FormField>
                    </div>

                    <FormField label="Alt text">
                      <Input
                        value={formData.altText}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            altText: event.target.value,
                          }))
                        }
                        maxLength={250}
                        className="h-11 focus-visible:ring-amber-500"
                        placeholder="Describe the image for accessibility"
                      />
                    </FormField>

                    <FormField label="Caption">
                      <Textarea
                        rows={4}
                        value={formData.summary}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            summary: event.target.value,
                          }))
                        }
                        maxLength={1000}
                        className="focus-visible:ring-amber-500"
                      />
                    </FormField>
                  </>
                )}

                {activeTab === 'testimonials' && (
                  <>
                    <FormField label="Client representative" required>
                      <Input
                        value={formData.client}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            client: event.target.value,
                          }))
                        }
                        required
                        maxLength={180}
                        className="h-11 focus-visible:ring-amber-500"
                      />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Company / organization">
                        <Input
                          value={formData.title}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              title: event.target.value,
                            }))
                          }
                          maxLength={180}
                          className="h-11 focus-visible:ring-amber-500"
                        />
                      </FormField>
                      <FormField label="Designation">
                        <Input
                          value={formData.category}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              category: event.target.value,
                            }))
                          }
                          maxLength={120}
                          className="h-11 focus-visible:ring-amber-500"
                        />
                      </FormField>
                    </div>

                    <FormField label="Related project slug">
                      <Input
                        value={formData.slug}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            slug: event.target.value,
                          }))
                        }
                        maxLength={140}
                        className="h-11 focus-visible:ring-amber-500"
                      />
                    </FormField>

                    <FormField label="Review text" required>
                      <Textarea
                        rows={5}
                        value={formData.review}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            review: event.target.value,
                          }))
                        }
                        required
                        maxLength={4000}
                        className="leading-6 focus-visible:ring-amber-500"
                        placeholder="Enter authentic, approved client feedback."
                      />
                    </FormField>

                    <FormField label="Rating">
                      <select
                        value={formData.rating}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            rating: normalizeRating(Number(event.target.value)),
                          }))
                        }
                        className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} / 5
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </>
                )}

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <p className="text-xs leading-5 text-muted-foreground">
                      Review all information before saving. Public content
                      should be accurate and authorized for publication.
                    </p>
                  </div>
                </div>

                <footer className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeModal}
                    className="sm:min-w-28"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="gap-2 bg-amber-500 text-[#071A3D] hover:bg-amber-600 sm:min-w-36"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {modalMode === 'create' ? 'Create record' : 'Save changes'}
                  </Button>
                </footer>
              </form>
            </section>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteTarget && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setDeleteTarget(null);
              }
            }}
          >
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-title"
              className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 className="h-5 w-5" />
              </div>
              <h2 id="delete-title" className="mt-4 text-lg font-bold text-foreground">
                Delete this record?
              </h2>
              <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
                You are about to remove{' '}
                <strong className="text-foreground">
                  {deleteTarget.label}
                </strong>
                . This action cannot be undone from this screen.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={confirmDelete}
                  className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete record
                </Button>
              </div>
            </section>
          </div>
        )}
      </main>
    </AdminLayout>
  );
};

type FormFieldProps = {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  htmlFor?: string;
  description?: string;
};

const FormField: FC<FormFieldProps> = ({
  label,
  required = false,
  children,
  htmlFor,
  description,
}) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-foreground"
      >
        {label}

        {required && (
          <span
            className="ml-1 text-red-500"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {children}

      {description && (
        <p className="text-xs leading-5 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                 Empty State                                */
/* -------------------------------------------------------------------------- */

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: FC<{ className?: string }>;
};

const EmptyState: FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon = Search,
}) => {
  const hasAction = Boolean(actionLabel && onAction);

  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/70 px-6 py-12 text-center transition-colors duration-200 hover:border-amber-500/40">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <h2 className="mt-5 text-lg font-bold tracking-tight text-foreground">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>

      {hasAction && (
        <Button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                Read-Only Grid                              */
/* -------------------------------------------------------------------------- */

type ReadOnlyGridProps<T> = {
  items: T[];
  emptyTitle: string;
  emptyDescription: string;
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey?: (item: T, index: number) => React.Key;
  emptyIcon?: FC<{ className?: string }>;
};

function ReadOnlyGrid<T>({
  items,
  emptyTitle,
  emptyDescription,
  renderItem,
  getKey,
  emptyIcon = Search,
}: ReadOnlyGridProps<T>) {
  if (items.length === 0) {
    return (
      <section
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        aria-live="polite"
      >
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          icon={emptyIcon}
        />
      </section>
    );
  }

  return (
    <section
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
      aria-live="polite"
    >
      {items.map((item, index) => {
        const renderedItem = renderItem(item, index);
        const key = getKey?.(item, index);

        if (key !== undefined) {
          return (
            <Fragment key={key}>
              {renderedItem}
            </Fragment>
          );
        }

        return renderedItem;
      })}
    </section>
  );
}