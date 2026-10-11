import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BookOpen,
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

type MegaMenuKey = "services" | "solutions" | "industries";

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

const PRIMARY_LINKS = [
  { label: "Home", path: "/", icon: NAV_ICONS.home },
  { label: "About", path: "/about", icon: NAV_ICONS.about },
  { label: "Portfolio", path: "/portfolio", icon: NAV_ICONS.portfolio },
  { label: "Technology", path: "/technology", icon: NAV_ICONS.technology },
  { label: "Insights", path: "/insights", icon: NAV_ICONS.insights },
  { label: "Gallery", path: "/gallery", icon: NAV_ICONS.gallery },
  { label: "Locations", path: "/locations", icon: NAV_ICONS.locations },
  { label: "Contact", path: "/contact", icon: NAV_ICONS.contact },
] as const;

const DROPDOWN_LINKS: {
  key: MegaMenuKey;
  label: string;
  path: string;
  icon: typeof Code2;
}[] = [
  {
    key: "services",
    label: "Services",
    path: "/services",
    icon: Code2,
  },
  {
    key: "solutions",
    label: "Solutions",
    path: "/solutions",
    icon: Layers3,
  },
  {
    key: "industries",
    label: "Industries",
    path: "/industries",
    icon: Building2,
  },
];

const getPhoneHref = (phone: string): string => {
  const normalizedPhone = phone.replace(/[^\d+]/g, "");
  return normalizedPhone ? `tel:${normalizedPhone}` : "tel:";
};

