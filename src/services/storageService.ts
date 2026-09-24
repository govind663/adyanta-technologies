import {
  LeadItem,
  VisitorAnalytics,
  ServiceItem,
  PortfolioItem,
  ChatbotKnowledgeItem,
  InsightArticle,
  GalleryItem,
  TestimonialItem,
  IndustryItem,
  SolutionItem,
} from '@/types/adyanta';
import {
  INITIAL_LEADS,
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  CHATBOT_KNOWLEDGE_BASE,
  INSIGHTS_ARTICLES,
  COMPANY_INFO,
  FAQ_ITEMS,
} from '@/data/mockData';
import { INITIAL_GALLERY_ITEMS } from '@/data/galleryData';

const LEADS_STORAGE_KEY = 'adyanta_leads_store_v1';
const ANALYTICS_STORAGE_KEY = 'adyanta_analytics_store_v1';
const SERVICES_STORAGE_KEY = 'adyanta_services_store_v1';
const PORTFOLIO_STORAGE_KEY = 'adyanta_portfolio_store_v1';
const KB_STORAGE_KEY = 'adyanta_kb_store_v1';
const ARTICLES_STORAGE_KEY = 'adyanta_articles_store_v1';
const GALLERY_STORAGE_KEY = 'adyanta_gallery_store_v1';
const TESTIMONIALS_STORAGE_KEY = 'adyanta_testimonials_store_v1';
const INDUSTRIES_STORAGE_KEY = 'adyanta_industries_store_v1';
const SOLUTIONS_STORAGE_KEY = 'adyanta_solutions_store_v1';
const FAQS_STORAGE_KEY = 'adyanta_faqs_store_v1';
const SETTINGS_STORAGE_KEY = 'adyanta_settings_store_v1';

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    clientName: 'Executive Engineering Team',
    company: 'Shiv Shakkti Process Equipments Pvt. Ltd.',
    designation: 'Process Equipment & Manufacturing Division',
    review: 'ADYANTA Technologies architected our digital process equipment engineering platform with precision. The calculation modules and catalog workflows operate flawlessly.',
    rating: 5,
    projectSlug: 'shiv-shakkti-process-equipments',
    published: true,
    order: 1,
  },
  {
    id: 'test-2',
    clientName: 'Infrastructure Directorate',
    company: 'Jett4 Infrastructure',
    designation: 'Critical Data Center Infrastructure',
    review: 'The portal delivered by ADYANTA provides verifiable reliability for our data center construction monitoring across mission-critical phases.',
    rating: 5,
    projectSlug: 'jett4-data-center-construction',
    published: true,
    order: 2,
  },
];

