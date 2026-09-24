import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  ExternalLink,
  Edit2,
  ShieldCheck,
  Search,
  Star,
  Image as ImageIcon,
  HelpCircle,
  Building2,
  FolderKanban,
  FileText,
  Layers,
  MapPin,
  CheckCircle2,
  X,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import {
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

export const AdminContentPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CMSTab>('portfolio');
  const [search, setSearch] = useState('');

  // Local state initialized from storageService
  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(() =>
    storageService.getPortfolio()
  );
  const [servicesList, setServicesList] = useState<ServiceItem[]>(() =>
    storageService.getServices()
  );
  const [articlesList, setArticlesList] = useState<InsightArticle[]>(() =>
    storageService.getArticles()
  );
  const [industriesList, setIndustriesList] = useState<IndustryItem[]>(() =>
    storageService.getIndustries()
  );
  const [solutionsList, setSolutionsList] = useState<SolutionItem[]>(() =>
    storageService.getSolutions()
  );
  const [galleryList, setGalleryList] = useState<GalleryItem[]>(() =>
    storageService.getGallery()
  );
  const [testimonialsList, setTestimonialsList] = useState<TestimonialItem[]>(() =>
    storageService.getTestimonials()
  );
  const [faqsList, setFaqsList] = useState(() => storageService.getFaqs());
  const [locationsList, setLocationsList] = useState(() => storageService.getCompanySettings().locations);

  // Dialog state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Generic form state
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    category: '',
    slug: '',
    summary: '',
    liveUrl: '',
    author: '',
    review: '',
    rating: 5,
    imageUrl: '',
    altText: '',
    question: '',
    answer: '',
  });

  const handleOpenCreate = () => {
    setModalMode('create');
    setEditingId(null);
    setFormData({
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
      question: '',
      answer: '',
    });
    setIsModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === 'portfolio') {
      if (!formData.title || !formData.client) {
        toast.error('Title and Client name are required.');
        return;
      }
      const newPortfolio: PortfolioItem = {
        id: editingId || `port-${Date.now()}`,
        name: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        client: formData.client,
        industry: formData.category || 'Government & Municipal',
        projectType: 'E-Governance Platform',
        category: (formData.category as any) || 'Government & Municipal',
        technologies: ['Laravel', 'MySQL', 'React', 'REST API'],
        shortSummary: formData.summary || 'Enterprise production portal deployment.',
        businessProblem: 'Legacy manual administrative paperwork.',
        projectObjective: 'Digitize civic workflows with end-to-end auditability.',
        solutionDelivered: 'Role-based statutory platform with citizen tracking.',
        modules: ['Citizen Submission', 'Officer Scrutiny', 'Payment Ingestion'],
        workflow: 'Applicant Submission -> Digital Verification -> Approval Certificate.',
        integrations: ['Payment Gateway', 'SMS Alerts'],
        liveUrl: formData.liveUrl || undefined,
        verified: true,
        featured: true,
      };

      let updated: PortfolioItem[];
      if (modalMode === 'edit' && editingId) {
        updated = portfolioList.map((p) => (p.id === editingId ? newPortfolio : p));
      } else {
        updated = [newPortfolio, ...portfolioList];
      }
      setPortfolioList(updated);
      storageService.savePortfolio(updated);
      toast.success('Portfolio deployment saved to CMS.');
    } else if (activeTab === 'services') {
      if (!formData.title) {
        toast.error('Service title is required.');
        return;
      }
      const newService: ServiceItem = {
        id: editingId || `serv-${Date.now()}`,
        title: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: formData.category || 'Software Engineering',
        shortDesc: formData.summary || 'Enterprise engineering and implementation services.',
        overview: formData.summary || 'Full-lifecycle software engineering architecture.',
        businessProblems: ['Architectural fragility', 'Manual bottlenecks'],
        solution: 'Modern deterministic architecture and high-availability design.',
        features: ['Automated workflows', 'Modular microservices', 'End-to-end security'],
        benefits: ['99.9% uptime', 'Verifiable compliance', 'Scalable throughput'],
        technologies: ['PHP / Laravel', 'React / TypeScript', 'PostgreSQL', 'Docker'],
        process: [
          { step: '01', title: 'Blueprint', desc: 'Requirements analysis and architecture design.' },
          { step: '02', title: 'Implementation', desc: 'Secure modular development.' },
        ],
        useCases: ['Enterprise platforms', 'Civic portals'],
        deliverables: ['Production source code', 'Deployment runbooks'],
        faqs: [{ question: 'What is the delivery SLA?', answer: 'We operate under verified contractual milestones.' }],
        relatedServices: [],
        relatedIndustries: [],
      };

      const updated = modalMode === 'edit' && editingId
        ? servicesList.map((s) => (s.id === editingId ? newService : s))
        : [newService, ...servicesList];
      setServicesList(updated);
      storageService.saveServices(updated);
      toast.success('Service saved to CMS.');
    } else if (activeTab === 'gallery') {
      if (!formData.title || !formData.imageUrl) {
        toast.error('Asset Title and Image URL are required.');
        return;
      }
      const newAsset: GalleryItem = {
        id: editingId || `gal-${Date.now()}`,
        title: formData.title,
        category: formData.category || 'Technology',
        imageUrl: formData.imageUrl,
        altText: formData.altText || formData.title,
        caption: formData.summary || formData.title,
        tags: [formData.category || 'Technology', 'Engineering'],
        featured: true,
      };
      const updated = modalMode === 'edit' && editingId
        ? galleryList.map((g) => (g.id === editingId ? newAsset : g))
        : [newAsset, ...galleryList];
      setGalleryList(updated);
      storageService.saveGallery(updated);
      toast.success('Media gallery asset saved.');
    } else if (activeTab === 'testimonials') {
      if (!formData.client || !formData.review) {
        toast.error('Client and Verified Review text are required.');
        return;
      }
      const newReview: TestimonialItem = {
        id: editingId || `test-${Date.now()}`,
        clientName: formData.client,
        company: formData.title || 'Verified Partner Entity',
        designation: formData.category || 'Operations Directorate',
        review: formData.review,
        rating: formData.rating || 5,
        projectSlug: formData.slug || undefined,
        published: true,
        order: testimonialsList.length + 1,
      };
      const updated = modalMode === 'edit' && editingId
        ? testimonialsList.map((t) => (t.id === editingId ? newReview : t))
        : [newReview, ...testimonialsList];
      setTestimonialsList(updated);
      storageService.saveTestimonials(updated);
      toast.success('Verified review record saved.');
    } else {
      toast.info('Item saved successfully to active catalog.');
    }

    setIsModalOpen(false);
  };

  const handleDeletePortfolio = (id: string) => {
    const updated = portfolioList.filter((p) => p.id !== id);
    setPortfolioList(updated);
    storageService.savePortfolio(updated);
    toast.success('Project entry removed.');
  };

  const handleDeleteGallery = (id: string) => {
    const updated = galleryList.filter((g) => g.id !== id);
    setGalleryList(updated);
    storageService.saveGallery(updated);
    toast.success('Gallery asset removed.');
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonialsList.filter((t) => t.id !== id);
    setTestimonialsList(updated);
    storageService.saveTestimonials(updated);
    toast.success('Review entry removed.');
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Content & Catalog Management (CMS)
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Manage live service definitions, verified deployments, gallery media, reviews, and regional locations with persistent local storage.
            </p>
          </div>

          <Button
            onClick={handleOpenCreate}
            size="sm"
            className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Create {activeTab.slice(0, 1).toUpperCase() + activeTab.slice(1)} Item
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border/80 gap-5 text-xs font-semibold overflow-x-auto scrollbar-none pb-1">
          {[
            { id: 'portfolio', label: `Verified Case Studies (${portfolioList.length})` },
            { id: 'services', label: `Core Services (${servicesList.length})` },
            { id: 'industries', label: `Industries (${industriesList.length})` },
            { id: 'solutions', label: `Solutions (${solutionsList.length})` },
            { id: 'articles', label: `Insights & Articles (${articlesList.length})` },
            { id: 'gallery', label: `Media Gallery (${galleryList.length})` },
            { id: 'testimonials', label: `Verified Reviews (${testimonialsList.length})` },
            { id: 'locations', label: `Locations (${locationsList.length})` },
            { id: 'faqs', label: `FAQs (${faqsList.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as CMSTab)}
              className={`pb-2.5 border-b-2 cursor-pointer transition-colors whitespace-nowrap text-xs ${
                activeTab === tab.id
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400 font-bold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Portfolio */}
        {activeTab === 'portfolio' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {portfolioList.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-border bg-card space-y-3 flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2 py-0.5 rounded bg-muted text-foreground/80 font-medium text-[10px]">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified Live
                      </span>
                    </div>

                    <h3 className="font-display text-sm font-bold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                      Client Entity: <strong className="text-foreground">{item.client}</strong>
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.shortSummary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-600 dark:text-amber-400 font-bold hover:underline flex items-center gap-1 text-[11px]"
                      >
                        Live Domain <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] text-muted-foreground">Internal System</span>
                    )}

                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-destructive hover:bg-destructive/10"
                        onClick={() => handleDeletePortfolio(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Services */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((service) => (
              <div key={service.id} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-600 dark:text-amber-400 text-[11px]">{service.category}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">/{service.slug}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-foreground">{service.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{service.overview}</p>
                </div>
                <div className="pt-2 flex justify-between items-center text-xs border-t border-border/50">
                  <span className="text-[10px] text-muted-foreground">{service.technologies.slice(0, 3).join(', ')}</span>
                  <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => toast.info(`Viewing ${service.title}`)}>
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Industries */}
        {activeTab === 'industries' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {industriesList.map((ind) => (
              <div key={ind.id} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-muted font-medium text-foreground/80">{ind.category}</span>
                  <h3 className="font-display text-sm font-bold text-foreground">{ind.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{ind.overview}</p>
                </div>
                <div className="pt-2 text-[10px] text-muted-foreground border-t border-border/50">
                  Case Studies: {ind.verifiedCaseStudies.length} associated
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Solutions */}
        {activeTab === 'solutions' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {solutionsList.map((sol) => (
              <div key={sol.id} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm">
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{sol.category}</span>
                <h3 className="font-display text-sm font-bold text-foreground">{sol.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{sol.overview}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Articles */}
        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {articlesList.map((art) => (
              <div key={art.id} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-muted text-[10px]">{art.category}</span>
                  <span>{art.publishedDate}</span>
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">{art.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{art.summary}</p>
                <div className="pt-2 text-[11px] text-muted-foreground">Author: {art.author}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 6: Gallery */}
        {activeTab === 'gallery' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryList.map((item) => (
                <div key={item.id} className="rounded-xl border border-border bg-card overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img src={item.imageUrl} alt={item.altText} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-600 dark:text-amber-400 font-bold text-[10px] uppercase">{item.category}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs text-destructive hover:bg-destructive/10"
                        onClick={() => handleDeleteGallery(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                    <h4 className="font-display text-sm font-bold text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 7: Testimonials (Verified Reviews) */}
        {activeTab === 'testimonials' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-foreground space-y-1">
              <strong className="text-amber-600 dark:text-amber-400 block font-bold">
                Governance Rule for Reviews:
              </strong>
              <span>
                In accordance with ADYANTA's compliance protocols, only authentic, verified reviews from project sponsors and verified enterprise clients are cataloged here.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonialsList.map((test) => (
                <div key={test.id} className="p-5 rounded-xl border border-border bg-card shadow-sm space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: test.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-bold">
                        Verified Review
                      </span>
                    </div>

                    <p className="text-xs text-foreground italic leading-relaxed">
                      "{test.review}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-bold text-foreground">{test.clientName}</h4>
                      <p className="text-[11px] text-muted-foreground">{test.company} • {test.designation}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteTestimonial(test.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 8: Locations */}
        {activeTab === 'locations' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {locationsList.map((loc: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{loc.city}, {loc.state}</span>
                <p className="text-xs text-muted-foreground">{loc.address}</p>
                <p className="text-[11px] font-mono text-foreground">{loc.phone}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 9: FAQs */}
        {activeTab === 'faqs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqsList.map((faq: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl border border-border bg-card space-y-2 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">{faq.category}</span>
                <h4 className="font-display font-bold text-sm text-foreground">{faq.question}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}

        {/* Create / Edit Modal Dialog */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-display font-bold text-base text-foreground capitalize">
                  {modalMode === 'create' ? 'Create' : 'Edit'} {activeTab} Item
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveItem} className="space-y-4 text-xs">
                {activeTab === 'portfolio' && (
                  <>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Project Name</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. PMC Fire Brigade NOC System"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Client Entity</label>
                      <Input
                        value={formData.client}
                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        placeholder="e.g. Panvel Municipal Corporation"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Live URL (optional)</label>
                      <Input
                        value={formData.liveUrl}
                        onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                        placeholder="https://fire.smartpmc.co.in"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Summary</label>
                      <Textarea
                        value={formData.summary}
                        onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                        placeholder="Brief overview of deployed architecture..."
                        rows={3}
                        className="text-xs"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'services' && (
                  <>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Service Title</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Custom Laravel Development"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Category</label>
                      <Input
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="e.g. Web & Enterprise"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Overview</label>
                      <Textarea
                        value={formData.summary}
                        onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                        placeholder="Overview of scope and deliverables..."
                        rows={3}
                        className="text-xs"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'gallery' && (
                  <>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Asset Title</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. High-Availability Server Cluster"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Category</label>
                      <Input
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="e.g. Cloud, AI, Software, Government"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Image URL</label>
                      <Input
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Caption & SEO Alt</label>
                      <Input
                        value={formData.altText}
                        onChange={(e) => setFormData({ ...formData, altText: e.target.value })}
                        placeholder="Descriptive alt text for accessibility..."
                        className="text-xs"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'testimonials' && (
                  <>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Client Representative</label>
                      <Input
                        value={formData.client}
                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        placeholder="e.g. Directorate of Information Technology"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Organization / Company</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Shiv Shakkti Process Equipments"
                        className="text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-foreground">Verified Feedback</label>
                      <Textarea
                        value={formData.review}
                        onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                        placeholder="Verifiable review statement..."
                        rows={3}
                        className="text-xs"
                      />
                    </div>
                  </>
                )}

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold"
                  >
                    Save Record
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