export const Header = () => {
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] =
    useState<MegaMenuKey | null>(null);

  const isActive = (path: string): boolean =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname === path ||
        location.pathname.startsWith(`${path}/`);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  const toggleMegaMenu = (key: MegaMenuKey) => {
    setActiveMegaMenu((current) => (current === key ? null : key));
  };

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
    closeMenus();
    // Close navigation whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setActiveMegaMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleWhatsAppClick = () => {
    try {
      storageService.recordEvent("Header WhatsApp Click");
    } catch (error) {
      console.error("Unable to record WhatsApp click:", error);
    }
  };

  const handlePhoneClick = () => {
    try {
      storageService.recordEvent("Header Phone Click");
    } catch (error) {
      console.error("Unable to record phone click:", error);
    }
  };

  const renderIcon = (
    Icon: (typeof NAV_ICONS)[keyof typeof NAV_ICONS],
    className = "h-4 w-4",
  ) => <Icon className={className} aria-hidden="true" />;

  const navLinkClass = (path: string) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
      isActive(path)
        ? "font-bold text-amber-600 dark:text-amber-400"
        : "text-foreground/80 hover:text-foreground"
    }`;

  const mobileLinkClass = (path: string) =>
    `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
      isActive(path)
        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
        : "text-foreground hover:bg-muted"
    }`;

  const renderMegaMenu = (key: MegaMenuKey) => {
    if (key === "services") {
      return (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CORE_SERVICES.slice(0, 10).map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              onClick={closeMenus}
              className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <Code2
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                aria-hidden="true"
              />

              <span>
                <span className="block text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {service.title}
                </span>

                <span className="mt-1 line-clamp-2 block text-[11px] text-muted-foreground">
                  {service.shortDesc}
                </span>
              </span>
            </Link>
          ))}
        </div>
      );
    }

    if (key === "solutions") {
      return (
        <div className="space-y-2">
          {CORE_SOLUTIONS.map((solution) => (
            <Link
              key={solution.id}
              to={`/solutions/${solution.slug}`}
              onClick={closeMenus}
              className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <Layers3
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                aria-hidden="true"
              />

              <span>
                <span className="block text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {solution.title}
                </span>

                <span className="mt-1 line-clamp-2 block text-[11px] text-muted-foreground">
                  {solution.overview}
                </span>
              </span>
            </Link>
          ))}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {CORE_INDUSTRIES.slice(0, 8).map((industry) => (
          <Link
            key={industry.id}
            to={`/industries/${industry.slug}`}
            onClick={closeMenus}
            className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Building2
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
              aria-hidden="true"
            />

            <span>
              <span className="block text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400">
                {industry.name}
              </span>

              <span className="mt-1 block text-[11px] text-muted-foreground">
                {industry.category}
              </span>
            </span>
          </Link>
        ))}
      </div>
    );
  };

  const renderDropdown = (item: (typeof DROPDOWN_LINKS)[number]) => {
    const Icon = item.icon;
    const isOpen = activeMegaMenu === item.key;

    return (
      <div className="relative" key={item.key}>
        <button
          type="button"
          onClick={() => toggleMegaMenu(item.key)}
          aria-expanded={isOpen}
          aria-controls={`${item.key}-mega-menu`}
          className={`${navLinkClass(item.path)} ${
            isOpen ? "text-amber-600 dark:text-amber-400" : ""
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />

          <span>{item.label}</span>

          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div
            id={`${item.key}-mega-menu`}
            className={`absolute left-0 top-full z-50 mt-2 rounded-2xl border border-border bg-card p-4 shadow-2xl dark:border-amber-500/20 dark:bg-[#071A3D] ${
              item.key === "solutions"
                ? "w-[min(440px,calc(100vw-2rem))]"
                : "w-[min(620px,calc(100vw-2rem))]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-border/60 pb-3">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {renderIcon(item.icon, "h-4 w-4")}
                {item.label}
              </span>

              <Link
                to={item.path}
                onClick={closeMenus}
                className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {renderMegaMenu(item.key)}
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/95 shadow-lg backdrop-blur-md dark:border-amber-500/20 dark:bg-[#071A3D]/95"
          : "border-border/40 bg-background/85 backdrop-blur-sm dark:border-amber-500/10 dark:bg-[#071A3D]/80"
      }`}
      aria-label="ADYANTA Technologies main website header"
    >
      {/* Desktop contact bar */}
      <div className="hidden border-b border-border/40 bg-muted/40 px-4 py-1.5 text-xs text-muted-foreground dark:border-slate-800 dark:bg-black/30 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex items-center gap-2 font-medium text-foreground">
              <span
                className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-amber-500"
                aria-hidden="true"
              />

              <strong className="text-amber-600 dark:text-amber-400">
                ADYANTA:
              </strong>

              <span>{COMPANY_INFO.tagline}</span>
            </span>

            <span className="hidden items-center gap-1.5 xl:flex">
              <MapPin
                className="h-3.5 w-3.5 text-amber-500"
                aria-hidden="true"
              />
              <span>{COMPANY_ADDRESS}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={getPhoneHref(COMPANY_INFO.phone)}
              onClick={handlePhoneClick}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 hover:bg-muted hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              aria-label={`Call ADYANTA at ${COMPANY_INFO.phone}`}
            >
              <Phone className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 font-semibold text-emerald-600 hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
              aria-label="Contact ADYANTA on WhatsApp"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>

            <Link
              to="/admin/login"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 hover:bg-muted hover:text-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <CircleUserRound className="h-3.5 w-3.5" aria-hidden="true" />
              Admin CMS
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex min-h-[72px] items-center justify-between gap-3 sm:min-h-[80px]">
          <Link
            to="/"
            onClick={closeMenus}
            className="group flex min-w-0 shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label="ADYANTA Technologies home"
          >
            <img
              src={COMPANY_INFO.logoUrl}
              alt="ADYANTA Technologies logo"
              width={56}
              height={56}
              decoding="async"
              fetchPriority="high"
              className="h-12 w-12 shrink-0 rounded object-contain transition-transform group-hover:scale-105 sm:h-14 sm:w-14"
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />

            <span className="flex min-w-0 flex-col">
              <span className="font-display text-lg font-bold leading-none tracking-wider text-foreground dark:text-white sm:text-2xl">
                ADYANTA
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 sm:text-[11px]">
                Technologies Pvt. Ltd.
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-0.5 text-sm font-medium xl:flex"
            aria-label="Primary navigation"
          >
            {PRIMARY_LINKS.slice(0, 2).map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={navLinkClass(item.path)}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}

            {DROPDOWN_LINKS.map(renderDropdown)}

            {PRIMARY_LINKS.slice(2).map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={navLinkClass(item.path)}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              aria-label="WhatsApp ADYANTA Technologies"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </a>

            <Button
              asChild
              className="min-h-10 bg-amber-500 px-4 font-bold text-[#071A3D] shadow-md shadow-amber-500/20 hover:bg-amber-600"
            >
              <Link to="/get-a-quote">
                <Quote className="h-4 w-4" aria-hidden="true" />
                Get Quote
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Mobile / tablet actions */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((open) => !open);
                setActiveMegaMenu(null);
              }}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background px-4 pb-6 pt-3 dark:border-amber-500/20 dark:bg-[#071A3D] xl:hidden"
        >
          <nav aria-label="Mobile primary navigation" className="space-y-1">
            {PRIMARY_LINKS.slice(0, 2).map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenus}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={mobileLinkClass(item.path)}
                >
                  <Icon className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  {item.label === "About" ? "About ADYANTA" : item.label}
                </Link>
              );
            })}

            {DROPDOWN_LINKS.map((item) => {
              const Icon = item.icon;
              const isOpen = activeMegaMenu === item.key;

              return (
                <div key={item.key}>
                  <button
                    type="button"
                    onClick={() => toggleMegaMenu(item.key)}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-${item.key}-submenu`}
                    className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                      isActive(item.path)
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-amber-500" aria-hidden="true" />
                      {item.label}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`mobile-${item.key}-submenu`}
                      className="ml-4 space-y-1 border-l border-amber-500/30 py-2 pl-3"
                    >
                      <Link
                        to={item.path}
                        onClick={closeMenus}
                        className="block rounded-md px-3 py-2 text-xs font-bold text-amber-600 hover:bg-muted dark:text-amber-400"
                      >
                        View all {item.label}
                      </Link>

                      {item.key === "services" &&
                        CORE_SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            onClick={closeMenus}
                            className="block rounded-md px-3 py-2 text-xs text-foreground hover:bg-muted"
                          >
                            {service.title}
                          </Link>
                        ))}

                      {item.key === "solutions" &&
                        CORE_SOLUTIONS.map((solution) => (
                          <Link
                            key={solution.id}
                            to={`/solutions/${solution.slug}`}
                            onClick={closeMenus}
                            className="block rounded-md px-3 py-2 text-xs text-foreground hover:bg-muted"
                          >
                            {solution.title}
                          </Link>
                        ))}

                      {item.key === "industries" &&
                        CORE_INDUSTRIES.map((industry) => (
                          <Link
                            key={industry.id}
                            to={`/industries/${industry.slug}`}
                            onClick={closeMenus}
                            className="block rounded-md px-3 py-2 text-xs text-foreground hover:bg-muted"
                          >
                            {industry.name}
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}

            {PRIMARY_LINKS.slice(2).map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenus}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={mobileLinkClass(item.path)}
                >
                  <Icon className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 border-t border-border/60 pt-4">
            <Button
              asChild
              className="min-h-11 w-full bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600"
            >
              <Link to="/get-a-quote" onClick={closeMenus}>
                <Quote className="h-4 w-4" aria-hidden="true" />
                Request a Project Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Connect on WhatsApp
            </a>

            <a
              href={getPhoneHref(COMPANY_INFO.phone)}
              onClick={handlePhoneClick}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <Phone className="h-4 w-4 text-amber-500" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>

            <Link
              to="/admin/login"
              onClick={closeMenus}
              className="flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <CircleUserRound className="h-4 w-4" aria-hidden="true" />
              Admin CMS Login
            </Link>
          </div>

          <address className="flex items-start justify-center gap-2 pt-5 text-center text-xs not-italic leading-relaxed text-muted-foreground">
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

export default Header;