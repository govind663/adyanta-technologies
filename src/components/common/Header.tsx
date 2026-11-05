import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BookOpen,
  // BriefcaseBusiness,
  Building2,
  ChevronDown,
  CircleUserRound,
  Code2,
  Cpu,
  FolderKanban,
  GalleryHorizontal,
  Globe2,
  Home,
  Info,
  Layers3,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageSquare,
  MonitorCog,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import {
  COMPANY_INFO,
  CORE_SERVICES,
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
} from "@/data/mockData";
import { storageService } from "@/services/storageService";

const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

type NavIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const NAV_ICONS = {
  home: Home,
  about: Info,
  services: Code2,
  solutions: Layers3,
  industries: Building2,
  portfolio: FolderKanban,
  technology: Cpu,
  insights: BookOpen,
  gallery: GalleryHorizontal,
  locations: MapPinned,
  contact: Mail,
  quote: Quote,
  admin: CircleUserRound,
  platform: MonitorCog,
  security: ShieldCheck,
  global: Globe2,
  activity: Activity,
  ai: Sparkles,
} as const;

const renderNavIcon = (
  Icon: NavIcon,
  className = "h-4 w-4",
) => (
  <Icon
    className={className}
    aria-hidden="true"
  />
);

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(
    null,
  );

  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setActiveMegaMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.removeProperty("overflow");
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.removeProperty("overflow");
    };
  }, [mobileMenuOpen]);

  const handleWhatsAppClick = () => {
    storageService.recordEvent("Header WhatsApp Click");

    window.open(
      COMPANY_INFO.whatsappUrl,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handlePhoneClick = () => {
    storageService.recordEvent("Header Phone Click");

    window.location.href = `tel:${COMPANY_INFO.phone.replace(
      /\s+/g,
      "",
    )}`;
  };

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") {
      return true;
    }

    return path !== "/" && location.pathname.startsWith(path);
  };

  const toggleMegaMenu = (menu: string) => {
    setActiveMegaMenu((current) =>
      current === menu ? null : menu,
    );
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-background/95 shadow-lg backdrop-blur-md dark:border-amber-500/20 dark:bg-[#071A3D]/95"
          : "border-b border-border/40 bg-background/85 backdrop-blur-sm dark:border-amber-500/10 dark:bg-[#071A3D]/80"
      }`}
      aria-label="ADYANTA Technologies main website header"
    >
      {/* Top Notification & Quick Contact Bar */}
      <div className="hidden border-b border-border/40 bg-muted/40 px-4 py-1.5 text-xs text-muted-foreground dark:border-slate-800 dark:bg-black/30 sm:px-6 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 font-medium text-foreground dark:text-slate-200">
              <span
                className="inline-block h-2 w-2 animate-pulse rounded-full bg-amber-500"
                aria-hidden="true"
              />

              <strong className="text-amber-600 dark:text-amber-400">
                ADYANTA:
              </strong>

              <span>{COMPANY_INFO.tagline}</span>
            </span>

            <span
              className="hidden text-border xl:inline"
              aria-hidden="true"
            >
              |
            </span>

            <span className="hidden items-center gap-1.5 text-slate-600 dark:text-slate-300 xl:flex">
              {renderNavIcon(NAV_ICONS.locations, "h-3.5 w-3.5 text-amber-500")}
              <span>{COMPANY_ADDRESS}</span>
            </span>

            <span className="text-border" aria-hidden="true">
              |
            </span>

            <span className="text-slate-600 dark:text-slate-300">
              {COMPANY_INFO.hours}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={handlePhoneClick}
              aria-label={`Call ADYANTA Technologies at ${COMPANY_INFO.phone}`}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-2 text-foreground transition-colors hover:bg-muted hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:text-slate-200 dark:hover:text-amber-400"
            >
              {renderNavIcon(NAV_ICONS.contact, "h-3.5 w-3.5 text-amber-500")}
              <span>{COMPANY_INFO.phone}</span>
            </button>

            <span className="text-border" aria-hidden="true">
              |
            </span>

            <button
              type="button"
              onClick={handleWhatsAppClick}
              aria-label="Contact ADYANTA Technologies through WhatsApp"
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-2 font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-emerald-400"
            >
              {renderNavIcon(MessageSquare, "h-3.5 w-3.5")}
              <span>WhatsApp Inquiries</span>
            </button>

            <span className="text-border" aria-hidden="true">
              |
            </span>

            {/* <Link
              to="/admin/login"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              aria-label="Administrator CMS login"
            >
              {renderNavIcon(NAV_ICONS.admin, "h-3.5 w-3.5")}
              <span>Admin CMS</span>
            </Link> */}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex min-h-[72px] items-center justify-between sm:min-h-[80px]">
          {/* Logo / Brand */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-[#071A3D]"
            aria-label="ADYANTA Technologies Pvt. Ltd. home page"
          >
            
          <img
            src={COMPANY_INFO.logoUrl}
            alt="ADYANTA Technologies Pvt. Ltd. logo"
            width={64}
            height={64}
            decoding="async"
            className="h-16 w-16 rounded object-contain transition-transform duration-300 group-hover:scale-105"
            onError={(event) => {
              console.error("Logo failed to load:", COMPANY_INFO.logoUrl);
              event.currentTarget.style.display = "none";
            }}
          />

            <div className="mr-10 flex flex-col">
              <span className="font-display text-xl font-bold leading-none tracking-wider text-foreground dark:text-white sm:text-2xl">
                ADYANTA
              </span>

              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 sm:text-[11px]">
                Technologies Pvt. Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center space-x-1 text-sm font-medium xl:flex"
            aria-label="Primary navigation"
          >
            <Link
              to="/"
              aria-current={isActive("/") ? "page" : undefined}
              title="ADYANTA Technologies Home"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.home, "h-4 w-4")}
              <span>Home</span>
            </Link>

            <Link
              to="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              title="About ADYANTA Technologies"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/about")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.about, "h-4 w-4")}
              <span>About</span>
            </Link>

            {/* Services */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMegaMenu("services")}
                aria-haspopup="menu"
                aria-expanded={activeMegaMenu === "services"}
                aria-controls="services-mega-menu"
                title="Explore ADYANTA services"
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                  isActive("/services") ||
                  activeMegaMenu === "services"
                    ? "active font-bold text-amber-600 dark:text-amber-400"
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {renderNavIcon(NAV_ICONS.services, "h-4 w-4")}
                <span>Services</span>

                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeMegaMenu === "services" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeMegaMenu === "services" && (
                <div
                  id="services-mega-menu"
                  role="menu"
                  aria-label="ADYANTA Technologies services"
                  className="absolute left-0 top-full z-50 mt-2 w-[640px] rounded-2xl border border-border bg-card p-6 shadow-2xl dark:border-amber-500/20 dark:bg-[#071A3D]"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2">
                      {renderNavIcon(
                        NAV_ICONS.platform,
                        "h-4 w-4 text-amber-500",
                      )}

                      <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        22 Core Engineering Services
                      </span>
                    </div>

                    <Link
                      to="/services"
                      onClick={() => setActiveMegaMenu(null)}
                      className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <span>All Services Index</span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {CORE_SERVICES.slice(0, 10).map((srv) => (
                      <Link
                        key={srv.id}
                        to={`/services/${srv.slug}`}
                        role="menuitem"
                        onClick={() => setActiveMegaMenu(null)}
                        className="group rounded-lg p-3 transition-colors hover:bg-muted/80 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className="mt-0.5 shrink-0 text-amber-500"
                            aria-hidden="true"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                          </span>

                          <div>
                            <div className="text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                              {srv.title}
                            </div>

                            <div className="mt-0.5 line-clamp-2 text-[11px] text-muted-foreground">
                              {srv.shortDesc}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Solutions */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMegaMenu("solutions")}
                aria-haspopup="menu"
                aria-expanded={activeMegaMenu === "solutions"}
                aria-controls="solutions-mega-menu"
                title="Explore enterprise solutions"
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                  isActive("/solutions") ||
                  activeMegaMenu === "solutions"
                    ? "active font-bold text-amber-600 dark:text-amber-400"
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {renderNavIcon(NAV_ICONS.solutions, "h-4 w-4")}
                <span>Solutions</span>

                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeMegaMenu === "solutions" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeMegaMenu === "solutions" && (
                <div
                  id="solutions-mega-menu"
                  role="menu"
                  aria-label="ADYANTA Technologies solutions"
                  className="absolute left-0 top-full z-50 mt-2 w-[440px] space-y-3 rounded-2xl border border-border bg-card p-5 shadow-2xl dark:border-amber-500/20 dark:bg-[#071A3D]"
                >
                  <div className="flex items-center gap-2 border-b border-border/60 pb-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    {renderNavIcon(NAV_ICONS.solutions, "h-4 w-4")}
                    <span>Enterprise Technology Solutions</span>
                  </div>

                  {CORE_SOLUTIONS.map((sol) => (
                    <Link
                      key={sol.id}
                      to={`/solutions/${sol.slug}`}
                      role="menuitem"
                      onClick={() => setActiveMegaMenu(null)}
                      className="group block rounded-lg p-3 transition-colors hover:bg-muted/80 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className="mt-0.5 shrink-0 text-amber-500"
                          aria-hidden="true"
                        >
                          <Layers3 className="h-3.5 w-3.5" />
                        </span>

                        <div>
                          <div className="text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            {sol.title}
                          </div>

                          <div className="mt-0.5 line-clamp-2 text-[11px] text-muted-foreground">
                            {sol.overview}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}

                  <div className="border-t border-border/40 pt-2">
                    <Link
                      to="/solutions"
                      onClick={() => setActiveMegaMenu(null)}
                      className="flex items-center justify-between rounded-md px-2 py-2 text-xs font-semibold text-amber-600 transition-colors hover:bg-muted dark:text-amber-400"
                    >
                      <span>View All Solutions</span>

                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMegaMenu("industries")}
                aria-haspopup="menu"
                aria-expanded={activeMegaMenu === "industries"}
                aria-controls="industries-mega-menu"
                title="Explore industry sectors"
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                  isActive("/industries") ||
                  activeMegaMenu === "industries"
                    ? "active font-bold text-amber-600 dark:text-amber-400"
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {renderNavIcon(NAV_ICONS.industries, "h-4 w-4")}
                <span>Industries</span>

                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeMegaMenu === "industries" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeMegaMenu === "industries" && (
                <div
                  id="industries-mega-menu"
                  role="menu"
                  aria-label="ADYANTA Technologies industry sectors"
                  className="absolute left-0 top-full z-50 mt-2 w-[560px] rounded-2xl border border-border bg-card p-6 shadow-2xl dark:border-amber-500/20 dark:bg-[#071A3D]"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2">
                      {renderNavIcon(
                        NAV_ICONS.industries,
                        "h-4 w-4 text-amber-500",
                      )}

                      <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        21 Industry Sectors
                      </span>
                    </div>

                    <Link
                      to="/industries"
                      onClick={() => setActiveMegaMenu(null)}
                      className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <span>Industry Directory</span>

                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {CORE_INDUSTRIES.slice(0, 8).map((ind) => (
                      <Link
                        key={ind.id}
                        to={`/industries/${ind.slug}`}
                        role="menuitem"
                        onClick={() => setActiveMegaMenu(null)}
                        className="group rounded-lg p-3 transition-colors hover:bg-muted/80 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className="mt-0.5 shrink-0 text-amber-500"
                            aria-hidden="true"
                          >
                            <Building2 className="h-3.5 w-3.5" />
                          </span>

                          <div>
                            <div className="text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                              {ind.name}
                            </div>

                            <div className="text-[10px] text-muted-foreground">
                              {ind.category}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Portfolio */}
            <Link
              to="/portfolio"
              aria-current={isActive("/portfolio") ? "page" : undefined}
              title="ADYANTA Technologies portfolio"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/portfolio")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.portfolio, "h-4 w-4")}
              <span>Portfolio (12)</span>
            </Link>

            {/* Technology */}
            <Link
              to="/technology"
              aria-current={isActive("/technology") ? "page" : undefined}
              title="ADYANTA technology architecture"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/technology")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.technology, "h-4 w-4")}
              <span>Technology</span>
            </Link>

            {/* Insights */}
            <Link
              to="/insights"
              aria-current={isActive("/insights") ? "page" : undefined}
              title="ADYANTA technical insights"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/insights")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.insights, "h-4 w-4")}
              <span>Insights</span>
            </Link>

            {/* Gallery */}
            <Link
              to="/gallery"
              aria-current={isActive("/gallery") ? "page" : undefined}
              title="ADYANTA technology gallery"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/gallery")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.gallery, "h-4 w-4")}
              <span>Gallery</span>
            </Link>

            {/* Locations */}
            <Link
              to="/locations"
              aria-current={isActive("/locations") ? "page" : undefined}
              title="ADYANTA locations and delivery coverage"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/locations")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.locations, "h-4 w-4")}
              <span>Locations</span>
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              title="Contact ADYANTA Technologies"
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 transition-colors nav-saffron-hover ${
                isActive("/contact")
                  ? "active font-bold text-amber-600 dark:text-amber-400"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {renderNavIcon(NAV_ICONS.contact, "h-4 w-4")}
              <span>Contact</span>
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center space-x-3 lg:flex">
            <ThemeToggle />

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact ADYANTA Technologies directly on WhatsApp"
              title="WhatsApp ADYANTA Technologies"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 transition-colors hover:bg-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-emerald-400"
            >
              <MessageSquare
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>

            <Button
              asChild
              className="min-h-11 bg-amber-500 px-5 font-bold text-[#071A3D] shadow-md shadow-amber-500/20 hover:bg-amber-600"
            >
              <Link
                to="/get-a-quote"
                aria-label="Get a software development quote from ADYANTA Technologies"
                title="Request a software project quote"
              >
                <Quote
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                <span>Get Quote</span>

                <ArrowRight
                  className="ml-1 h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((current) => !current)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              title={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {mobileMenuOpen ? (
                <X
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-b border-border bg-background px-4 pb-8 pt-4 dark:border-amber-500/20 dark:bg-[#071A3D] xl:hidden"
        >
          <nav
            aria-label="Mobile primary navigation"
            className="space-y-1 border-b border-border/60 pb-4"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.home, "h-4.5 w-4.5 text-amber-500")}
              <span>Home</span>
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/about") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.about, "h-4.5 w-4.5 text-amber-500")}
              <span>About ADYANTA</span>
            </Link>

            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/services") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.services, "h-4.5 w-4.5 text-amber-500")}
              <span>Services (22 Core Services)</span>
            </Link>

            <Link
              to="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/solutions") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.solutions, "h-4.5 w-4.5 text-amber-500")}
              <span>Solutions</span>
            </Link>

            <Link
              to="/industries"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/industries") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(
                NAV_ICONS.industries,
                "h-4.5 w-4.5 text-amber-500",
              )}
              <span>Industries (21 Sectors)</span>
            </Link>

            <Link
              to="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/portfolio") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(
                NAV_ICONS.portfolio,
                "h-4.5 w-4.5 text-amber-500",
              )}
              <span>Portfolio (12 Verified Systems)</span>
            </Link>

            <Link
              to="/technology"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/technology") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(
                NAV_ICONS.technology,
                "h-4.5 w-4.5 text-amber-500",
              )}
              <span>Technology Hub</span>
            </Link>

            <Link
              to="/insights"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/insights") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.insights, "h-4.5 w-4.5 text-amber-500")}
              <span>Insights & Technical Articles</span>
            </Link>

            <Link
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/gallery") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.gallery, "h-4.5 w-4.5 text-amber-500")}
              <span>Technology Gallery</span>
            </Link>

            <Link
              to="/locations"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/locations") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(
                NAV_ICONS.locations,
                "h-4.5 w-4.5 text-amber-500",
              )}
              <span>Locations & Coverage</span>
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isActive("/contact") ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {renderNavIcon(NAV_ICONS.contact, "h-4.5 w-4.5 text-amber-500")}
              <span>Contact ADYANTA Technologies</span>
            </Link>
          </nav>

          {/* Mobile CTAs */}
          <div className="space-y-3 pt-4">
            <Button
              asChild
              className="min-h-11 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
            >
              <Link
                to="/get-a-quote"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Quote
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                <span>Request Software Project Quote</span>
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>
            </Button>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with ADYANTA Technologies on WhatsApp"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <MessageSquare
                className="h-4 w-4"
                aria-hidden="true"
              />
              <span>Connect on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handlePhoneClick}
              aria-label={`Call ADYANTA Technologies at ${COMPANY_INFO.phone}`}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <Phone
                className="h-4 w-4 text-amber-500"
                aria-hidden="true"
              />
              <span>{COMPANY_INFO.phone}</span>
            </button>
          </div>

          {/* Local Business Information */}
          <address className="flex items-start justify-center gap-2 pt-4 text-center text-xs not-italic leading-relaxed text-muted-foreground">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
              aria-hidden="true"
            />

            <span>
              <span className="font-semibold text-amber-500">
                ADYANTA Technologies Pvt. Ltd.
              </span>
              <br />
              {COMPANY_ADDRESS}
              <br />
              {COMPANY_INFO.hours}
            </span>
          </address>
        </div>
      )}
    </header>
  );
};