export const storageService = {
  // Leads
  getLeads(): LeadItem[] {
    try {
      const data = localStorage.getItem(LEADS_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_LEADS;
  },

  saveLeads(leads: LeadItem[]) {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // fallback
    }
  },

  createLead(newLeadData: Omit<LeadItem, 'id' | 'createdAt' | 'updatedAt'>): LeadItem {
    const leads = this.getLeads();
    // Duplicate check within 24 hours for same email
    const now = new Date();
    const existingIndex = leads.findIndex(
      (l) => l.email.toLowerCase() === newLeadData.email.toLowerCase() &&
        (now.getTime() - new Date(l.createdAt).getTime()) < 24 * 60 * 60 * 1000
    );

    if (existingIndex >= 0) {
      const existing = leads[existingIndex];
      const updated: LeadItem = {
        ...existing,
        requirement: `${existing.requirement}\n\n[Follow-up ${new Date().toLocaleTimeString()}]: ${newLeadData.requirement}`,
        updatedAt: new Date().toISOString(),
      };
      leads[existingIndex] = updated;
      this.saveLeads(leads);
      this.recordEvent('lead_appended');
      return updated;
    }

    const lead: LeadItem = {
      id: `lead-${Date.now().toString().slice(-5)}`,
      ...newLeadData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    leads.unshift(lead);
    this.saveLeads(leads);
    this.recordEvent('lead_created');
    return lead;
  },

  updateLeadStatus(id: string, status: LeadItem['status'], notes?: string): LeadItem | null {
    const leads = this.getLeads();
    const index = leads.findIndex((l) => l.id === id);
    if (index === -1) return null;
    leads[index] = {
      ...leads[index],
      status,
      notes: notes !== undefined ? notes : leads[index].notes,
      updatedAt: new Date().toISOString(),
    };
    this.saveLeads(leads);
    return leads[index];
  },

  // First-party Visitor Analytics
  getAnalytics(): VisitorAnalytics {
    try {
      const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // fallback
    }
    return {
      totalPageviews: 2480,
      totalVisitors: 890,
      totalSessions: 1140,
      leadsGenerated: this.getLeads().length,
      conversionRate: '3.8%',
      pageviewsByPath: {
        '/': 920,
        '/services': 420,
        '/portfolio': 380,
        '/contact': 210,
        '/get-a-quote': 190,
        '/technology': 160,
        '/about': 200,
      },
      pageviews: [
        { path: '/', count: 920 },
        { path: '/services', count: 420 },
        { path: '/portfolio', count: 380 },
        { path: '/contact', count: 210 },
        { path: '/get-a-quote', count: 190 },
        { path: '/technology', count: 160 },
        { path: '/about', count: 200 },
      ],
      referrals: [
        { source: 'Direct / Organic Search', count: 1420 },
        { source: 'LinkedIn Corporate', count: 460 },
        { source: 'WhatsApp Referrals', count: 310 },
        { source: 'Government Procurement Directories', count: 290 },
      ],
      deviceTypes: {
        desktop: 62,
        mobile: 34,
        tablet: 4,
      },
      referrers: {
        'Direct / Organic Search': 1420,
        'LinkedIn Corporate': 460,
        'WhatsApp Referrals': 310,
        'Government Procurement Directories': 290,
      },
      deviceBreakdown: {
        desktop: 62,
        mobile: 34,
        tablet: 4,
      },
      countryBreakdown: {
        India: 1890,
        'United States': 310,
        'United Arab Emirates': 140,
        Singapore: 80,
        Others: 60,
      },
      ctaClicks: {
        'Get a Quote Button': 240,
        'WhatsApp Floating Widget': 320,
        'Call Phone Link': 110,
        'AI Chatbot Open': 430,
        'View Verified Case Study': 280,
      },
    };
  },

  recordPageview(path: string) {
    const analytics = this.getAnalytics();
    analytics.totalPageviews += 1;
    analytics.pageviewsByPath[path] = (analytics.pageviewsByPath[path] || 0) + 1;
    analytics.leadsGenerated = this.getLeads().length;
    analytics.conversionRate = `${((analytics.leadsGenerated / Math.max(1, analytics.totalVisitors)) * 100).toFixed(1)}%`;
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(analytics));
    } catch {
      // fallback
    }
  },

  recordEvent(eventName: string) {
    const analytics = this.getAnalytics();
    analytics.ctaClicks[eventName] = (analytics.ctaClicks[eventName] || 0) + 1;
    analytics.leadsGenerated = this.getLeads().length;
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(analytics));
    } catch {
      // fallback
    }
  },

  // Services
  getServices(): ServiceItem[] {
    try {
      const data = localStorage.getItem(SERVICES_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return CORE_SERVICES;
  },

  saveServices(services: ServiceItem[]) {
    localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
  },

  // Portfolio
  getPortfolio(): PortfolioItem[] {
    try {
      const data = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return VERIFIED_PORTFOLIO;
  },

  savePortfolio(items: PortfolioItem[]) {
    localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(items));
  },

  // Knowledge Base
  getKnowledgeBase(): ChatbotKnowledgeItem[] {
    try {
      const data = localStorage.getItem(KB_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return CHATBOT_KNOWLEDGE_BASE;
  },

  saveKnowledgeBase(items: ChatbotKnowledgeItem[]) {
    localStorage.setItem(KB_STORAGE_KEY, JSON.stringify(items));
  },

  // Articles
  getArticles(): InsightArticle[] {
    try {
      const data = localStorage.getItem(ARTICLES_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INSIGHTS_ARTICLES;
  },

  saveArticles(items: InsightArticle[]) {
    localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(items));
  },

  // Gallery
  getGallery(): GalleryItem[] {
    try {
      const data = localStorage.getItem(GALLERY_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_GALLERY_ITEMS;
  },

  saveGallery(items: GalleryItem[]) {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items));
  },

  // Testimonials / Verified Reviews
  getTestimonials(): TestimonialItem[] {
    try {
      const data = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_TESTIMONIALS;
  },

  saveTestimonials(items: TestimonialItem[]) {
    localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(items));
  },

  // Industries
  getIndustries(): IndustryItem[] {
    try {
      const data = localStorage.getItem(INDUSTRIES_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return CORE_INDUSTRIES;
  },

  saveIndustries(items: IndustryItem[]) {
    localStorage.setItem(INDUSTRIES_STORAGE_KEY, JSON.stringify(items));
  },

  // Solutions
  getSolutions(): SolutionItem[] {
    try {
      const data = localStorage.getItem(SOLUTIONS_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return CORE_SOLUTIONS;
  },

  saveSolutions(items: SolutionItem[]) {
    localStorage.setItem(SOLUTIONS_STORAGE_KEY, JSON.stringify(items));
  },

  // FAQs
  getFaqs() {
    try {
      const data = localStorage.getItem(FAQS_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return FAQ_ITEMS;
  },

  saveFaqs(items: typeof FAQ_ITEMS) {
    localStorage.setItem(FAQS_STORAGE_KEY, JSON.stringify(items));
  },

  // Company Settings
  getCompanySettings() {
    try {
      const data = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return COMPANY_INFO;
  },

  saveCompanySettings(settings: typeof COMPANY_INFO) {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  },

  // Admin Auth Session
  getAdminAuth(): { name: string; role: string; email: string } {
    try {
      const data = localStorage.getItem('adyanta_admin_auth');
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return {
      name: 'Senior Administrator',
      role: 'Super Admin',
      email: 'admin@adyanta.com',
    };
  },

  setAdminAuth(auth: { name: string; role: string; email: string }) {
    localStorage.setItem('adyanta_admin_auth', JSON.stringify(auth));
  },

  clearAdminAuth() {
    localStorage.removeItem('adyanta_admin_auth');
  },

  // Knowledge Base aliases
  getChatbotKnowledge(): ChatbotKnowledgeItem[] {
    return this.getKnowledgeBase();
  },

  addChatbotKnowledgeItem(item: ChatbotKnowledgeItem) {
    const list = this.getKnowledgeBase();
    list.unshift(item);
    this.saveKnowledgeBase(list);
  },

  deleteChatbotKnowledgeItem(id: string) {
    const list = this.getKnowledgeBase().filter((k) => k.id !== id);
    this.saveKnowledgeBase(list);
  },

  saveChatTranscript(messages: any[]) {
    try {
      localStorage.setItem('adyanta_last_chat_transcript', JSON.stringify(messages));
    } catch {
      // fallback
    }
  },

  // Analytics alias
  getVisitorAnalytics(): VisitorAnalytics {
    const raw = this.getAnalytics();
    return {
      ...raw,
      pageviews: Object.entries(raw.pageviewsByPath).map(([path, count]) => ({ path, count })),
      referrals: Object.entries(raw.referrers).map(([source, count]) => ({ source, count })),
      deviceTypes: raw.deviceBreakdown,
    };
  },

  // Add note to lead
  addLeadNote(id: string, note: string) {
    const leads = this.getLeads();
    const lead = leads.find((l) => l.id === id);
    if (lead) {
      if (Array.isArray(lead.notes)) {
        lead.notes.unshift(note);
      } else if (lead.notes) {
        lead.notes = [note, lead.notes];
      } else {
        lead.notes = [note];
      }
      this.saveLeads(leads);
    }
  },
};
