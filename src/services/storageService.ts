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
} from "@/types/adyanta";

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
} from "@/data/mockData";

import { INITIAL_GALLERY_ITEMS } from "@/data/galleryData";

/**
 * ============================================================
 * STORAGE KEYS
 * ============================================================
 */

const LEADS_STORAGE_KEY = "adyanta_leads_store_v1";
const ANALYTICS_STORAGE_KEY = "adyanta_analytics_store_v1";
const SERVICES_STORAGE_KEY = "adyanta_services_store_v1";
const PORTFOLIO_STORAGE_KEY = "adyanta_portfolio_store_v1";
const KB_STORAGE_KEY = "adyanta_kb_store_v1";
const ARTICLES_STORAGE_KEY = "adyanta_articles_store_v1";
const GALLERY_STORAGE_KEY = "adyanta_gallery_store_v1";
const TESTIMONIALS_STORAGE_KEY = "adyanta_testimonials_store_v1";
const INDUSTRIES_STORAGE_KEY = "adyanta_industries_store_v1";
const SOLUTIONS_STORAGE_KEY = "adyanta_solutions_store_v1";
const FAQS_STORAGE_KEY = "adyanta_faqs_store_v1";
const SETTINGS_STORAGE_KEY = "adyanta_settings_store_v1";

const VISITOR_ID_STORAGE_KEY = "adyanta_visitor_id_v1";
const SESSION_ID_STORAGE_KEY = "adyanta_session_id_v1";
const CHAT_TRANSCRIPT_STORAGE_KEY = "adyanta_last_chat_transcript_v1";

/**
 * ============================================================
 * INITIAL VERIFIED TESTIMONIALS
 * ============================================================
 */

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    clientName: "Executive Engineering Team",
    company: "Shiv Shakkti Process Equipments Pvt. Ltd.",
    designation: "Process Equipment & Manufacturing Division",
    review:
      "ADYANTA Technologies architected our digital process equipment engineering platform with precision. The calculation modules and catalog workflows operate flawlessly.",
    rating: 5,
    projectSlug: "shiv-shakkti-process-equipments",
    published: true,
    order: 1,
  },
  {
    id: "test-2",
    clientName: "Infrastructure Directorate",
    company: "Jett4 Infrastructure",
    designation: "Critical Data Center Infrastructure",
    review:
      "The portal delivered by ADYANTA provides verifiable reliability for our data center construction monitoring across mission-critical phases.",
    rating: 5,
    projectSlug: "jett4-data-center-construction",
    published: true,
    order: 2,
  },
];

/**
 * ============================================================
 * STORAGE HELPERS
 * ============================================================
 */

const isBrowser = (): boolean =>
  typeof window !== "undefined" &&
  typeof window.localStorage !== "undefined";

