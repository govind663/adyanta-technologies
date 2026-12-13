import type {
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

// ============================================================
// ADYANTA TECHNOLOGIES — STORAGE SERVICE
// ============================================================

const STORAGE_KEYS = {
  leads: "adyanta_leads_store_v1",
  analytics: "adyanta_analytics_store_v1",
  services: "adyanta_services_store_v1",
  portfolio: "adyanta_portfolio_store_v1",
  knowledgeBase: "adyanta_kb_store_v1",
  articles: "adyanta_articles_store_v1",
  gallery: "adyanta_gallery_store_v1",
  testimonials: "adyanta_testimonials_store_v1",
  industries: "adyanta_industries_store_v1",
  solutions: "adyanta_solutions_store_v1",
  faqs: "adyanta_faqs_store_v1",
  settings: "adyanta_settings_store_v1",
  adminAuth: "adyanta_admin_auth",
  visitorId: "adyanta_visitor_id_v1",
  sessionId: "adyanta_session_id_v1",
  chatTranscript: "adyanta_last_chat_transcript_v1",
} as const;

type AdminAuth = {
  name: string;
  role: string;
  email: string;
};

type UnknownRecord = Record<string, unknown>;

type FlexibleLeadNotes = Omit<LeadItem, "notes"> & {
  notes?: string | string[];
};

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

// ============================================================
// RUNTIME FALLBACKS
// ============================================================

let runtimeVisitorId: string | null = null;
let runtimeSessionId: string | null = null;

let runtimeVisitorCounted = false;
let runtimeSessionCounted = false;

// ============================================================
// ENVIRONMENT HELPERS
// ============================================================

const isBrowser = (): boolean =>
  typeof window !== "undefined";

const getLocalStorage = (): Storage | null => {
  if (!isBrowser()) return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const getSessionStorage = (): Storage | null => {
  if (!isBrowser()) return null;

  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

const isRecord = (
  value: unknown,
): value is UnknownRecord =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value);

const isNonEmptyString = (
  value: unknown,
): value is string =>
  typeof value === "string" &&
  value.trim().length > 0;

const normalizeText = (value: string): string =>
  value.trim();

export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

export const getTodayDate = (): string =>
  new Date().toISOString().slice(0, 10);

export const normalizePath = (path: string): string => {
  if (!isNonEmptyString(path)) return "/";

  const cleaned = path.trim();
  const pathname = cleaned.split("?")[0].split("#")[0];

  return pathname || "/";
};

const createId = (prefix: string): string => {
  let randomPart: string;

  try {
    randomPart =
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 11)}`;
  } catch {
    randomPart = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 11)}`;
  }

  return `${prefix}-${randomPart}`;
};

// ============================================================
// JSON AND STORAGE HELPERS
// ============================================================

const parseJson = <T,>(
  value: string | null,
): T | null => {
  if (value === null) return null;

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

    if (raw === null) return fallback;

    const parsed = parseJson<T>(raw);

    return parsed === null ? fallback : parsed;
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
    // Storage may be blocked or full.
    return false;
  }
};

const removeStorage = (key: string): void => {
  const storage = getLocalStorage();

  if (!storage) return;

  try {
    storage.removeItem(key);
  } catch {
    // Ignore unavailable storage.
  }
};

const readArray = <T>(
  key: string,
  fallback: T[],
): T[] => {
  const stored = readStorage<unknown>(key, fallback);

  return Array.isArray(stored)
    ? (stored as T[])
    : fallback;
};

const toNonNegativeNumber = (
  value: unknown,
): number => {
  const parsed =
    typeof value === "number" || typeof value === "string"
      ? Number(value)
      : 0;

  if (!Number.isFinite(parsed)) return 0;

  return Math.max(0, parsed);
};

const normalizeNumberMap = (
  value: unknown,
): Record<string, number> => {
  if (!isRecord(value)) return {};

  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => key.trim().length > 0)
      .map(([key, count]) => [
        key,
        toNonNegativeNumber(count),
      ]),
  );
};

// ============================================================
// ANALYTICS
// ============================================================

const getLeadConversionRate = (
  leads: number,
  visitors: number,
): string => {
  if (visitors <= 0) return "0.0%";

  const rate =
    (Math.max(0, leads) / visitors) * 100;

  return `${rate.toFixed(1)}%`;
};

