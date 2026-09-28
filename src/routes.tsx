import type { ReactNode } from 'react';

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
import { CareersPage } from '@/pages/CareersPage';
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

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  public?: boolean;
  isAdmin?: boolean;
}

export const routes: RouteConfig[] = [
  // ─────────────────────────────────────────────
  // Public Corporate Routes
  // ─────────────────────────────────────────────
  {
    name: 'Home',
    path: '/',
    element: <HomePage />,
    public: true,
  },
  {
    name: 'About Us',
    path: '/about',
    element: <AboutPage />,
    public: true,
  },
  {
    name: 'Services Index',
    path: '/services',
    element: <ServicesIndexPage />,
    public: true,
  },
  {
    name: 'Service Detail',
    path: '/services/:slug',
    element: <ServiceDetailPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Solutions Index',
    path: '/solutions',
    element: <SolutionsIndexPage />,
    public: true,
  },
  {
    name: 'Solution Detail',
    path: '/solutions/:slug',
    element: <SolutionDetailPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Industries Index',
    path: '/industries',
    element: <IndustriesIndexPage />,
    public: true,
  },
  {
    name: 'Industry Detail',
    path: '/industries/:slug',
    element: <IndustryDetailPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Portfolio Index',
    path: '/portfolio',
    element: <PortfolioIndexPage />,
    public: true,
  },
  {
    name: 'Portfolio Detail',
    path: '/portfolio/:slug',
    element: <PortfolioDetailPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Technology Landing',
    path: '/technology',
    element: <TechnologyHubPage />,
    public: true,
  },
  {
    name: 'AI Hub',
    path: '/ai',
    element: <AiTechHubPage />,
    public: true,
  },
  {
    name: 'Cloud Hub',
    path: '/cloud',
    element: <CloudTechHubPage />,
    public: true,
  },
  {
    name: 'Cybersecurity Hub',
    path: '/cybersecurity',
    element: <SecurityTechHubPage />,
    public: true,
  },
  {
    name: 'ERP & CRM Hub',
    path: '/erp-crm',
    element: <ErpCrmTechHubPage />,
    public: true,
  },
  {
    name: 'Mobile App Hub',
    path: '/mobile-app-development',
    element: <MobileTechHubPage />,
    public: true,
  },
  {
    name: 'Web Dev Hub',
    path: '/web-development',
    element: <WebTechHubPage />,
    public: true,
  },
  {
    name: 'Insights Index',
    path: '/insights',
    element: <InsightsIndexPage />,
    public: true,
  },
  {
    name: 'Insight Detail',
    path: '/insights/:slug',
    element: <InsightDetailPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Media Gallery',
    path: '/gallery',
    element: <GalleryPage />,
    public: true,
  },
  {
    name: 'Locations Directory',
    path: '/locations',
    element: <LocationsPage />,
    public: true,
  },
  {
    name: 'Regional Location',
    path: '/locations/:country/:state/:city',
    element: <LocationsPage />,
    public: true,
    visible: false,
  },
  {
    name: 'Contact Us',
    path: '/contact',
    element: <ContactPage />,
    public: true,
  },
  {
    name: 'Get a Quote',
    path: '/get-a-quote',
    element: <GetQuotePage />,
    public: true,
  },
  {
    name: 'Careers',
    path: '/careers',
    element: <CareersPage />,
    public: true,
  },
  {
    name: 'FAQ',
    path: '/faq',
    element: <FaqPage />,
    public: true,
  },
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
    element: <LegalPage type="privacy" />,
    public: true,
  },
  {
    name: 'Terms of Service',
    path: '/terms',
    element: <LegalPage type="terms" />,
    public: true,
  },
  {
    name: 'Terms of Service Alias',
    path: '/terms-of-service',
    element: <LegalPage type="terms" />,
    public: true,
    visible: false,
  },
  {
    name: 'Disclaimer',
    path: '/disclaimer',
    element: <LegalPage type="terms" />,
    public: true,
    visible: false,
  },
  {
    name: 'Refund Policy',
    path: '/refund-policy',
    element: <LegalPage type="refund" />,
    public: true,
  },
  {
    name: 'Cookie Policy',
    path: '/cookie-policy',
    element: <LegalPage type="cookie" />,
    public: true,
  },
  {
    name: 'Sitemap',
    path: '/sitemap',
    element: <SitemapPage />,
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
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin/dashboard',
    element: <AdminDashboardPage />,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Leads CRM',
    path: '/admin/leads',
    element: <AdminLeadsPage />,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Content CMS',
    path: '/admin/content',
    element: <AdminContentPage />,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Chatbot KB',
    path: '/admin/chatbot-kb',
    element: <AdminChatbotKbPage />,
    isAdmin: true,
    visible: false,
  },
  {
    name: 'Admin Settings',
    path: '/admin/settings',
    element: <AdminSettingsPage />,
    isAdmin: true,
    visible: false,
  },

  // ─────────────────────────────────────────────
  // Fallback / 404
  // ─────────────────────────────────────────────
  {
    name: 'Not Found',
    path: '*',
    element: <NotFound />,
    public: true,
    visible: false,
  },
];