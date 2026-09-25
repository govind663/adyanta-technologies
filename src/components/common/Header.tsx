import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Building2,
  Cpu,
  Layers,
  MapPin,
  ExternalLink,
  Sparkles,
  Globe2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  LOCATIONS_DATA,
} from '@/data/mockData';
import { storageService } from '@/services/storageService';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change or click outside
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleWhatsAppClick = () => {
    storageService.recordEvent('Header WhatsApp Click');
    window.open(COMPANY_INFO.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handlePhoneClick = () => {
    storageService.recordEvent('Header Phone Click');
    window.location.href = `tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`;
  };

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 dark:bg-[#071A3D]/95 backdrop-blur-md shadow-lg border-b border-border/80 dark:border-amber-500/20'
          : 'bg-background/85 dark:bg-[#071A3D]/80 backdrop-blur-sm border-b border-border/40 dark:border-amber-500/10'
      }`}
    >
      {/* Top Notification & Quick Contact Bar */}
      <div className="hidden lg:block border-b border-border/40 dark:border-slate-800 bg-muted/40 dark:bg-black/30 py-1.5 px-4 sm:px-6 text-xs text-muted-foreground">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 font-medium text-foreground dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block animate-pulse" />
              <strong className="text-amber-600 dark:text-amber-400">ADYANTA:</strong> {COMPANY_INFO.tagline}
            </span>
            <span className="hidden xl:inline text-border">|</span>
            <span className="hidden xl:flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>{COMPANY_INFO.location}</span>
            </span>
            <span className="text-border">|</span>
            <span className="text-slate-600 dark:text-slate-300">{COMPANY_INFO.hours}</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handlePhoneClick}
              className="flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer text-foreground dark:text-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{COMPANY_INFO.phone}</span>
            </button>
            <span className="text-border">|</span>
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Inquiries</span>
            </button>
            <span className="text-border">|</span>
            <Link to="/admin/login" className="text-[11px] text-muted-foreground hover:text-amber-500">
              Admin CMS
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={COMPANY_INFO.logoUrl}
              alt="ADYANTA Logo"
              className="w-16 h-16 object-contain rounded transition-transform group-hover:scale-105"
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.display = 'none';
              }}
            />
            <div className="flex flex-col mr-10">
              <span className="font-display font-bold text-xl sm:text-2xl tracking-wider text-foreground dark:text-white leading-none">
                ADYANTA
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-widest uppercase text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
                Technologies Pvt. Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 text-sm font-medium">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/about') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveMegaMenu(activeMegaMenu === 'services' ? null : 'services')}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors nav-saffron-hover cursor-pointer ${
                  isActive('/services') || activeMegaMenu === 'services'
                    ? 'text-amber-600 dark:text-amber-400 font-bold active'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMegaMenu === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {activeMegaMenu === 'services' && (
                <div className="absolute top-full left-0 w-[640px] p-6 bg-card dark:bg-[#071A3D] rounded-2xl shadow-2xl border border-border dark:border-amber-500/20 mt-2 z-50 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
                    <span className="text-xs uppercase font-bold text-amber-600 dark:text-amber-400 tracking-wider">
                      22 Core Engineering Services
                    </span>
                    <Link
                      to="/services"
                      onClick={() => setActiveMegaMenu(null)}
                      className="text-xs font-semibold text-foreground hover:text-amber-500 flex items-center gap-1"
                    >
                      <span>All Services Index</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {CORE_SERVICES.slice(0, 10).map((srv) => (
                      <Link
                        key={srv.id}
                        to={`/services/${srv.slug}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2.5 rounded-lg hover:bg-muted/80 transition-colors group"
                      >
                        <div className="font-semibold text-xs text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          {srv.title}
                        </div>
                        <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                          {srv.shortDesc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveMegaMenu(activeMegaMenu === 'solutions' ? null : 'solutions')}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors nav-saffron-hover cursor-pointer ${
                  isActive('/solutions') || activeMegaMenu === 'solutions'
                    ? 'text-amber-600 dark:text-amber-400 font-bold active'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMegaMenu === 'solutions' ? 'rotate-180' : ''}`} />
              </button>

              {activeMegaMenu === 'solutions' && (
                <div className="absolute top-full left-0 w-[420px] p-5 bg-card dark:bg-[#071A3D] rounded-2xl shadow-2xl border border-border dark:border-amber-500/20 mt-2 z-50 animate-fadeIn space-y-3">
                  <div className="text-xs uppercase font-bold text-amber-600 dark:text-amber-400 tracking-wider border-b border-border/60 pb-2">
                    Modular Frameworks
                  </div>
                  {CORE_SOLUTIONS.map((sol) => (
                    <Link
                      key={sol.id}
                      to={`/solutions/${sol.slug}`}
                      onClick={() => setActiveMegaMenu(null)}
                      className="block p-2.5 rounded-lg hover:bg-muted/80 transition-colors group"
                    >
                      <div className="font-semibold text-xs text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        {sol.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                        {sol.overview}
                      </div>
                    </Link>
                  ))}
                  <div className="pt-2 border-t border-border/40">
                    <Link
                      to="/solutions"
                      onClick={() => setActiveMegaMenu(null)}
                      className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center justify-between"
                    >
                      <span>View All Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveMegaMenu(activeMegaMenu === 'industries' ? null : 'industries')}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors nav-saffron-hover cursor-pointer ${
                  isActive('/industries') || activeMegaMenu === 'industries'
                    ? 'text-amber-600 dark:text-amber-400 font-bold active'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                <span>Industries</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMegaMenu === 'industries' ? 'rotate-180' : ''}`} />
              </button>

              {activeMegaMenu === 'industries' && (
                <div className="absolute top-full left-0 w-[540px] p-6 bg-card dark:bg-[#071A3D] rounded-2xl shadow-2xl border border-border dark:border-amber-500/20 mt-2 z-50 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
                    <span className="text-xs uppercase font-bold text-amber-600 dark:text-amber-400 tracking-wider">
                      21 Sector Verticals
                    </span>
                    <Link
                      to="/industries"
                      onClick={() => setActiveMegaMenu(null)}
                      className="text-xs font-semibold text-foreground hover:text-amber-500 flex items-center gap-1"
                    >
                      <span>Directory</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {CORE_INDUSTRIES.slice(0, 8).map((ind) => (
                      <Link
                        key={ind.id}
                        to={`/industries/${ind.slug}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2 rounded-lg hover:bg-muted/80 transition-colors group"
                      >
                        <div className="font-semibold text-xs text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          {ind.name}
                        </div>
                        <div className="text-[10px] text-muted-foreground line-clamp-1">
                          {ind.category}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Portfolio Link */}
            <Link
              to="/portfolio"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/portfolio') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Portfolio (12)
            </Link>

            <Link
              to="/technology"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/technology') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Technology
            </Link>

            <Link
              to="/insights"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/insights') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Insights
            </Link>

            <Link
              to="/gallery"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/gallery') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/locations"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/locations') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Locations
            </Link>

            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md transition-colors nav-saffron-hover ${
                isActive('/contact') ? 'text-amber-600 dark:text-amber-400 font-bold active' : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions: Theme Toggle + WhatsApp + Get Quote CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <ThemeToggle />

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Contact"
              className="p-2.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <Button
              asChild
              className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold shadow-md shadow-amber-500/20 px-5"
            >
              <Link to="/get-a-quote">
                <span>Get Quote</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
          </div>

          {/* Mobile Right Bar: Theme Toggle + Hamburger Toggle */}
          <div className="flex xl:hidden items-center space-x-2">
            <ThemeToggle />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2.5 rounded-lg border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-background dark:bg-[#071A3D] border-b border-border dark:border-amber-500/20 px-4 pt-4 pb-8 space-y-5 animate-fadeIn max-h-[85vh] overflow-y-auto">
          <div className="space-y-1 border-b border-border/60 pb-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              About
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Services (22 Core Disciplines)
            </Link>
            <Link
              to="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Solutions
            </Link>
            <Link
              to="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Industries (21 Sectors)
            </Link>
            <Link
              to="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Portfolio (12 Verified Portals)
            </Link>
            <Link
              to="/technology"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Technology Hub
            </Link>
            <Link
              to="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Insights & Case Studies
            </Link>
            <Link
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Media Gallery
            </Link>
            <Link
              to="/locations"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Locations Directory
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-foreground hover:text-amber-500"
            >
              Contact Desk
            </Link>
          </div>

          <div className="space-y-3 pt-2">
            <Button
              asChild
              className="w-full bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold h-11"
            >
              <Link to="/get-a-quote" onClick={() => setMobileMenuOpen(false)}>
                Request Project Quote
              </Link>
            </Button>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>

            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full py-2.5 px-4 rounded-lg border border-border text-foreground font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-500" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>

          <div className="pt-2 text-center text-xs text-muted-foreground">
            {COMPANY_INFO.location}
          </div>
        </div>
      )}
    </header>
  );
};