const createDefaultAnalytics =
  (): VisitorAnalytics => ({
    totalPageviews: 0,
    totalVisitors: 0,
    totalSessions: 0,
    leadsGenerated: 0,
    conversionRate: "0.0%",
    pageviewsByPath: {},
    pageviews: [],
    referrals: [],
    referrers: {},
    deviceTypes: {
      desktop: 0,
      mobile: 0,
      tablet: 0,
    },
    deviceBreakdown: {
      desktop: 0,
      mobile: 0,
      tablet: 0,
    },
    countryBreakdown: {},
    ctaClicks: {},
  });

const normalizeAnalytics = (
  input: unknown,
): VisitorAnalytics => {
  const analytics: UnknownRecord =
    isRecord(input) ? input : {};

  const pageviewsByPath = normalizeNumberMap(
    analytics["pageviewsByPath"],
  );

  const referrers = normalizeNumberMap(
    analytics["referrers"],
  );

  const ctaClicks = normalizeNumberMap(
    analytics["ctaClicks"],
  );

  const countryBreakdown = normalizeNumberMap(
    analytics["countryBreakdown"],
  );

  // FIX: explicitly type the record to prevent {} property errors.
  const rawDeviceBreakdown: UnknownRecord =
    isRecord(analytics["deviceBreakdown"])
      ? analytics["deviceBreakdown"]
      : isRecord(analytics["deviceTypes"])
        ? analytics["deviceTypes"]
        : {};

  const deviceBreakdown = {
    desktop: toNonNegativeNumber(
      rawDeviceBreakdown["desktop"],
    ),
    mobile: toNonNegativeNumber(
      rawDeviceBreakdown["mobile"],
    ),
    tablet: toNonNegativeNumber(
      rawDeviceBreakdown["tablet"],
    ),
  };

  const pageviews = Object.entries(
    pageviewsByPath,
  ).map(([path, count]) => ({
    path,
    count,
  }));

  const referrals = Object.entries(referrers).map(
    ([source, count]) => ({
      source,
      count,
    }),
  );

  const conversionRate = isNonEmptyString(
    analytics["conversionRate"],
  )
    ? analytics["conversionRate"]
    : "0.0%";

  return {
    totalPageviews: toNonNegativeNumber(
      analytics["totalPageviews"],
    ),
    totalVisitors: toNonNegativeNumber(
      analytics["totalVisitors"],
    ),
    totalSessions: toNonNegativeNumber(
      analytics["totalSessions"],
    ),
    leadsGenerated: toNonNegativeNumber(
      analytics["leadsGenerated"],
    ),
    conversionRate,
    pageviewsByPath,
    pageviews,
    referrals,
    referrers,
    deviceTypes: deviceBreakdown,
    deviceBreakdown,
    countryBreakdown,
    ctaClicks,
  };
};

// ============================================================
// LEAD HELPERS
// ============================================================

const isValidLead = (
  value: unknown,
): value is LeadItem => {
  if (!isRecord(value)) return false;

  return (
    isNonEmptyString(value["id"]) &&
    isNonEmptyString(value["name"]) &&
    isNonEmptyString(value["email"]) &&
    isNonEmptyString(value["createdAt"])
  );
};

const normalizeLead = (
  lead: LeadItem,
): LeadItem => ({
  ...lead,
  id: normalizeText(lead.id),
  name: normalizeText(lead.name),
  email: normalizeEmail(lead.email),
  mobile: normalizeText(lead.mobile || ""),
  requirement: normalizeText(
    lead.requirement || "",
  ),
});

// ============================================================
// STORAGE SERVICE
// ============================================================

