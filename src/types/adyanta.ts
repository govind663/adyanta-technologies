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
  process: { step: string; title: string; desc: string }[];
  useCases: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
  relatedIndustries: string[];
}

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
  faqs: { question: string; answer: string }[];
}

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
  faqs: { question: string; answer: string }[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  client: string;
  industry: string;
  projectType: string;
  category: 'Government & Municipal' | 'Industrial & Engineering' | 'Real Estate & Infrastructure' | 'Corporate';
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
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
  tags: string[];
}

export interface LocationItem {
  id: string;
  country: string;
  countryCode: string;
  region: string;
  stateOrRegion: string;
  city: string;
  slug: string;
  type: 'headquarters' | 'pan-india' | 'international';
  addressLine: string;
  phone: string;
  email: string;
  operatingHours: string;
  coverageNote: string;
  isPhysicalOffice: boolean;
  state?: string;
  address?: string;
  description?: string;
  isHQ?: boolean;
}

export type PipelineStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost' | 'Spam' | 'Closed';

export type LeadSource =
  | 'Contact'
  | 'Contact Form'
  | 'Get Quote'
  | 'Quote Form'
  | 'Service Enquiry'
  | 'Portfolio Enquiry'
  | 'Industry Enquiry'
  | 'Newsletter'
  | 'Career Enquiry'
  | 'Career Form'
  | 'Callback'
  | 'WhatsApp Click'
  | 'AI Chatbot'
  | 'Custom Form';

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
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  assignedUser?: string;
  notes?: string | string[];
  followUpDate?: string;
  transcript?: { sender: 'user' | 'assistant'; text: string; time: string }[];
  createdAt: string;
  updatedAt?: string;
}

export type LeadRecord = LeadItem;

export interface VisitorAnalytics {
  totalPageviews: number;
  totalVisitors: number;
  totalSessions: number;
  leadsGenerated: number;
  conversionRate: string;
  pageviewsByPath: Record<string, number>;
  pageviews: { path: string; count: number }[];
  referrals: { source: string; count: number }[];
  referrers: Record<string, number>;
  deviceTypes: { desktop: number; mobile: number; tablet: number };
  deviceBreakdown: { desktop: number; mobile: number; tablet: number };
  countryBreakdown: Record<string, number>;
  ctaClicks: Record<string, number>;
}

export interface ChatbotKnowledgeItem {
  id: string;
  category: string;
  topic: string;
  keywords: string[];
  answer: string;
  verified: boolean;
}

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

