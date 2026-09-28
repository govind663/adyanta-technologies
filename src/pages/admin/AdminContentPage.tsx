import {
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

const TAB_META: Array<{
  id: CMSTab;
  label: string;
  icon: typeof FolderKanban;
  editable: boolean;
}> = [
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

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
}

function normalizeText(value: unknown): string {
  return String(value ?? '').trim();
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

  const [portfolioList, setPortfolioList] = useState<
    PortfolioItem[]
  >(() => storageService.getPortfolio());

  const [servicesList, setServicesList] = useState<
    ServiceItem[]
  >(() => storageService.getServices());

  const [articlesList, setArticlesList] = useState<
    InsightArticle[]
  >(() => storageService.getArticles());

  const [industriesList, setIndustriesList] = useState<
    IndustryItem[]
  >(() => storageService.getIndustries());

  const [solutionsList, setSolutionsList] = useState<
    SolutionItem[]
  >(() => storageService.getSolutions());

  const [galleryList, setGalleryList] = useState<
    GalleryItem[]
  >(() => storageService.getGallery());

  const [testimonialsList, setTestimonialsList] =
    useState<TestimonialItem[]>(() =>
      storageService.getTestimonials(),
    );

  const [faqsList, setFaqsList] = useState(() =>
    storageService.getFaqs(),
  );

  const [locationsList, setLocationsList] = useState(() =>
    storageService.getCompanySettings().locations,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [modalMode, setModalMode] = useState<
    'create' | 'edit'
  >('create');

  const [editingId, setEditingId] = useState<string | null>(
    null,
  );

  const [deleteTarget, setDeleteTarget] =
    useState<DeleteTarget>(null);

  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] =
    useState<FormDataState>(EMPTY_FORM);

  const currentTabMeta = useMemo(
    () =>
      TAB_META.find((item) => item.id === activeTab) ??
      TAB_META[0],
    [activeTab],
  );

  const currentCount = useMemo(() => {
    switch (activeTab) {
      case 'portfolio':
        return portfolioList.length;
      case 'services':
        return servicesList.length;
      case 'industries':
        return industriesList.length;
      case 'solutions':
        return solutionsList.length;
      case 'articles':
        return articlesList.length;
      case 'gallery':
        return galleryList.length;
      case 'testimonials':
        return testimonialsList.length;
      case 'locations':
        return locationsList.length;
      case 'faqs':
        return faqsList.length;
      default:
        return 0;
    }
  }, [
    activeTab,
    portfolioList.length,
    servicesList.length,
    industriesList.length,
    solutionsList.length,
    articlesList.length,
    galleryList.length,
    testimonialsList.length,
    locationsList.length,
    faqsList.length,
  ]);

  const searchableItems = useMemo(() => {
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

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return searchableItems;
    }

    return searchableItems.filter((item) => {
      try {
        return JSON.stringify(item)
          .toLowerCase()
          .includes(query);
      } catch {
        return false;
      }
    });
  }, [search, searchableItems]);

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

  const resetForm = () => {
    setFormData(EMPTY_FORM);
  };

  const closeModal = () => {
    if (isSaving) {
      return;
    }

    setIsModalOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleOpenCreate = () => {
    if (!currentTabMeta.editable) {
      toast.info(
        `${currentTabMeta.label} are currently managed from the source catalog.`,
      );
      return;
    }

    setModalMode('create');
    setEditingId(null);

    setFormData({
      ...EMPTY_FORM,
      author: 'ADYANTA Engineering Lead',
    });

    setIsModalOpen(true);
  };

  const handleOpenEdit = (
    tab: EditableTab,
    id: string,
  ) => {
    if (tab === 'portfolio') {
      const item = portfolioList.find(
        (entry) => entry.id === id,
      );

      if (!item) {
        return;
      }

      setModalMode('edit');
      setEditingId(id);

      setFormData({
        title: item.name,
        client: item.client,
        category: item.category,
        slug: item.slug,
        summary: item.shortSummary,
        liveUrl: item.liveUrl ?? '',
        author: 'ADYANTA Engineering Lead',
        review: '',
        rating: 5,
        imageUrl: '',
        altText: '',
      });

      setIsModalOpen(true);
      return;
    }

    if (tab === 'services') {
      const item = servicesList.find(
        (entry) => entry.id === id,
      );

      if (!item) {
        return;
      }

      setModalMode('edit');
      setEditingId(id);

      setFormData({
        title: item.title,
        client: '',
        category: item.category,
        slug: item.slug,
        summary: item.overview || item.shortDesc,
        liveUrl: '',
        author: 'ADYANTA Engineering Lead',
        review: '',
        rating: 5,
        imageUrl: '',
        altText: '',
      });

      setIsModalOpen(true);
      return;
    }

    if (tab === 'gallery') {
      const item = galleryList.find(
        (entry) => entry.id === id,
      );

      if (!item) {
        return;
      }

      setModalMode('edit');
      setEditingId(id);

      setFormData({
        title: item.title,
        client: '',
        category: item.category,
        slug: '',
        summary: item.caption,
        liveUrl: '',
        author: 'ADYANTA Engineering Lead',
        review: '',
        rating: 5,
        imageUrl: item.imageUrl,
        altText: item.altText,
      });

      setIsModalOpen(true);
      return;
    }

    if (tab === 'testimonials') {
      const item = testimonialsList.find(
        (entry) => entry.id === id,
      );

      if (!item) {
        return;
      }

      setModalMode('edit');
      setEditingId(id);

      setFormData({
        title: item.company,
        client: item.clientName,
        category: item.designation,
        slug: item.projectSlug ?? '',
        summary: '',
        liveUrl: '',
        author: 'ADYANTA Engineering Lead',
        review: item.review,
        rating: normalizeRating(item.rating),
        imageUrl: '',
        altText: '',
      });

      setIsModalOpen(true);
    }
  };

  const handleSaveItem = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const title = normalizeText(formData.title);
    const client = normalizeText(formData.client);
    const category = normalizeText(formData.category);
    const summary = normalizeText(formData.summary);
    const liveUrl = normalizeText(formData.liveUrl);
    const imageUrl = normalizeText(formData.imageUrl);
    const altText = normalizeText(formData.altText);
    const review = normalizeText(formData.review);

    if (activeTab === 'portfolio') {
      if (!title || !client) {
        toast.error(
          'Project name and client entity are required.',
        );
        return;
      }

      const existing = editingId
        ? portfolioList.find(
            (item) => item.id === editingId,
          )
        : undefined;

      const baseItem =
        existing ??
        ({
          id: editingId || `port-${Date.now()}`,
          name: title,
          slug: slugify(formData.slug || title),
          client,
          industry:
            category || 'Government & Municipal',
          projectType: 'Enterprise Software Platform',
          category:
            category || 'Government & Municipal',
          technologies: [],
          shortSummary: summary,
          businessProblem: '',
          projectObjective: '',
          solutionDelivered: '',
          modules: [],
          workflow: '',
          integrations: [],
          liveUrl: liveUrl || undefined,
          verified: false,
          featured: false,
        } as PortfolioItem);

      const updatedItem: PortfolioItem = {
        ...baseItem,
        name: title,
        slug: slugify(formData.slug || title),
        client,
        industry:
          category || baseItem.industry,
        category:
          category || baseItem.category,
        shortSummary:
          summary || baseItem.shortSummary,
        liveUrl:
          liveUrl || undefined,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? portfolioList.map((item) =>
              item.id === editingId
                ? updatedItem
                : item,
            )
          : [updatedItem, ...portfolioList];

      setPortfolioList(updated);
      storageService.savePortfolio(updated);

      toast.success(
        modalMode === 'edit'
          ? 'Portfolio record updated successfully.'
          : 'Portfolio record created successfully.',
      );

      closeModal();
      return;
    }

    if (activeTab === 'services') {
      if (!title) {
        toast.error('Service title is required.');
        return;
      }

      const existing = editingId
        ? servicesList.find(
            (item) => item.id === editingId,
          )
        : undefined;

      const baseItem =
        existing ??
        ({
          id: editingId || `serv-${Date.now()}`,
          title,
          slug: slugify(formData.slug || title),
          category:
            category || 'Software Engineering',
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
        slug: slugify(formData.slug || title),
        category:
          category || baseItem.category,
        shortDesc:
          summary || baseItem.shortDesc,
        overview:
          summary || baseItem.overview,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? servicesList.map((item) =>
              item.id === editingId
                ? updatedItem
                : item,
            )
          : [updatedItem, ...servicesList];

      setServicesList(updated);
      storageService.saveServices(updated);

      toast.success(
        modalMode === 'edit'
          ? 'Service record updated successfully.'
          : 'Service record created successfully.',
      );

      closeModal();
      return;
    }

    if (activeTab === 'gallery') {
      if (!title || !imageUrl) {
        toast.error(
          'Asset title and image URL are required.',
        );
        return;
      }

      const existing = editingId
        ? galleryList.find(
            (item) => item.id === editingId,
          )
        : undefined;

      const newAsset: GalleryItem = {
        id: editingId || `gal-${Date.now()}`,
        title,
        category:
          category || 'Technology',
        imageUrl,
        altText:
          altText || title,
        caption:
          summary || title,
        tags: Array.from(
          new Set(
            [
              category || 'Technology',
              'Engineering',
            ].filter(Boolean),
          ),
        ),
        featured:
          existing?.featured ?? false,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? galleryList.map((item) =>
              item.id === editingId
                ? {
                    ...item,
                    ...newAsset,
                  }
                : item,
            )
          : [newAsset, ...galleryList];

      setGalleryList(updated);
      storageService.saveGallery(updated);

      toast.success(
        modalMode === 'edit'
          ? 'Gallery asset updated successfully.'
          : 'Gallery asset added successfully.',
      );

      closeModal();
      return;
    }

    if (activeTab === 'testimonials') {
      if (!client || !review) {
        toast.error(
          'Client representative and verified review are required.',
        );
        return;
      }

      const existing = editingId
        ? testimonialsList.find(
            (item) => item.id === editingId,
          )
        : undefined;

      const newReview: TestimonialItem = {
        id: editingId || `test-${Date.now()}`,
        clientName: client,
        company:
          title || 'Verified Partner Entity',
        designation:
          category || 'Project Representative',
        review,
        rating: normalizeRating(
          formData.rating,
        ),
        projectSlug:
          normalizeText(formData.slug) ||
          undefined,
        published:
          existing?.published ?? true,
        order:
          existing?.order ??
          testimonialsList.length + 1,
      };

      const updated =
        modalMode === 'edit' && editingId
          ? testimonialsList.map((item) =>
              item.id === editingId
                ? newReview
                : item,
            )
          : [newReview, ...testimonialsList];

      setTestimonialsList(updated);
      storageService.saveTestimonials(updated);

      toast.success(
        modalMode === 'edit'
          ? 'Review record updated successfully.'
          : 'Verified review record created successfully.',
      );

      closeModal();
      return;
    }

    toast.info(
      `${currentTabMeta.label} are currently read-only in this CMS view.`,
    );
  };

  const requestDelete = (
    tab: EditableTab,
    id: string,
    label: string,
  ) => {
    setDeleteTarget({
      tab,
      id,
      label,
    });
  };

  const confirmDelete = () => {
    if (!deleteTarget) {
      return;
    }

    if (deleteTarget.tab === 'portfolio') {
      const updated = portfolioList.filter(
        (item) => item.id !== deleteTarget.id,
      );

      setPortfolioList(updated);
      storageService.savePortfolio(updated);

      toast.success(
        'Portfolio record removed successfully.',
      );
    }

    if (deleteTarget.tab === 'services') {
      const updated = servicesList.filter(
        (item) => item.id !== deleteTarget.id,
      );

      setServicesList(updated);
      storageService.saveServices(updated);

      toast.success(
        'Service record removed successfully.',
      );
    }

    if (deleteTarget.tab === 'gallery') {
      const updated = galleryList.filter(
        (item) => item.id !== deleteTarget.id,
      );

      setGalleryList(updated);
      storageService.saveGallery(updated);

      toast.success(
        'Gallery asset removed successfully.',
      );
    }

    if (deleteTarget.tab === 'testimonials') {
      const updated = testimonialsList.filter(
        (item) => item.id !== deleteTarget.id,
      );

      setTestimonialsList(updated);
      storageService.saveTestimonials(updated);

      toast.success(
        'Review record removed successfully.',
      );
    }

    setDeleteTarget(null);
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-7xl space-y-6">
        {/* Page Header */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
                <FolderKanban className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Content Operations
                </p>

                <h1 className="mt-1 font-display text-2xl font-bold text-foreground">
                  Content &amp; Catalog Management
                </h1>

                <p className="mt-1 max-w-4xl text-xs leading-5 text-muted-foreground">
                  Manage verified portfolio records, services,
                  media assets and review content while keeping
                  company-facing information controlled and
                  reviewable.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleOpenCreate}
              disabled={!currentTabMeta.editable}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Create {currentTabMeta.label}
            </Button>
          </div>
        </section>

        {/* Governance */}
        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

            <div>
              <h2 className="text-sm font-bold text-foreground">
                Content Governance
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Publish only factual, reviewable information. Avoid
                fabricated metrics, awards, certifications,
                performance guarantees, testimonials or unsupported
                client claims.
              </p>
            </div>
          </div>
        </section>

        {/* Summary Stats */}
        <section
          aria-label="CMS summary"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">
              Total Catalog Records
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-foreground">
              {totalContentItems}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">
              Verified Portfolio
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {verifiedPortfolioCount}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">
              Published Reviews
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-foreground">
              {publishedTestimonials}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">
              Current Section
            </p>
            <p className="mt-2 truncate font-display text-2xl font-bold text-amber-600 dark:text-amber-400">
              {currentCount}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">
              {currentTabMeta.label} records
            </p>
          </div>
        </section>

        {/* Tabs */}
        <section className="rounded-2xl border border-border bg-card shadow-sm">
          <div
            className="flex gap-1 overflow-x-auto border-b border-border p-2"
            role="tablist"
            aria-label="CMS content sections"
          >
            {TAB_META.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              let count = 0;

              switch (tab.id) {
                case 'portfolio':
                  count = portfolioList.length;
                  break;
                case 'services':
                  count = servicesList.length;
                  break;
                case 'industries':
                  count = industriesList.length;
                  break;
                case 'solutions':
                  count = solutionsList.length;
                  break;
                case 'articles':
                  count = articlesList.length;
                  break;
                case 'gallery':
                  count = galleryList.length;
                  break;
                case 'testimonials':
                  count = testimonialsList.length;
                  break;
                case 'locations':
                  count = locationsList.length;
                  break;
                case 'faqs':
                  count = faqsList.length;
                  break;
              }

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearch('');
                  }}
                  className={[
                    'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-all',
                    'focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2',
                    active
                      ? 'bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className={[
                      'rounded-full px-1.5 py-0.5 text-[9px]',
                      active
                        ? 'bg-[#071A3D]/10 text-[#071A3D]'
                        : 'bg-muted text-muted-foreground',
                    ].join(' ')}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Toolbar */}
          <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={`Search ${currentTabMeta.label.toLowerCase()}...`}
                className="h-10 pl-9 pr-10 text-sm focus-visible:ring-amber-500"
                aria-label={`Search ${currentTabMeta.label}`}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="text-xs text-muted-foreground">
              Showing{' '}
              <span className="font-bold text-foreground">
                {filteredItems.length}
              </span>{' '}
              of{' '}
              <span className="font-bold text-foreground">
                {currentCount}
              </span>{' '}
              records
            </div>
          </div>
        </section>

        {/* Portfolio */}
        {activeTab === 'portfolio' && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.length === 0 ? (
              <EmptyState
                title="No portfolio records found"
                description="Try another search or create a new portfolio record."
                onAction={handleOpenCreate}
                actionLabel="Create Portfolio"
              />
            ) : (
              (filteredItems as PortfolioItem[]).map(
                (item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="inline-flex rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                            {item.category}
                          </span>

                          <h2 className="mt-2 font-display text-base font-bold leading-6 text-foreground">
                            {item.name}
                          </h2>

                          <p className="mt-1 text-[11px] text-muted-foreground">
                            Client:{' '}
                            <span className="font-semibold text-foreground">
                              {item.client}
                            </span>
                          </p>
                        </div>

                        {item.verified && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                      </div>

                      <p className="line-clamp-3 text-xs leading-5 text-muted-foreground">
                        {item.shortSummary}
                      </p>

                      {item.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies
                            .slice(0, 5)
                            .map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md border border-border bg-muted/50 px-2 py-1 text-[9px] font-medium text-muted-foreground"
                              >
                                {technology}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                      <div>
                        {item.liveUrl ? (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 hover:underline dark:text-amber-400"
                          >
                            Live Domain
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-[10px] text-muted-foreground">
                            Internal / controlled record
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleOpenEdit(
                              'portfolio',
                              item.id,
                            )
                          }
                          className="h-8 rounded-md px-2.5 text-xs text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                          aria-label={`Edit ${item.name}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            requestDelete(
                              'portfolio',
                              item.id,
                              item.name,
                            )
                          }
                          className="h-8 rounded-md px-2.5 text-xs text-destructive hover:bg-destructive/10"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </article>
                ),
              )
            )}
          </section>
        )}

        {/* Services */}
        {activeTab === 'services' && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.length === 0 ? (
              <EmptyState
                title="No services found"
                description="Try another search or create a new service record."
                onAction={handleOpenCreate}
                actionLabel="Create Service"
              />
            ) : (
              (filteredItems as ServiceItem[]).map(
                (service) => (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                          {service.category}
                        </span>

                        <span className="font-mono text-[9px] text-muted-foreground">
                          /{service.slug}
                        </span>
                      </div>

                      <h2 className="font-display text-base font-bold text-foreground">
                        {service.title}
                      </h2>

                      <p className="line-clamp-3 text-xs leading-5 text-muted-foreground">
                        {service.overview ||
                          service.shortDesc}
                      </p>

                      {service.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {service.technologies
                            .slice(0, 5)
                            .map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md bg-muted px-2 py-1 text-[9px] text-muted-foreground"
                              >
                                {technology}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex justify-end gap-2 border-t border-border/60 pt-4">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleOpenEdit(
                            'services',
                            service.id,
                          )
                        }
                        className="h-8 text-xs text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                      >
                        <Edit2 className="mr-1.5 h-3.5 w-3.5" />
                        Edit
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          requestDelete(
                            'services',
                            service.id,
                            service.title,
                          )
                        }
                        className="h-8 text-xs text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </article>
                ),
              )
            )}
          </section>
        )}

        {/* Industries */}
        {activeTab === 'industries' && (
          <ReadOnlyGrid
            items={
              filteredItems as IndustryItem[]
            }
            emptyTitle="No industries found"
            emptyDescription="Try another search term."
            renderItem={(item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
              >
                <span className="rounded-full bg-muted px-2.5 py-1 text-[9px] font-semibold text-muted-foreground">
                  {item.category}
                </span>

                <h2 className="mt-3 font-display text-base font-bold text-foreground">
                  {item.name}
                </h2>

                <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted-foreground">
                  {item.overview}
                </p>

                <div className="mt-4 border-t border-border/60 pt-3 text-[10px] text-muted-foreground">
                  Verified case studies:{' '}
                  <span className="font-bold text-foreground">
                    {item.verifiedCaseStudies.length}
                  </span>
                </div>
              </article>
            )}
          />
        )}

        {/* Solutions */}
        {activeTab === 'solutions' && (
          <ReadOnlyGrid
            items={
              filteredItems as SolutionItem[]
            }
            emptyTitle="No solutions found"
            emptyDescription="Try another search term."
            renderItem={(item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
              >
                <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                  {item.category}
                </span>

                <h2 className="mt-2 font-display text-base font-bold text-foreground">
                  {item.title}
                </h2>

                <p className="mt-2 line-clamp-4 text-xs leading-5 text-muted-foreground">
                  {item.overview}
                </p>
              </article>
            )}
          />
        )}

        {/* Articles */}
        {activeTab === 'articles' && (
          <ReadOnlyGrid
            items={
              filteredItems as InsightArticle[]
            }
            emptyTitle="No insights found"
            emptyDescription="Try another search term."
            renderItem={(article) => (
              <article
                key={article.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-muted px-2 py-1 text-[9px] font-semibold text-muted-foreground">
                    {article.category}
                  </span>

                  <span className="text-[9px] text-muted-foreground">
                    {article.publishedDate}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-base font-bold text-foreground">
                  {article.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted-foreground">
                  {article.summary}
                </p>

                <div className="mt-4 border-t border-border/60 pt-3 text-[10px] text-muted-foreground">
                  Author:{' '}
                  <span className="font-semibold text-foreground">
                    {article.author}
                  </span>
                </div>
              </article>
            )}
          />
        )}

        {/* Gallery */}
        {activeTab === 'gallery' && (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredItems.length === 0 ? (
              <EmptyState
                title="No media assets found"
                description="Try another search or add a new media asset."
                onAction={handleOpenCreate}
                actionLabel="Add Media Asset"
              />
            ) : (
              (filteredItems as GalleryItem[]).map(
                (item) => (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={item.imageUrl}
                        alt={item.altText}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="space-y-3 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                          {item.category}
                        </span>

                        {item.featured && (
                          <span className="text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                            Featured
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-base font-bold text-foreground">
                        {item.title}
                      </h2>

                      <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                        {item.caption}
                      </p>

                      <div className="flex justify-end gap-2 border-t border-border/60 pt-3">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleOpenEdit(
                              'gallery',
                              item.id,
                            )
                          }
                          className="h-8 text-xs text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                        >
                          <Edit2 className="mr-1.5 h-3.5 w-3.5" />
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            requestDelete(
                              'gallery',
                              item.id,
                              item.title,
                            )
                          }
                          className="h-8 text-xs text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </article>
                ),
              )
            )}
          </section>
        )}

        {/* Testimonials */}
        {activeTab === 'testimonials' && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-xs leading-5 text-muted-foreground">
                  Only authentic and reviewable customer feedback
                  should be published. Do not create or modify
                  reviews to imply experiences that cannot be
                  verified.
                </p>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <EmptyState
                title="No review records found"
                description="Try another search or create a verified review record."
                onAction={handleOpenCreate}
                actionLabel="Add Review"
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(filteredItems as TestimonialItem[]).map(
                  (item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1 text-amber-500">
                          {Array.from({
                            length: normalizeRating(
                              item.rating,
                            ),
                          }).map((_, index) => (
                            <Star
                              key={index}
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </div>

                        <span
                          className={[
                            'rounded-full px-2.5 py-1 text-[9px] font-bold',
                            item.published
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : 'bg-muted text-muted-foreground',
                          ].join(' ')}
                        >
                          {item.published
                            ? 'Published'
                            : 'Draft'}
                        </span>
                      </div>

                      <p className="mt-4 text-xs leading-6 text-muted-foreground">
                        “{item.review}”
                      </p>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-border/60 pt-4">
                        <div className="min-w-0">
                          <h2 className="truncate text-sm font-bold text-foreground">
                            {item.clientName}
                          </h2>

                          <p className="mt-1 truncate text-[10px] text-muted-foreground">
                            {item.company} ·{' '}
                            {item.designation}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleOpenEdit(
                                'testimonials',
                                item.id,
                              )
                            }
                            className="h-8 px-2.5 text-xs text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              requestDelete(
                                'testimonials',
                                item.id,
                                item.clientName,
                              )
                            }
                            className="h-8 px-2.5 text-xs text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </article>
                  ),
                )}
              </div>
            )}
          </section>
        )}

        {/* Locations */}
        {activeTab === 'locations' && (
          <ReadOnlyGrid
            items={filteredItems}
            emptyTitle="No locations found"
            emptyDescription="Try another city, state or address."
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
                  key={`${normalizeText(
                    item.city,
                  )}-${index}`}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                      <MapPin className="h-5 w-5" />
                    </span>

                    <div className="min-w-0">
                      <h2 className="font-display text-base font-bold text-foreground">
                        {normalizeText(
                          item.city,
                        ) || 'Location'}
                      </h2>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {[
                          item.state,
                          item.country,
                        ]
                          .map(normalizeText)
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-muted-foreground">
                    {normalizeText(
                      item.address,
                    ) || 'Address not available'}
                  </p>

                  {normalizeText(item.phone) && (
                    <p className="mt-3 text-[10px] font-semibold text-foreground">
                      {normalizeText(item.phone)}
                    </p>
                  )}
                </article>
              );
            }}
          />
        )}

        {/* FAQs */}
        {activeTab === 'faqs' && (
          <ReadOnlyGrid
            items={filteredItems}
            emptyTitle="No FAQs found"
            emptyDescription="Try another question or keyword."
            renderItem={(faq, index) => {
              const item = faq as {
                category?: string;
                question?: string;
                answer?: string;
              };

              return (
                <article
                  key={`${normalizeText(
                    item.question,
                  )}-${index}`}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                >
                  <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {normalizeText(
                      item.category,
                    ) || 'General'}
                  </span>

                  <h2 className="mt-3 font-display text-base font-bold leading-6 text-foreground">
                    {normalizeText(
                      item.question,
                    )}
                  </h2>

                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    {normalizeText(item.answer)}
                  </p>
                </article>
              );
            }}
          />
        )}

        {/* Edit/Create Modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
              if (
                event.target === event.currentTarget
              ) {
                closeModal();
              }
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="cms-modal-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
              onMouseDown={(event) =>
                event.stopPropagation()
              }
            >
              <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card px-6 py-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                    CMS Record
                  </p>

                  <h2
                    id="cms-modal-title"
                    className="mt-1 font-display text-lg font-bold text-foreground"
                  >
                    {modalMode === 'create'
                      ? 'Create'
                      : 'Edit'}{' '}
                    {currentTabMeta.label}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSaving}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50"
                  aria-label="Close CMS dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <form
                onSubmit={handleSaveItem}
                className="space-y-5 p-6"
              >
                {(activeTab === 'portfolio' ||
                  activeTab === 'services') && (
                  <>
                    <FormField
                      label={
                        activeTab === 'portfolio'
                          ? 'Project Name'
                          : 'Service Title'
                      }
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
                        placeholder={
                          activeTab === 'portfolio'
                            ? 'e.g. Municipal Fire NOC Portal'
                            : 'e.g. Custom Laravel Development'
                        }
                        className="h-11 text-sm focus-visible:ring-amber-500"
                        required
                      />
                    </FormField>

                    {activeTab === 'portfolio' && (
                      <FormField
                        label="Client Entity"
                        required
                      >
                        <Input
                          value={formData.client}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              client:
                                event.target.value,
                            }))
                          }
                          placeholder="Verified client / organization name"
                          className="h-11 text-sm focus-visible:ring-amber-500"
                          required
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
                              category:
                                event.target.value,
                            }))
                          }
                          placeholder="Government, Enterprise, AI..."
                          className="h-11 text-sm focus-visible:ring-amber-500"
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
                          placeholder="custom-project-slug"
                          className="h-11 text-sm focus-visible:ring-amber-500"
                        />
                      </FormField>
                    </div>

                    {activeTab === 'portfolio' && (
                      <FormField label="Live URL">
                        <Input
                          type="url"
                          value={formData.liveUrl}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              liveUrl:
                                event.target.value,
                            }))
                          }
                          placeholder="https://example.com"
                          className="h-11 text-sm focus-visible:ring-amber-500"
                        />
                      </FormField>
                    )}

                    <FormField
                      label={
                        activeTab === 'portfolio'
                          ? 'Project Summary'
                          : 'Service Overview'
                      }
                    >
                      <Textarea
                        rows={5}
                        value={formData.summary}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            summary:
                              event.target.value,
                          }))
                        }
                        placeholder="Write only factual and approved information..."
                        className="resize-y text-sm leading-6 focus-visible:ring-amber-500"
                      />
                    </FormField>
                  </>
                )}

                {activeTab === 'gallery' && (
                  <>
                    <FormField
                      label="Asset Title"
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
                        placeholder="Technology platform screenshot"
                        className="h-11 text-sm focus-visible:ring-amber-500"
                        required
                      />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Category">
                        <Input
                          value={formData.category}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              category:
                                event.target.value,
                            }))
                          }
                          placeholder="Technology, AI, Cloud..."
                          className="h-11 text-sm focus-visible:ring-amber-500"
                        />
                      </FormField>

                      <FormField
                        label="Image URL"
                        required
                      >
                        <Input
                          type="url"
                          value={formData.imageUrl}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              imageUrl:
                                event.target.value,
                            }))
                          }
                          placeholder="https://..."
                          className="h-11 text-sm focus-visible:ring-amber-500"
                          required
                        />
                      </FormField>
                    </div>

                    <FormField label="SEO Alt Text">
                      <Input
                        value={formData.altText}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            altText:
                              event.target.value,
                          }))
                        }
                        placeholder="Describe the image accurately"
                        className="h-11 text-sm focus-visible:ring-amber-500"
                      />
                    </FormField>

                    <FormField label="Caption">
                      <Textarea
                        rows={4}
                        value={formData.summary}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            summary:
                              event.target.value,
                          }))
                        }
                        placeholder="Short factual caption..."
                        className="text-sm leading-6 focus-visible:ring-amber-500"
                      />
                    </FormField>
                  </>
                )}

                {activeTab === 'testimonials' && (
                  <>
                    <FormField
                      label="Client Representative"
                      required
                    >
                      <Input
                        value={formData.client}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            client:
                              event.target.value,
                          }))
                        }
                        placeholder="Verified client representative"
                        className="h-11 text-sm focus-visible:ring-amber-500"
                        required
                      />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Company / Organization">
                        <Input
                          value={formData.title}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              title:
                                event.target.value,
                            }))
                          }
                          placeholder="Organization name"
                          className="h-11 text-sm focus-visible:ring-amber-500"
                        />
                      </FormField>

                      <FormField label="Designation">
                        <Input
                          value={formData.category}
                          onChange={(event) =>
                            setFormData((current) => ({
                              ...current,
                              category:
                                event.target.value,
                            }))
                          }
                          placeholder="Role / designation"
                          className="h-11 text-sm focus-visible:ring-amber-500"
                        />
                      </FormField>
                    </div>

                    <FormField label="Project Slug">
                      <Input
                        value={formData.slug}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            slug: event.target.value,
                          }))
                        }
                        placeholder="optional-project-slug"
                        className="h-11 text-sm focus-visible:ring-amber-500"
                      />
                    </FormField>

                    <FormField
                      label="Verified Review"
                      required
                    >
                      <Textarea
                        rows={5}
                        value={formData.review}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            review:
                              event.target.value,
                          }))
                        }
                        placeholder="Enter only authentic, reviewable feedback..."
                        className="text-sm leading-6 focus-visible:ring-amber-500"
                        required
                      />
                    </FormField>

                    <FormField label="Rating">
                      <select
                        value={formData.rating}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            rating: normalizeRating(
                              Number(
                                event.target.value,
                              ),
                            ),
                          }))
                        }
                        className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        {[1, 2, 3, 4, 5].map(
                          (rating) => (
                            <option
                              key={rating}
                              value={rating}
                            >
                              {rating} / 5
                            </option>
                          ),
                        )}
                      </select>
                    </FormField>
                  </>
                )}

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

                    <p className="text-[11px] leading-5 text-muted-foreground">
                      This record may be displayed publicly. Save
                      only information that is accurate, approved
                      and appropriate for public publication.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeModal}
                    disabled={isSaving}
                    className="rounded-md border-amber-500 bg-background px-5 py-2.5 text-sm font-semibold text-amber-600 hover:bg-amber-500 hover:text-[#071A3D] dark:text-amber-400"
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
                      ? 'Saving...'
                      : modalMode === 'create'
                        ? 'Create Record'
                        : 'Save Changes'}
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
              if (
                event.target === event.currentTarget
              ) {
                setDeleteTarget(null);
              }
            }}
          >
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-title"
              className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
              onMouseDown={(event) =>
                event.stopPropagation()
              }
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 className="h-5 w-5" />
              </div>

              <h2
                id="delete-title"
                className="mt-4 text-lg font-bold text-foreground"
              >
                Remove this record?
              </h2>

              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                You are about to remove{' '}
                <span className="font-semibold text-foreground">
                  "{deleteTarget.label}"
                </span>
                . This change will be written to the current
                application storage.
              </p>

              <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setDeleteTarget(null)
                  }
                  className="rounded-md px-5 py-2.5 text-sm font-semibold"
                >
                  Cancel
                </Button>

                <Button
                  type="button"
                  onClick={confirmDelete}
                  className="rounded-md bg-destructive px-5 py-2.5 text-sm font-semibold text-destructive-foreground hover:bg-destructive/90 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <Trash2 className="mr-1.5 h-4 w-4" />
                  Remove Record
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
};

const FormField: FC<FormFieldProps> = ({
  label,
  required = false,
  children,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-foreground">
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
    </div>
  );
};

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

const EmptyState: FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="col-span-full rounded-2xl border border-dashed border-border bg-card p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
        <Search className="h-6 w-6" />
      </div>

      <h2 className="mt-4 text-lg font-bold text-foreground">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
        {description}
      </p>

      <Button
        type="button"
        onClick={onAction}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
      >
        <Plus className="h-4 w-4" />
        {actionLabel}
      </Button>
    </div>
  );
};

type ReadOnlyGridProps<T> = {
  items: T[];
  emptyTitle: string;
  emptyDescription: string;
  renderItem: (item: T, index: number) => React.ReactNode;
};

function ReadOnlyGrid<T>({
  items,
  emptyTitle,
  emptyDescription,
  renderItem,
}: ReadOnlyGridProps<T>) {
  if (items.length === 0) {
    return (
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          onAction={() => undefined}
          actionLabel="No Action Available"
        />
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map(renderItem)}
    </section>
  );
}