// ============================================================
// ADYANTA Technologies — Global Application Types
// ============================================================

// ============================================================
// Common
// ============================================================

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ChatMessage {
  sender: "user" | "assistant";
  text: string;
  time: string;
}

// ============================================================
// Services
// ============================================================

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  overview: string;
  businessProblems: string[];
  solution: string;
  features: string[];
  benefits: string[];
  technologies: string[];
  process: ProcessStep[];
  useCases: string[];
  deliverables: string[];
  faqs: FaqItem[];
  relatedServices: string[];
  relatedIndustries: string[];
}

// ============================================================
// Solutions
// ============================================================

export interface SolutionItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  overview: string;
  businessImpact: string[];
  architecture: string;
  modules: string[];
  deploymentModels: string[];
  securityStandards: string[];
  targetAudience: string;
  faqs: FaqItem[];
}

// ============================================================
// Industries
// ============================================================

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  overview: string;
  challenges: string[];
  opportunities: string[];
  relevantServices: string[];
  relevantSolutions: string[];
  workflowExample: string;
  technologyOptions: string[];
  securityConsiderations: string[];
  verifiedCaseStudies: string[];
  faqs: FaqItem[];
}

// ============================================================
// Portfolio
// ============================================================

export type PortfolioCategory =
  | "Government & Municipal"
  | "Industrial & Engineering"
  | "Real Estate & Infrastructure"
  | "Corporate";

export interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  client: string;
  industry: string;
  projectType: string;
  category: PortfolioCategory;
  technologies: string[];
  shortSummary: string;
  businessProblem: string;
  projectObjective: string;
  solutionDelivered: string;
  modules: string[];
  workflow: string;
  integrations: string[];
  liveUrl?: string;
  verified: boolean;
  featured: boolean;
}

// ============================================================
// Insights / Blog
// ============================================================

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedDate: string;
  readTime: string;
  summary: string;
  content: string;
  faqs: FaqItem[];
  relatedServices: string[];
  tags: string[];
}

// ============================================================
// Locations
// ============================================================

export type LocationType =
  | "headquarters"
  | "pan-india"
  | "international";

export interface LocationItem {
  id: string;
  country: string;
  countryCode: string;
  region: string;
  stateOrRegion: string;
  city: string;
  slug: string;
  type: LocationType;
  addressLine: string;
  phone: string;
  email: string;
  operatingHours: string;
  coverageNote: string;
  isPhysicalOffice: boolean;

  // Backward-compatible optional fields
  state?: string;
  address?: string;
  description?: string;
  isHQ?: boolean;
}

// ============================================================
// Leads / CRM
// ============================================================

export type PipelineStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Negotiation"
  | "Won"
  | "Lost"
  | "Spam"
  | "Closed";

export type LeadSource =
  | "Contact"
  | "Contact Form"
  | "Get Quote"
  | "Quote Form"
  | "Service Enquiry"
  | "Solution Enquiry"
  | "Portfolio Enquiry"
  | "Industry Enquiry"
  | "Newsletter"
  | "Career Enquiry"
  | "Career Form"
  | "Callback"
  | "WhatsApp Click"
  | "AI Chatbot"
  | "Custom Form";

export type LeadPriority =
  | "Low"
  | "Medium"
  | "High"
  | "Urgent";

export interface LeadItem {
  id: string;
  name: string;
  company?: string;

  email: string;
  mobile: string;

  country?: string;
  state?: string;
  city?: string;

  service?: string;
  industry?: string;

  requirement: string;

  budget?: string;
  timeline?: string;

  source: LeadSource;
  pageUrl?: string;

  status: PipelineStatus;
  priority: LeadPriority;

  assignedUser?: string;

  notes?: string | string[];
  followUpDate?: string;

  transcript?: ChatMessage[];

  createdAt: string;
  updatedAt?: string;
}

export type LeadRecord = LeadItem;

// ============================================================
// Visitor Analytics
// ============================================================

export interface DeviceBreakdown {
  desktop: number;
  mobile: number;
  tablet: number;
}

export interface PageviewItem {
  path: string;
  count: number;
}

export interface ReferralItem {
  source: string;
  count: number;
}

export interface VisitorAnalytics {
  totalPageviews: number;
  totalVisitors: number;
  totalSessions: number;
  leadsGenerated: number;
  conversionRate: string;

  pageviewsByPath: Record<string, number>;
  pageviews: PageviewItem[];

  referrals: ReferralItem[];
  referrers: Record<string, number>;

  deviceTypes: DeviceBreakdown;
  deviceBreakdown: DeviceBreakdown;

  countryBreakdown: Record<string, number>;
  ctaClicks: Record<string, number>;
}

// ============================================================
// AI / Chatbot Knowledge
// ============================================================

export interface ChatbotKnowledgeItem {
  id: string;
  category: string;
  topic: string;
  keywords: string[];
  answer: string;
  verified: boolean;
}

// ============================================================
// Gallery
// ============================================================

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  thumbnailUrl?: string;
  altText: string;
  caption: string;
  tags?: string[];
  featured?: boolean;
}

// ============================================================
// Testimonials
// ============================================================

export interface TestimonialItem {
  id: string;
  clientName: string;
  company: string;
  designation: string;
  review: string;
  rating: number;
  image?: string;
  projectSlug?: string;
  published: boolean;
  order: number;
}