const getLocalStorage = (): Storage | null => {
  if (!isBrowser()) return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const getSessionStorage = (): Storage | null => {
  if (!isBrowser() || typeof window.sessionStorage === "undefined") {
    return null;
  }

  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

const parseJson = <T>(value: string | null): T | null => {
  if (!value) return null;

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

const readStorage = <T>(
  key: string,
  fallback: T,
): T => {
  const storage = getLocalStorage();

  if (!storage) return fallback;

  try {
    const raw = storage.getItem(key);
    const parsed = parseJson<T>(raw);

    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = <T>(
  key: string,
  value: T,
): boolean => {
  const storage = getLocalStorage();

  if (!storage) return false;

  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const removeStorage = (key: string): void => {
  const storage = getLocalStorage();

  if (!storage) return;

  try {
    storage.removeItem(key);
  } catch {
    // ignore storage failures
  }
};

const createId = (prefix: string): string =>
  `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;

const getOrCreateId = (
  key: string,
  useSessionStorage = false,
): string => {
  const storage = useSessionStorage
    ? getSessionStorage()
    : getLocalStorage();

  if (!storage) {
    return createId("runtime");
  }

  try {
    const existing = storage.getItem(key);

    if (existing) {
      return existing;
    }

    const id = createId(
      useSessionStorage ? "session" : "visitor",
    );

    storage.setItem(key, id);

    return id;
  } catch {
    return createId(
      useSessionStorage ? "session" : "visitor",
    );
  }
};

const getTodayDate = (): string =>
  new Date().toISOString().slice(0, 10);

const getLeadConversionRate = (
  leads: number,
  visitors: number,
): string => {
  if (!visitors) return "0.0%";

  return `${(
    (leads / Math.max(1, visitors)) *
    100
  ).toFixed(1)}%`;
};

const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

const normalizeText = (value: string): string =>
  value.trim();

/**
 * ============================================================
 * DEFAULT ANALYTICS
 * ============================================================
 *
 * Defaults intentionally start from zero rather than fabricated
 * production traffic numbers. Real values are written as the
 * website receives pageviews/events.
 * ============================================================
 */

const createDefaultAnalytics = (): VisitorAnalytics => ({
  totalPageviews: 0,
  totalVisitors: 0,
  totalSessions: 0,
  leadsGenerated: 0,
  conversionRate: "0.0%",

  pageviewsByPath: {},

  pageviews: [],

  referrals: [],

  deviceTypes: {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  },

  referrers: {},

  deviceBreakdown: {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  },

  countryBreakdown: {},

  ctaClicks: {},
});

/**
 * ============================================================
 * ANALYTICS NORMALIZATION
 * ============================================================
 */

const normalizeAnalytics = (
  analytics: Partial<VisitorAnalytics>,
): VisitorAnalytics => {
  const defaults = createDefaultAnalytics();

  const pageviewsByPath =
    analytics.pageviewsByPath &&
    typeof analytics.pageviewsByPath === "object"
      ? analytics.pageviewsByPath
      : {};

  const referrers =
    analytics.referrers &&
    typeof analytics.referrers === "object"
      ? analytics.referrers
      : {};

  const ctaClicks =
    analytics.ctaClicks &&
    typeof analytics.ctaClicks === "object"
      ? analytics.ctaClicks
      : {};

  const deviceBreakdown =
    analytics.deviceBreakdown &&
    typeof analytics.deviceBreakdown === "object"
      ? analytics.deviceBreakdown
      : defaults.deviceBreakdown;

  const countryBreakdown =
    analytics.countryBreakdown &&
    typeof analytics.countryBreakdown === "object"
      ? analytics.countryBreakdown
      : {};

  return {
    totalPageviews:
      Number(analytics.totalPageviews) || 0,

    totalVisitors:
      Number(analytics.totalVisitors) || 0,

    totalSessions:
      Number(analytics.totalSessions) || 0,

    leadsGenerated:
      Number(analytics.leadsGenerated) || 0,

    conversionRate:
      analytics.conversionRate || "0.0%",

    pageviewsByPath,

    pageviews: Object.entries(pageviewsByPath).map(
      ([path, count]) => ({
        path,
        count: Number(count) || 0,
      }),
    ),

    referrals: Object.entries(referrers).map(
      ([source, count]) => ({
        source,
        count: Number(count) || 0,
      }),
    ),

    deviceTypes: deviceBreakdown,

    referrers,

    deviceBreakdown,

    countryBreakdown,

    ctaClicks,
  };
};

/**
 * ============================================================
 * STORAGE SERVICE
 * ============================================================
 */

export const storageService = {
  /**
   * ==========================================================
   * LEADS
   * ==========================================================
   */

  getLeads(): LeadItem[] {
    const stored = readStorage<LeadItem[]>(
      LEADS_STORAGE_KEY,
      INITIAL_LEADS,
    );

    return Array.isArray(stored)
      ? stored
      : INITIAL_LEADS;
  },

  saveLeads(leads: LeadItem[]): void {
    writeStorage(LEADS_STORAGE_KEY, leads);
  },

  createLead(
    newLeadData: Omit<
      LeadItem,
      "id" | "createdAt" | "updatedAt"
    >,
  ): LeadItem {
    const leads = this.getLeads();

    const email = normalizeEmail(newLeadData.email);
    const now = new Date();
    const nowTime = now.getTime();

    const existingIndex = leads.findIndex((lead) => {
      const leadTime = new Date(lead.createdAt).getTime();

      return (
        Boolean(email) &&
        normalizeEmail(lead.email) === email &&
        Number.isFinite(leadTime) &&
        nowTime - leadTime <
          24 * 60 * 60 * 1000
      );
    });

    if (existingIndex >= 0) {
      const existing = leads[existingIndex];

      const followUpTime =
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

      const updated: LeadItem = {
        ...existing,
        requirement:
          `${existing.requirement || ""}\n\n` +
          `[Follow-up ${followUpTime}]: ` +
          `${newLeadData.requirement || ""}`.trim(),
        updatedAt: now.toISOString(),
      };

      leads[existingIndex] = updated;

      this.saveLeads(leads);
      this.recordEvent("lead_appended");

      return updated;
    }

    const createdAt = now.toISOString();

    const lead: LeadItem = {
      id: createId("lead"),
      ...newLeadData,
      name: normalizeText(newLeadData.name),
      email,
      mobile: normalizeText(newLeadData.mobile),
      requirement: normalizeText(
        newLeadData.requirement || "",
      ),
      createdAt,
      updatedAt: createdAt,
    };

    leads.unshift(lead);

    this.saveLeads(leads);
    this.recordEvent("lead_created");

    return lead;
  },

  updateLeadStatus(
    id: string,
    status: LeadItem["status"],
    notes?: string,
  ): LeadItem | null {
    const leads = this.getLeads();

    const index = leads.findIndex(
      (lead) => lead.id === id,
    );

    if (index === -1) return null;

    leads[index] = {
      ...leads[index],
      status,
      notes:
        notes !== undefined
          ? notes
          : leads[index].notes,
      updatedAt: new Date().toISOString(),
    };

    this.saveLeads(leads);

    this.recordEvent("lead_status_updated");

    return leads[index];
  },

  addLeadNote(
    id: string,
    note: string,
  ): LeadItem | null {
    const leads = this.getLeads();

    const index = leads.findIndex(
      (lead) => lead.id === id,
    );

    if (index === -1) return null;

    const lead = leads[index];

    const cleanNote = note.trim();

    if (!cleanNote) return lead;

    /**
     * Support both legacy string notes and newer array notes
     * without changing the public LeadItem API.
     */
    const leadWithFlexibleNotes = lead as LeadItem & {
      notes?: string | string[];
    };

    if (Array.isArray(leadWithFlexibleNotes.notes)) {
      leadWithFlexibleNotes.notes = [
        cleanNote,
        ...leadWithFlexibleNotes.notes,
      ];
    } else if (leadWithFlexibleNotes.notes) {
      leadWithFlexibleNotes.notes = [
        cleanNote,
        leadWithFlexibleNotes.notes,
      ];
    } else {
      leadWithFlexibleNotes.notes = [cleanNote];
    }

    lead.updatedAt = new Date().toISOString();

    leads[index] = lead;

    this.saveLeads(leads);
    this.recordEvent("lead_note_added");

    return lead;
  },

  /**
   * ==========================================================
   * FIRST-PARTY VISITOR ANALYTICS
   * ==========================================================
   */

  getAnalytics(): VisitorAnalytics {
    const stored = readStorage<
      Partial<VisitorAnalytics>
    >(
      ANALYTICS_STORAGE_KEY,
      createDefaultAnalytics(),
    );

    const analytics = normalizeAnalytics(stored);

    const leadsGenerated = this.getLeads().length;

    analytics.leadsGenerated = leadsGenerated;

    analytics.conversionRate =
      getLeadConversionRate(
        leadsGenerated,
        analytics.totalVisitors,
      );

    return analytics;
  },

  saveAnalytics(
    analytics: VisitorAnalytics,
  ): void {
    writeStorage(
      ANALYTICS_STORAGE_KEY,
      analytics,
    );
  },

  recordPageview(path: string): void {
    const analytics = this.getAnalytics();

    const normalizedPath =
      typeof path === "string" && path.trim()
        ? path.split("?")[0].split("#")[0] || "/"
        : "/";

    const visitorStorage = getLocalStorage();
    const sessionStorage = getSessionStorage();

    let isNewVisitor = false;
    let isNewSession = false;

    if (visitorStorage) {
      try {
        if (
          !visitorStorage.getItem(
            VISITOR_ID_STORAGE_KEY,
          )
        ) {
          visitorStorage.setItem(
            VISITOR_ID_STORAGE_KEY,
            createId("visitor"),
          );

          isNewVisitor = true;
        }
      } catch {
        // ignore
      }
    } else {
      isNewVisitor = true;
    }

    if (sessionStorage) {
      try {
        if (
          !sessionStorage.getItem(
            SESSION_ID_STORAGE_KEY,
          )
        ) {
          sessionStorage.setItem(
            SESSION_ID_STORAGE_KEY,
            createId("session"),
          );

          isNewSession = true;
        }
      } catch {
        // ignore
      }
    } else {
      isNewSession = true;
    }

    analytics.totalPageviews += 1;

    if (isNewVisitor) {
      analytics.totalVisitors += 1;
    }

    if (isNewSession) {
      analytics.totalSessions += 1;
    }

    analytics.pageviewsByPath[
      normalizedPath
    ] =
      (analytics.pageviewsByPath[
        normalizedPath
      ] || 0) + 1;

    analytics.pageviews = Object.entries(
      analytics.pageviewsByPath,
    ).map(([pagePath, count]) => ({
      path: pagePath,
      count,
    }));

    analytics.leadsGenerated =
      this.getLeads().length;

    analytics.conversionRate =
      getLeadConversionRate(
        analytics.leadsGenerated,
        analytics.totalVisitors,
      );

    this.saveAnalytics(analytics);
  },

  recordEvent(eventName: string): void {
    const cleanEventName = eventName.trim();

    if (!cleanEventName) return;

    const analytics = this.getAnalytics();

    analytics.ctaClicks[cleanEventName] =
      (analytics.ctaClicks[cleanEventName] || 0) + 1;

    analytics.leadsGenerated =
      this.getLeads().length;

    analytics.conversionRate =
      getLeadConversionRate(
        analytics.leadsGenerated,
        analytics.totalVisitors,
      );

    this.saveAnalytics(analytics);
  },

  resetAnalytics(): void {
    writeStorage(
      ANALYTICS_STORAGE_KEY,
      createDefaultAnalytics(),
    );

    removeStorage(VISITOR_ID_STORAGE_KEY);

    const sessionStorage = getSessionStorage();

    if (sessionStorage) {
      try {
        sessionStorage.removeItem(
          SESSION_ID_STORAGE_KEY,
        );
      } catch {
        // ignore
      }
    }
  },

  /**
   * ==========================================================
   * SERVICES
   * ==========================================================
   */

  getServices(): ServiceItem[] {
    const stored = readStorage<ServiceItem[]>(
      SERVICES_STORAGE_KEY,
      CORE_SERVICES,
    );

    return Array.isArray(stored)
      ? stored
      : CORE_SERVICES;
  },

  saveServices(
    services: ServiceItem[],
  ): void {
    writeStorage(
      SERVICES_STORAGE_KEY,
      services,
    );
  },

  /**
   * ==========================================================
   * PORTFOLIO
   * ==========================================================
   */

  getPortfolio(): PortfolioItem[] {
    const stored = readStorage<PortfolioItem[]>(
      PORTFOLIO_STORAGE_KEY,
      VERIFIED_PORTFOLIO,
    );

    return Array.isArray(stored)
      ? stored
      : VERIFIED_PORTFOLIO;
  },

  savePortfolio(
    items: PortfolioItem[],
  ): void {
    writeStorage(
      PORTFOLIO_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * KNOWLEDGE BASE
   * ==========================================================
   */

  getKnowledgeBase(): ChatbotKnowledgeItem[] {
    const stored =
      readStorage<ChatbotKnowledgeItem[]>(
        KB_STORAGE_KEY,
        CHATBOT_KNOWLEDGE_BASE,
      );

    return Array.isArray(stored)
      ? stored
      : CHATBOT_KNOWLEDGE_BASE;
  },

  saveKnowledgeBase(
    items: ChatbotKnowledgeItem[],
  ): void {
    writeStorage(
      KB_STORAGE_KEY,
      items,
    );
  },

  addChatbotKnowledgeItem(
    item: ChatbotKnowledgeItem,
  ): void {
    const list = this.getKnowledgeBase();

    list.unshift(item);

    this.saveKnowledgeBase(list);
  },

  deleteChatbotKnowledgeItem(
    id: string,
  ): void {
    const list = this.getKnowledgeBase().filter(
      (item) => item.id !== id,
    );

    this.saveKnowledgeBase(list);
  },

  getChatbotKnowledge(): ChatbotKnowledgeItem[] {
    return this.getKnowledgeBase();
  },

  /**
   * ==========================================================
   * CHAT TRANSCRIPT
   * ==========================================================
   */

  saveChatTranscript(
    messages: unknown[],
  ): void {
    writeStorage(
      CHAT_TRANSCRIPT_STORAGE_KEY,
      messages,
    );
  },

  getChatTranscript<T = unknown[]>():
    T {
    return readStorage<T>(
      CHAT_TRANSCRIPT_STORAGE_KEY,
      [] as T,
    );
  },

  clearChatTranscript(): void {
    removeStorage(
      CHAT_TRANSCRIPT_STORAGE_KEY,
    );
  },

  /**
   * ==========================================================
   * ARTICLES
   * ==========================================================
   */

  getArticles(): InsightArticle[] {
    const stored = readStorage<InsightArticle[]>(
      ARTICLES_STORAGE_KEY,
      INSIGHTS_ARTICLES,
    );

    return Array.isArray(stored)
      ? stored
      : INSIGHTS_ARTICLES;
  },

  saveArticles(
    items: InsightArticle[],
  ): void {
    writeStorage(
      ARTICLES_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * GALLERY
   * ==========================================================
   */

  getGallery(): GalleryItem[] {
    const stored = readStorage<GalleryItem[]>(
      GALLERY_STORAGE_KEY,
      INITIAL_GALLERY_ITEMS,
    );

    return Array.isArray(stored)
      ? stored
      : INITIAL_GALLERY_ITEMS;
  },

  saveGallery(
    items: GalleryItem[],
  ): void {
    writeStorage(
      GALLERY_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * TESTIMONIALS / VERIFIED REVIEWS
   * ==========================================================
   */

  getTestimonials(): TestimonialItem[] {
    const stored =
      readStorage<TestimonialItem[]>(
        TESTIMONIALS_STORAGE_KEY,
        INITIAL_TESTIMONIALS,
      );

    return Array.isArray(stored)
      ? stored
      : INITIAL_TESTIMONIALS;
  },

  saveTestimonials(
    items: TestimonialItem[],
  ): void {
    writeStorage(
      TESTIMONIALS_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * INDUSTRIES
   * ==========================================================
   */

  getIndustries(): IndustryItem[] {
    const stored = readStorage<IndustryItem[]>(
      INDUSTRIES_STORAGE_KEY,
      CORE_INDUSTRIES,
    );

    return Array.isArray(stored)
      ? stored
      : CORE_INDUSTRIES;
  },

  saveIndustries(
    items: IndustryItem[],
  ): void {
    writeStorage(
      INDUSTRIES_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * SOLUTIONS
   * ==========================================================
   */

  getSolutions(): SolutionItem[] {
    const stored = readStorage<SolutionItem[]>(
      SOLUTIONS_STORAGE_KEY,
      CORE_SOLUTIONS,
    );

    return Array.isArray(stored)
      ? stored
      : CORE_SOLUTIONS;
  },

  saveSolutions(
    items: SolutionItem[],
  ): void {
    writeStorage(
      SOLUTIONS_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * FAQS
   * ==========================================================
   */

  getFaqs(): typeof FAQ_ITEMS {
    const stored = readStorage<
      typeof FAQ_ITEMS
    >(
      FAQS_STORAGE_KEY,
      FAQ_ITEMS,
    );

    return Array.isArray(stored)
      ? stored
      : FAQ_ITEMS;
  },

  saveFaqs(
    items: typeof FAQ_ITEMS,
  ): void {
    writeStorage(
      FAQS_STORAGE_KEY,
      items,
    );
  },

  /**
   * ==========================================================
   * COMPANY SETTINGS
   * ==========================================================
   */

  getCompanySettings():
    typeof COMPANY_INFO {
    return readStorage<typeof COMPANY_INFO>(
      SETTINGS_STORAGE_KEY,
      COMPANY_INFO,
    );
  },

  saveCompanySettings(
    settings: typeof COMPANY_INFO,
  ): void {
    writeStorage(
      SETTINGS_STORAGE_KEY,
      settings,
    );
  },

  /**
   * ==========================================================
   * ADMIN AUTH SESSION
   * ==========================================================
   *
   * This remains compatible with the existing UI.
   * Client-side localStorage auth must not be treated as a
   * security boundary; real authorization should be enforced
   * server-side when the backend is connected.
   * ==========================================================
   */

  getAdminAuth(): {
    name: string;
    role: string;
    email: string;
  } {
    const fallback = {
      name: "Senior Administrator",
      role: "Super Admin",
      email: "admin@adyanta.com",
    };

    return readStorage(
      "adyanta_admin_auth",
      fallback,
    );
  },

  setAdminAuth(auth: {
    name: string;
    role: string;
    email: string;
  }): void {
    writeStorage(
      "adyanta_admin_auth",
      auth,
    );
  },

  clearAdminAuth(): void {
    removeStorage(
      "adyanta_admin_auth",
    );
  },

  /**
   * ==========================================================
   * VISITOR ANALYTICS ALIAS
   * ==========================================================
   */

  getVisitorAnalytics(): VisitorAnalytics {
    const raw = this.getAnalytics();

    return {
      ...raw,

      pageviews: Object.entries(
        raw.pageviewsByPath,
      ).map(([path, count]) => ({
        path,
        count,
      })),

      referrals: Object.entries(
        raw.referrers,
      ).map(([source, count]) => ({
        source,
        count,
      })),

      deviceTypes: raw.deviceBreakdown,
    };
  },
};