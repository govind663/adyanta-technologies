import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  Cpu,
  FolderKanban,
  GalleryHorizontal,
  Globe2,
  Home,
  Info,
  Layers3,
  Mail,
  MapPinned,
  Menu,
  MessageSquare,
  MonitorCog,
  Phone,
  Quote,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import {
  COMPANY_INFO,
  CORE_INDUSTRIES,
  CORE_SERVICES,
  CORE_SOLUTIONS,
} from "@/data/mockData";
import { storageService } from "@/services/storageService";

const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const baseNavLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const mobileNavLinkClass =
  "flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-amber-500/10 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-slate-100 dark:hover:text-amber-400";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<
    "services" | "solutions" | "industries" | "resources" | null
  >(null);

  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMegaMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const closeMenus = () => {
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
  };

  const toggleMegaMenu = (
    menu: "services" | "solutions" | "industries" | "resources",
  ) => {
    setActiveMegaMenu((current) => (current === menu ? null : menu));
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navStateClass = (active: boolean) =>
    active
      ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
      : "text-foreground/75 hover:bg-muted hover:text-foreground dark:text-slate-200 dark:hover:bg-white/10";


  const recordAndCall = () => {
    storageService.recordEvent("Header Phone Click");
    window.location.href = `tel:${COMPANY_INFO.phone.replace(/[^\d+]/g, "")}`;
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/95 shadow-lg shadow-slate-950/5 backdrop-blur-xl dark:border-amber-500/20 dark:bg-[#071A3D]/95"
          : "border-border/50 bg-background/90 backdrop-blur-lg dark:border-amber-500/10 dark:bg-[#071A3D]/90"
      }`}
      aria-label="ADYANTA Technologies main website header"
    >
      <div className="mx-auto grid min-h-[76px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-8 2xl:grid-cols-[230px_minmax(0,1fr)_230px]">
        {/* Brand: left aligned */}
        <Link
          to="/"
          onClick={closeMenus}
          className="group flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#071A3D]"
          aria-label="ADYANTA Technologies home page"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="ADYANTA Technologies logo"
            width={52}
            height={52}
            loading="eager"
            decoding="async"
            className="h-11 w-11 shrink-0 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
            }}
          />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-lg font-extrabold leading-none tracking-[0.12em] text-foreground dark:text-white sm:text-xl">
              ADYANTA
            </span>
            <span className="mt-1 truncate text-[9px] font-bold uppercase tracking-[0.13em] text-amber-600 dark:text-amber-400 sm:text-[10px]">
              Technologies Pvt. Ltd.
            </span>
            <span className="mt-1 hidden text-[9px] font-medium text-muted-foreground sm:block">
              From Origin to Infinity
            </span>
          </span>
        </Link>

        {/* Desktop navigation: centered in its own grid column */}
        <nav
          className="hidden items-center justify-center gap-0.5 2xl:flex"
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`${baseNavLinkClass} ${navStateClass(isActive("/"))}`}
          >
            <Home className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>

          <Link
            to="/about"
            aria-current={isActive("/about") ? "page" : undefined}
            className={`${baseNavLinkClass} ${navStateClass(isActive("/about"))}`}
          >
            <Info className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            About
          </Link>

          {/* Services dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMegaMenu("services")}
              aria-expanded={activeMegaMenu === "services"}
              aria-controls="header-services-menu"
              className={`${baseNavLinkClass} ${navStateClass(isActive("/services") || activeMegaMenu === "services")}`}
            >
              <Code2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Services
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 transition-transform ${activeMegaMenu === "services" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {activeMegaMenu === "services" && (
              <div
                id="header-services-menu"
                className="absolute left-1/2 top-full z-50 mt-3 w-[min(680px,90vw)] -translate-x-1/2 rounded-2xl border border-border bg-background p-5 shadow-2xl shadow-slate-950/15 dark:border-amber-500/20 dark:bg-[#071A3D]"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <MonitorCog className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      Technology & Engineering Services
                    </span>
                  </div>
                  <Link
                    to="/services"
                    onClick={closeMenus}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-bold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    All services <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CORE_SERVICES.slice(0, 10).map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      onClick={closeMenus}
                      className="group flex min-h-[76px] gap-3 rounded-xl p-3 transition-colors hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-foreground group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
                          {service.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[11px] leading-relaxed text-muted-foreground">
                          {service.shortDesc}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Solutions dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMegaMenu("solutions")}
              aria-expanded={activeMegaMenu === "solutions"}
              aria-controls="header-solutions-menu"
              className={`${baseNavLinkClass} ${navStateClass(isActive("/solutions") || activeMegaMenu === "solutions")}`}
            >
              <Layers3 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Solutions
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 transition-transform ${activeMegaMenu === "solutions" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {activeMegaMenu === "solutions" && (
              <div
                id="header-solutions-menu"
                className="absolute left-1/2 top-full z-50 mt-3 w-[min(480px,90vw)] -translate-x-1/2 rounded-2xl border border-border bg-background p-5 shadow-2xl shadow-slate-950/15 dark:border-amber-500/20 dark:bg-[#071A3D]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-3 dark:border-white/10">
                  <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    <Layers3 className="h-4 w-4" aria-hidden="true" />
                    Business Solutions
                  </span>
                  <Link to="/solutions" onClick={closeMenus} className="text-xs font-bold text-foreground hover:text-amber-600">
                    View all <ArrowRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="space-y-1">
                  {CORE_SOLUTIONS.map((solution) => (
                    <Link
                      key={solution.id}
                      to={`/solutions/${solution.slug}`}
                      onClick={closeMenus}
                      className="group flex min-h-16 gap-3 rounded-xl p-3 hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:bg-white/5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs font-bold text-foreground group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
                          {solution.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[11px] leading-relaxed text-muted-foreground">
                          {solution.overview}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMegaMenu("industries")}
              aria-expanded={activeMegaMenu === "industries"}
              aria-controls="header-industries-menu"
              className={`${baseNavLinkClass} ${navStateClass(isActive("/industries") || activeMegaMenu === "industries")}`}
            >
              <Building2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Industries
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 transition-transform ${activeMegaMenu === "industries" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {activeMegaMenu === "industries" && (
              <div
                id="header-industries-menu"
                className="absolute left-1/2 top-full z-50 mt-3 w-[min(560px,90vw)] -translate-x-1/2 rounded-2xl border border-border bg-background p-5 shadow-2xl shadow-slate-950/15 dark:border-amber-500/20 dark:bg-[#071A3D]"
              >
                <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3 dark:border-white/10">
                  <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    Industries We Support
                  </span>
                  <Link to="/industries" onClick={closeMenus} className="text-xs font-bold text-foreground hover:text-amber-600">
                    Industry directory <ArrowRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CORE_INDUSTRIES.slice(0, 8).map((industry) => (
                    <Link
                      key={industry.id}
                      to={`/industries/${industry.slug}`}
                      onClick={closeMenus}
                      className="flex min-h-14 items-start gap-2 rounded-xl p-3 text-xs font-semibold text-foreground hover:bg-muted/80 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-slate-100 dark:hover:bg-white/5 dark:hover:text-amber-300"
                    >
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                      <span>
                        <span className="block">{industry.name}</span>
                        <span className="mt-1 block text-[10px] font-normal text-muted-foreground">
                          {industry.category}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/portfolio"
            aria-current={isActive("/portfolio") ? "page" : undefined}
            className={`${baseNavLinkClass} ${navStateClass(isActive("/portfolio"))}`}
          >
            <FolderKanban className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Portfolio
          </Link>

          {/* Resources dropdown keeps secondary destinations accessible */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMegaMenu("resources")}
              aria-expanded={activeMegaMenu === "resources"}
              aria-controls="header-resources-menu"
              className={`${baseNavLinkClass} ${navStateClass(activeMegaMenu === "resources" || ["/technology", "/insights", "/gallery", "/locations"].some(isActive))}`}
            >
              Resources
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 transition-transform ${activeMegaMenu === "resources" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {activeMegaMenu === "resources" && (
              <div
                id="header-resources-menu"
                className="absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 rounded-2xl border border-border bg-background p-2 shadow-2xl shadow-slate-950/15 dark:border-amber-500/20 dark:bg-[#071A3D]"
              >
                <Link to="/technology" onClick={closeMenus} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-muted dark:hover:bg-white/5">
                  <Cpu className="h-4 w-4 text-amber-500" aria-hidden="true" /> Technology
                </Link>
                <Link to="/insights" onClick={closeMenus} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-muted dark:hover:bg-white/5">
                  <BookOpen className="h-4 w-4 text-amber-500" aria-hidden="true" /> Insights & Articles
                </Link>
                <Link to="/gallery" onClick={closeMenus} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-muted dark:hover:bg-white/5">
                  <GalleryHorizontal className="h-4 w-4 text-amber-500" aria-hidden="true" /> Gallery
                </Link>
                <Link to="/locations" onClick={closeMenus} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-muted dark:hover:bg-white/5">
                  <MapPinned className="h-4 w-4 text-amber-500" aria-hidden="true" /> Locations & Coverage
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`${baseNavLinkClass} ${navStateClass(isActive("/contact"))}`}
          >
            <Mail className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Contact
          </Link>
        </nav>

        {/* Desktop actions: right aligned */}
        <div className="hidden items-center justify-self-end gap-2 2xl:flex">
          <ThemeToggle />
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with ADYANTA Technologies on WhatsApp"
            title="Chat on WhatsApp"
            onClick={() => storageService.recordEvent("Header WhatsApp Click")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </a>
          <Button asChild className="min-h-11 rounded-xl bg-amber-500 px-4 font-bold text-[#071A3D] shadow-md shadow-amber-500/15 hover:bg-amber-400">
            <Link to="/get-a-quote" aria-label="Request a project quote from ADYANTA Technologies">
              <Quote className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Get Quote
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Tablet and mobile actions */}
        <div className="flex items-center justify-self-end gap-2 2xl:hidden">
          <ThemeToggle />
          <Button asChild size="sm" className="min-h-10 rounded-xl bg-amber-500 px-3 font-bold text-[#071A3D] hover:bg-amber-400 sm:px-4">
            <Link to="/get-a-quote" aria-label="Get a project quote">
              <Quote className="h-4 w-4 sm:mr-1.5" aria-hidden="true" />
              <span className="hidden sm:inline">Get Quote</span>
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="header-mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet/mobile navigation panel */}
      {mobileMenuOpen && (
        <div
          id="header-mobile-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-border bg-background shadow-2xl shadow-slate-950/10 dark:border-amber-500/20 dark:bg-[#071A3D] 2xl:hidden"
        >
          <div className="mx-auto max-w-3xl px-4 pb-6 pt-4 sm:px-6">
            <div className="mb-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                From Origin to Infinity
              </p>
              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-300">
                Business technology, software and digital transformation solutions.
              </p>
            </div>

            <nav aria-label="Mobile primary navigation" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              <Link to="/" onClick={closeMenus} aria-current={isActive("/") ? "page" : undefined} className={`${mobileNavLinkClass} ${isActive("/") ? "bg-amber-500/10 text-amber-700 dark:text-amber-300" : ""}`}>
                <Home className="h-4 w-4 text-amber-500" aria-hidden="true" /> Home
              </Link>
              <Link to="/about" onClick={closeMenus} aria-current={isActive("/about") ? "page" : undefined} className={mobileNavLinkClass}>
                <Info className="h-4 w-4 text-amber-500" aria-hidden="true" /> About ADYANTA
              </Link>
              <Link to="/services" onClick={closeMenus} aria-current={isActive("/services") ? "page" : undefined} className={mobileNavLinkClass}>
                <Code2 className="h-4 w-4 text-amber-500" aria-hidden="true" /> Services
              </Link>
              <Link to="/solutions" onClick={closeMenus} aria-current={isActive("/solutions") ? "page" : undefined} className={mobileNavLinkClass}>
                <Layers3 className="h-4 w-4 text-amber-500" aria-hidden="true" /> Business Solutions
              </Link>
              <Link to="/industries" onClick={closeMenus} aria-current={isActive("/industries") ? "page" : undefined} className={mobileNavLinkClass}>
                <Building2 className="h-4 w-4 text-amber-500" aria-hidden="true" /> Industries
              </Link>
              <Link to="/portfolio" onClick={closeMenus} aria-current={isActive("/portfolio") ? "page" : undefined} className={mobileNavLinkClass}>
                <FolderKanban className="h-4 w-4 text-amber-500" aria-hidden="true" /> Portfolio & Projects
              </Link>
              <Link to="/technology" onClick={closeMenus} className={mobileNavLinkClass}>
                <Cpu className="h-4 w-4 text-amber-500" aria-hidden="true" /> Technology
              </Link>
              <Link to="/insights" onClick={closeMenus} className={mobileNavLinkClass}>
                <BookOpen className="h-4 w-4 text-amber-500" aria-hidden="true" /> Insights & Articles
              </Link>
              <Link to="/gallery" onClick={closeMenus} className={mobileNavLinkClass}>
                <GalleryHorizontal className="h-4 w-4 text-amber-500" aria-hidden="true" /> Gallery
              </Link>
              <Link to="/locations" onClick={closeMenus} className={mobileNavLinkClass}>
                <MapPinned className="h-4 w-4 text-amber-500" aria-hidden="true" /> Locations & Coverage
              </Link>
              <Link to="/contact" onClick={closeMenus} aria-current={isActive("/contact") ? "page" : undefined} className={mobileNavLinkClass}>
                <Mail className="h-4 w-4 text-amber-500" aria-hidden="true" /> Contact
              </Link>
            </nav>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button asChild className="min-h-12 rounded-xl bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-400">
                <Link to="/get-a-quote" onClick={closeMenus}>
                  <Quote className="mr-2 h-4 w-4" aria-hidden="true" />
                  Request a Project Quote
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  storageService.recordEvent("Header WhatsApp Click");
                  closeMenus();
                }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={recordAndCall}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:col-span-2 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
              >
                <Phone className="h-4 w-4 text-amber-500" aria-hidden="true" />
                Call ADYANTA: {COMPANY_INFO.phone}
              </button>
            </div>

            <address className="mt-5 flex items-start justify-center gap-2 border-t border-border/70 pt-4 text-center text-xs not-italic leading-relaxed text-muted-foreground dark:border-white/10 dark:text-slate-400">
              <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span>
                <strong className="text-foreground dark:text-slate-200">ADYANTA Technologies Pvt. Ltd.</strong>
                <br />
                {COMPANY_ADDRESS}
                <br />
                {COMPANY_INFO.hours}
              </span>
            </address>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;