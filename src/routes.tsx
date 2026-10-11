import type { ReactNode } from 'react';
import {
  Home,
  Building2,
  BriefcaseBusiness,
  Layers3,
  Lightbulb,
  Factory,
  FolderKanban,
  Cpu,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Database,
  Smartphone,
  Globe,
  Newspaper,
  Image,
  MapPin,
  Mail,
  FileText,
  Users,
  CircleHelp,
  Settings,
  LayoutDashboard,
  UserRound,
  MessageSquare,
  FileEdit,
  LockKeyhole,
  Quote,
  Search,
} from 'lucide-react';

// Public pages
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesIndexPage } from '@/pages/ServicesIndexPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { SolutionsIndexPage } from '@/pages/SolutionsIndexPage';
import { SolutionDetailPage } from '@/pages/SolutionDetailPage';
import { IndustriesIndexPage } from '@/pages/IndustriesIndexPage';
import { IndustryDetailPage } from '@/pages/IndustryDetailPage';
import { PortfolioIndexPage } from '@/pages/PortfolioIndexPage';
import { PortfolioDetailPage } from '@/pages/PortfolioDetailPage';
import { TechnologyHubPage } from '@/pages/TechnologyHubPage';
import { AiTechHubPage } from '@/pages/tech/AiTechHubPage';
import { CloudTechHubPage } from '@/pages/tech/CloudTechHubPage';
import { SecurityTechHubPage } from '@/pages/tech/SecurityTechHubPage';
import { ErpCrmTechHubPage } from '@/pages/tech/ErpCrmTechHubPage';
import { MobileTechHubPage } from '@/pages/tech/MobileTechHubPage';
import { WebTechHubPage } from '@/pages/tech/WebTechHubPage';
import { InsightsIndexPage } from '@/pages/InsightsIndexPage';
import { InsightDetailPage } from '@/pages/InsightDetailPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { LocationsPage } from '@/pages/LocationsPage';
import { ContactPage } from '@/pages/ContactPage';
import { GetQuotePage } from '@/pages/GetQuotePage';

// IMPORTANT: CareersPage is imported as a default export.
import CareersPage from '@/pages/CareersPage';

import { FaqPage } from '@/pages/FaqPage';
import { LegalPage } from '@/pages/LegalPage';
import { SitemapPage } from '@/pages/SitemapPage';
import NotFound from '@/pages/NotFound';

// Admin CMS & CRM pages
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { AdminLeadsPage } from '@/pages/admin/AdminLeadsPage';
import { AdminContentPage } from '@/pages/admin/AdminContentPage';
import { AdminChatbotKbPage } from '@/pages/admin/AdminChatbotKbPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

/**
 * Route configuration.
 *
 * icon is an optional Lucide SVG component for navigation menus.
 * visible controls whether the route should appear in generated navigation.
 * public identifies publicly accessible pages.
 * isAdmin identifies admin-related routes.
 */
export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  icon?: typeof Home;
  visible?: boolean;
  public?: boolean;
  isAdmin?: boolean;
}

/**
 * Application routes.
 *
 * Dynamic routes such as /services/:slug are intended for detail pages.
 * The wildcard route must remain at the end.
 */