export const storageService = {
  // ----------------------------------------------------------
  // LEADS
  // ----------------------------------------------------------

  getLeads(): LeadItem[] {
    return readArray<LeadItem>(
      STORAGE_KEYS.leads,
      INITIAL_LEADS,
    )
      .filter(isValidLead)
      .map(normalizeLead);
  },

  saveLeads(leads: LeadItem[]): void {
    if (!Array.isArray(leads)) return;

    writeStorage(
      STORAGE_KEYS.leads,
      leads.filter(isValidLead).map(normalizeLead),
    );
  },

  createLead(
    newLeadData: Omit<
      LeadItem,
      "id" | "createdAt" | "updatedAt"
    >,
  ): LeadItem {
    const name = normalizeText(newLeadData.name || "");
    const email = normalizeEmail(newLeadData.email || "");

    if (!name) {
      throw new Error("Lead name is required.");
    }

    if (!email) {
      throw new Error("Lead email is required.");
    }

    const timestamp = new Date().toISOString();

    const lead: LeadItem = {
      ...newLeadData,
      id: createId("lead"),
      name,
      email,
      mobile: normalizeText(newLeadData.mobile || ""),
      requirement: normalizeText(
        newLeadData.requirement || "",
      ),
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    // Preserve separate submissions; do not merge by email.
    const leads = this.getLeads();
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
    if (!isNonEmptyString(id)) return null;

    const leads = this.getLeads();
    const index = leads.findIndex(
      (lead) => lead.id === id,
    );

    if (index === -1) return null;

    const updated: LeadItem = {
      ...leads[index],
      status,
      ...(notes !== undefined ? { notes } : {}),
      updatedAt: new Date().toISOString(),
    };

    leads[index] = updated;
    this.saveLeads(leads);
    this.recordEvent("lead_status_updated");

    return updated;
  },

  addLeadNote(
    id: string,
    note: string,
  ): LeadItem | null {
    if (!isNonEmptyString(id)) return null;

    const cleanNote = normalizeText(note);

    if (!cleanNote) return null;

    const leads = this.getLeads();
    const index = leads.findIndex(
      (lead) => lead.id === id,
    );

    if (index === -1) return null;

    const lead = leads[index] as FlexibleLeadNotes;
    const previousNotes = lead.notes;

    if (Array.isArray(previousNotes)) {
      lead.notes = [cleanNote, ...previousNotes];
    } else if (isNonEmptyString(previousNotes)) {
      lead.notes = [cleanNote, previousNotes];
    } else {
      lead.notes = [cleanNote];
    }

    lead.updatedAt = new Date().toISOString();
    leads[index] = lead;

    this.saveLeads(leads);
    this.recordEvent("lead_note_added");

    return lead;
  },

  // ----------------------------------------------------------
  // VISITOR ANALYTICS
  // ----------------------------------------------------------

  getAnalytics(): VisitorAnalytics {
    const stored = readStorage<unknown>(
      STORAGE_KEYS.analytics,
      createDefaultAnalytics(),
    );

    const analytics = normalizeAnalytics(stored);

    analytics.leadsGenerated = this.getLeads().length;
    analytics.conversionRate = getLeadConversionRate(
      analytics.leadsGenerated,
      analytics.totalVisitors,
    );

    return analytics;
  },

  saveAnalytics(analytics: VisitorAnalytics): void {
    if (!isRecord(analytics)) return;

    writeStorage(
      STORAGE_KEYS.analytics,
      normalizeAnalytics(analytics),
    );
  },

  recordPageview(path: string): void {
    const analytics = this.getAnalytics();
    const normalizedPath = normalizePath(path);

    const localStorage = getLocalStorage();
    const sessionStorage = getSessionStorage();

    let isNewVisitor = false;
    let isNewSession = false;

    if (localStorage) {
      try {
        let visitorId = localStorage.getItem(
          STORAGE_KEYS.visitorId,
        );

        if (!visitorId) {
          visitorId = createId("visitor");
          localStorage.setItem(
            STORAGE_KEYS.visitorId,
            visitorId,
          );
          isNewVisitor = true;
        }

        runtimeVisitorId = visitorId;
      } catch {
        runtimeVisitorId ??= createId("visitor");

        if (!runtimeVisitorCounted) {
          isNewVisitor = true;
        }
      }
    } else {
      runtimeVisitorId ??= createId("visitor");

      if (!runtimeVisitorCounted) {
        isNewVisitor = true;
      }
    }

    if (sessionStorage) {
      try {
        let sessionId = sessionStorage.getItem(
          STORAGE_KEYS.sessionId,
        );

        if (!sessionId) {
          sessionId = createId("session");
          sessionStorage.setItem(
            STORAGE_KEYS.sessionId,
            sessionId,
          );
          isNewSession = true;
        }

        runtimeSessionId = sessionId;
      } catch {
        runtimeSessionId ??= createId("session");

        if (!runtimeSessionCounted) {
          isNewSession = true;
        }
      }
    } else {
      runtimeSessionId ??= createId("session");

      if (!runtimeSessionCounted) {
        isNewSession = true;
      }
    }

    if (isNewVisitor) {
      analytics.totalVisitors += 1;
    }

    if (isNewSession) {
      analytics.totalSessions += 1;
    }

    runtimeVisitorCounted = true;
    runtimeSessionCounted = true;

    analytics.totalPageviews += 1;

    analytics.pageviewsByPath[normalizedPath] =
      (analytics.pageviewsByPath[normalizedPath] || 0) + 1;

    analytics.pageviews = Object.entries(
      analytics.pageviewsByPath,
    ).map(([pagePath, count]) => ({
      path: pagePath,
      count,
    }));

    analytics.leadsGenerated = this.getLeads().length;
    analytics.conversionRate = getLeadConversionRate(
      analytics.leadsGenerated,
      analytics.totalVisitors,
    );

    this.saveAnalytics(analytics);
  },

  recordEvent(eventName: string): void {
    const cleanEventName = normalizeText(eventName);

    if (!cleanEventName) return;

    const analytics = this.getAnalytics();

    analytics.ctaClicks[cleanEventName] =
      (analytics.ctaClicks[cleanEventName] || 0) + 1;

    analytics.leadsGenerated = this.getLeads().length;
    analytics.conversionRate = getLeadConversionRate(
      analytics.leadsGenerated,
      analytics.totalVisitors,
    );

    this.saveAnalytics(analytics);
  },

  resetAnalytics(): void {
    this.saveAnalytics(createDefaultAnalytics());

    removeStorage(STORAGE_KEYS.visitorId);

    const sessionStorage = getSessionStorage();

    if (sessionStorage) {
      try {
        sessionStorage.removeItem(STORAGE_KEYS.sessionId);
      } catch {
        // Ignore unavailable storage.
      }
    }

    runtimeVisitorId = null;
    runtimeSessionId = null;
    runtimeVisitorCounted = false;
    runtimeSessionCounted = false;
  },

  getVisitorAnalytics(): VisitorAnalytics {
    const analytics = this.getAnalytics();

    return {
      ...analytics,
      pageviews: Object.entries(
        analytics.pageviewsByPath,
      ).map(([path, count]) => ({
        path,
        count,
      })),
      referrals: Object.entries(
        analytics.referrers,
      ).map(([source, count]) => ({
        source,
        count,
      })),
      deviceTypes: analytics.deviceBreakdown,
    };
  },

  // ----------------------------------------------------------
  // SERVICES
  // ----------------------------------------------------------

  getServices(): ServiceItem[] {
    return readArray<ServiceItem>(
      STORAGE_KEYS.services,
      CORE_SERVICES,
    );
  },

  saveServices(services: ServiceItem[]): void {
    if (!Array.isArray(services)) return;

    writeStorage(STORAGE_KEYS.services, services);
  },

  // ----------------------------------------------------------
  // PORTFOLIO
  // ----------------------------------------------------------

  getPortfolio(): PortfolioItem[] {
    return readArray<PortfolioItem>(
      STORAGE_KEYS.portfolio,
      VERIFIED_PORTFOLIO,
    );
  },

  savePortfolio(items: PortfolioItem[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.portfolio, items);
  },

  // ----------------------------------------------------------
  // CHATBOT KNOWLEDGE BASE
  // ----------------------------------------------------------

  getKnowledgeBase(): ChatbotKnowledgeItem[] {
    return readArray<ChatbotKnowledgeItem>(
      STORAGE_KEYS.knowledgeBase,
      CHATBOT_KNOWLEDGE_BASE,
    );
  },

  getChatbotKnowledge(): ChatbotKnowledgeItem[] {
    return this.getKnowledgeBase();
  },

  saveKnowledgeBase(
    items: ChatbotKnowledgeItem[],
  ): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.knowledgeBase, items);
  },

  addChatbotKnowledgeItem(
    item: ChatbotKnowledgeItem,
  ): void {
    if (!isRecord(item) || !isNonEmptyString(item.id)) {
      return;
    }

    const items = this.getKnowledgeBase();
    const index = items.findIndex(
      (existing) => existing.id === item.id,
    );

    if (index >= 0) {
      items[index] = item;
    } else {
      items.unshift(item);
    }

    this.saveKnowledgeBase(items);
  },

  deleteChatbotKnowledgeItem(id: string): void {
    if (!isNonEmptyString(id)) return;

    this.saveKnowledgeBase(
      this.getKnowledgeBase().filter(
        (item) => item.id !== id,
      ),
    );
  },

  // ----------------------------------------------------------
  // CHAT TRANSCRIPT
  // ----------------------------------------------------------

  saveChatTranscript(messages: unknown[]): void {
    if (!Array.isArray(messages)) return;

    writeStorage(
      STORAGE_KEYS.chatTranscript,
      messages,
    );
  },

  getChatTranscript<T = unknown[]>(): T {
    const stored = readStorage<unknown>(
      STORAGE_KEYS.chatTranscript,
      [],
    );

    return (
      Array.isArray(stored) ? stored : []
    ) as T;
  },

  clearChatTranscript(): void {
    removeStorage(STORAGE_KEYS.chatTranscript);
  },

  // ----------------------------------------------------------
  // ARTICLES / INSIGHTS
  // ----------------------------------------------------------

  getArticles(): InsightArticle[] {
    return readArray<InsightArticle>(
      STORAGE_KEYS.articles,
      INSIGHTS_ARTICLES,
    );
  },

  saveArticles(items: InsightArticle[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.articles, items);
  },

  // ----------------------------------------------------------
  // GALLERY
  // ----------------------------------------------------------

  getGallery(): GalleryItem[] {
    return readArray<GalleryItem>(
      STORAGE_KEYS.gallery,
      INITIAL_GALLERY_ITEMS,
    );
  },

  saveGallery(items: GalleryItem[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.gallery, items);
  },

  // ----------------------------------------------------------
  // TESTIMONIALS
  // ----------------------------------------------------------

  getTestimonials(): TestimonialItem[] {
    return readArray<TestimonialItem>(
      STORAGE_KEYS.testimonials,
      INITIAL_TESTIMONIALS,
    );
  },

  saveTestimonials(items: TestimonialItem[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.testimonials, items);
  },

  // ----------------------------------------------------------
  // INDUSTRIES
  // ----------------------------------------------------------

  getIndustries(): IndustryItem[] {
    return readArray<IndustryItem>(
      STORAGE_KEYS.industries,
      CORE_INDUSTRIES,
    );
  },

  saveIndustries(items: IndustryItem[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.industries, items);
  },

  // ----------------------------------------------------------
  // SOLUTIONS
  // ----------------------------------------------------------

  getSolutions(): SolutionItem[] {
    return readArray<SolutionItem>(
      STORAGE_KEYS.solutions,
      CORE_SOLUTIONS,
    );
  },

  saveSolutions(items: SolutionItem[]): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.solutions, items);
  },

  // ----------------------------------------------------------
  // FAQS
  // ----------------------------------------------------------

  getFaqs(): typeof FAQ_ITEMS {
    const stored = readStorage<unknown>(
      STORAGE_KEYS.faqs,
      FAQ_ITEMS,
    );

    return Array.isArray(stored)
      ? (stored as typeof FAQ_ITEMS)
      : FAQ_ITEMS;
  },

  saveFaqs(items: typeof FAQ_ITEMS): void {
    if (!Array.isArray(items)) return;

    writeStorage(STORAGE_KEYS.faqs, items);
  },

  // ----------------------------------------------------------
  // COMPANY SETTINGS
  // ----------------------------------------------------------

  getCompanySettings(): typeof COMPANY_INFO {
    const stored = readStorage<unknown>(
      STORAGE_KEYS.settings,
      COMPANY_INFO,
    );

    return isRecord(stored)
      ? (stored as typeof COMPANY_INFO)
      : COMPANY_INFO;
  },

  saveCompanySettings(
    settings: typeof COMPANY_INFO,
  ): void {
    if (!isRecord(settings)) return;

    writeStorage(STORAGE_KEYS.settings, settings);
  },

  // Compatibility alias used by existing admin pages.
  setCompanySettings(
    settings: typeof COMPANY_INFO,
  ): void {
    this.saveCompanySettings(settings);
  },

  // ----------------------------------------------------------
  // ADMIN AUTH COMPATIBILITY
  // ----------------------------------------------------------
  // Laravel AuthContext is the source of truth for authentication.
  // This section stores only non-sensitive profile information.
  // Never use localStorage profile data to authorize admin access.
  // ----------------------------------------------------------

  getAdminAuth(): AdminAuth {
    const fallback: AdminAuth = {
      name: "Administrator",
      role: "Guest",
      email: "",
    };

    const stored = readStorage<unknown>(
      STORAGE_KEYS.adminAuth,
      fallback,
    );

    if (!isRecord(stored)) return fallback;

    return {
      name: isNonEmptyString(stored["name"])
        ? normalizeText(stored["name"])
        : fallback.name,
      role: isNonEmptyString(stored["role"])
        ? normalizeText(stored["role"])
        : fallback.role,
      email: isNonEmptyString(stored["email"])
        ? normalizeEmail(stored["email"])
        : fallback.email,
    };
  },

  setAdminAuth(auth: AdminAuth): void {
    if (!isRecord(auth)) return;

    if (
      !isNonEmptyString(auth.name) ||
      !isNonEmptyString(auth.role) ||
      !isNonEmptyString(auth.email)
    ) {
      return;
    }

    writeStorage(STORAGE_KEYS.adminAuth, {
      name: normalizeText(auth.name),
      role: normalizeText(auth.role),
      email: normalizeEmail(auth.email),
    });
  },

  clearAdminAuth(): void {
    removeStorage(STORAGE_KEYS.adminAuth);
  },
};