export const routes: RouteConfig[] = [
  // ─────────────────────────────────────────────
  // Public Corporate Routes
  // ─────────────────────────────────────────────
  {
    name: 'Home',
    path: '/',
    element: <HomePage />,
    icon: Home,
    public: true,
    visible: true,
  },
  {
    name: 'About Us',
    path: '/about',
    element: <AboutPage />,
    icon: Building2,
    public: true,
    visible: true,
  },
  {
    name: 'Services',
    path: '/services',
    element: <ServicesIndexPage />,
    icon: BriefcaseBusiness,
    public: true,
    visible: true,
  },
  {
    name: 'Service Detail',
    path: '/services/:slug',
    element: <ServiceDetailPage />,
    icon: Search,
    public: true,
    visible: false,
  },
  {
    name: 'Solutions',
    path: '/solutions',
    element: <SolutionsIndexPage />,
    icon: Lightbulb,
    public: true,
    visible: true,
  },
  {
    name: 'Solution Detail',
    path: '/solutions/:slug',
    element: <SolutionDetailPage />,
    icon: Layers3,
    public: true,
    visible: false,
  },
  {
    name: 'Industries',
    path: '/industries',
    element: <IndustriesIndexPage />,
    icon: Factory,
    public: true,
    visible: true,
  },
  {
    name: 'Industry Detail',
    path: '/industries/:slug',
    element: <IndustryDetailPage />,
    icon: Building2,
    public: true,
    visible: false,
  },
  {
    name: 'Portfolio',
    path: '/portfolio',
    element: <PortfolioIndexPage />,
    icon: FolderKanban,
    public: true,
    visible: true,
  },
  {
    name: 'Portfolio Detail',
    path: '/portfolio/:slug',
    element: <PortfolioDetailPage />,
    icon: FolderKanban,
    public: true,
    visible: false,
  },
  {
    name: 'Technology',
    path: '/technology',
    element: <TechnologyHubPage />,
    icon: Cpu,
    public: true,
    visible: true,
  },
  {
    name: 'AI Solutions',
    path: '/ai',
    element: <AiTechHubPage />,
    icon: BrainCircuit,
    public: true,
    visible: true,
  },
  {
    name: 'Cloud Solutions',
    path: '/cloud',
    element: <CloudTechHubPage />,
    icon: Cloud,
    public: true,
    visible: true,
  },
  {
    name: 'Cybersecurity',
    path: '/cybersecurity',
    element: <SecurityTechHubPage />,
    icon: ShieldCheck,
    public: true,
    visible: true,
  },
  {
    name: 'ERP & CRM',
    path: '/erp-crm',
    element: <ErpCrmTechHubPage />,
    icon: Database,
    public: true,
    visible: true,
  },
  {
    name: 'Mobile App Development',
    path: '/mobile-app-development',
    element: <MobileTechHubPage />,
    icon: Smartphone,
    public: true,
    visible: true,
  },
  {
    name: 'Web Development',
    path: '/web-development',
    element: <WebTechHubPage />,
    icon: Globe,
    public: true,
    visible: true,
  },
  {
    name: 'Insights',
    path: '/insights',
    element: <InsightsIndexPage />,
    icon: Newspaper,
    public: true,
    visible: true,
  },
  {
    name: 'Insight Detail',
    path: '/insights/:slug',
    element: <InsightDetailPage />,
    icon: FileText,
    public: true,
    visible: false,
  },
  {
    name: 'Gallery',
    path: '/gallery',
    element: <GalleryPage />,
    icon: Image,
    public: true,
    visible: true,
  },
  {
    name: 'Locations',
    path: '/locations',
    element: <LocationsPage />,
    icon: MapPin,
    public: true,
    visible: true,
  },
  {
    name: 'Regional Location',
    path: '/locations/:country/:state/:city',
    element: <LocationsPage />,
    icon: MapPin,
    public: true,
    visible: false,
  },
  {
    name: 'Contact Us',
    path: '/contact',
    element: <ContactPage />,
    icon: Mail,
    public: true,
    visible: true,
  },
  {
    name: 'Get a Quote',
    path: '/get-a-quote',
    element: <GetQuotePage />,
    icon: Quote,
    public: true,
    visible: true,
  },
  {
    name: 'Careers',
    path: '/careers',
    element: <CareersPage />,
    icon: Users,
    public: true,
    visible: true,
  },
  {
    name: 'FAQ',
    path: '/faq',
    element: <FaqPage />,
    icon: CircleHelp,
    public: true,
    visible: true,
  },
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
    element: <LegalPage type="privacy" />,
    icon: LockKeyhole,
    public: true,
    visible: true,
  },
  {
    name: 'Terms of Service',
    path: '/terms',
    element: <LegalPage type="terms" />,
    icon: FileText,
    public: true,
    visible: true,
  },
  {
    name: 'Terms of Service Alias',
    path: '/terms-of-service',
    element: <LegalPage type="terms" />,
    icon: FileText,
    public: true,
    visible: false,
  },
  {
    name: 'Disclaimer',
    path: '/disclaimer',
    element: <LegalPage type="terms" />,
    icon: ShieldCheck,
    public: true,
    visible: false,
  },
  {
    name: 'Refund Policy',
    path: '/refund-policy',
    element: <LegalPage type="refund" />,
    icon: FileText,
    public: true,
    visible: true,
  },
  {
    name: 'Cookie Policy',
    path: '/cookie-policy',
    element: <LegalPage type="cookie" />,
    icon: FileText,
    public: true,
    visible: true,
  },
  {
    name: 'Sitemap',
    path: '/sitemap',
    element: <SitemapPage />,
    icon: Globe,
    public: true,
    visible: false,
  },

  // ─────────────────────────────────────────────
  // Admin CMS & CRM Routes
  // ─────────────────────────────────────────────
  {
    name: 'Admin Login',
    path: '/admin/login',
    element: <AdminLoginPage />,
    icon: UserRound,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin/dashboard',
    element: <AdminDashboardPage />,
    icon: LayoutDashboard,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Leads CRM',
    path: '/admin/leads',
    element: <AdminLeadsPage />,
    icon: MessageSquare,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Content CMS',
    path: '/admin/content',
    element: <AdminContentPage />,
    icon: FileEdit,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Chatbot Knowledge Base',
    path: '/admin/chatbot-kb',
    element: <AdminChatbotKbPage />,
    icon: BrainCircuit,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Settings',
    path: '/admin/settings',
    element: <AdminSettingsPage />,
    icon: Settings,
    isAdmin: true,
    visible: false,
  },

  // ─────────────────────────────────────────────
  // Fallback / 404
  // Keep this route last.
  // ─────────────────────────────────────────────
  {
    name: 'Not Found',
    path: '*',
    element: <NotFound />,
    icon: Search,
    public: true,
    visible: false,
  },
];

/**
 * Public navigation items.
 * Only explicitly visible public routes are included.
 */
export const publicNavigationRoutes = routes.filter(
  (route) => route.public === true && route.visible === true,
);

/**
 * Admin navigation items.
 * Hidden login and detail routes are excluded from navigation.
 */
export const adminNavigationRoutes = routes.filter(
  (route) => route.isAdmin === true && route.visible === true,
);