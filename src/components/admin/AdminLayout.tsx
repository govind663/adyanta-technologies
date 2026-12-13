
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  Link,
  NavLink,
  useLocation,
  matchPath,
} from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  FileText,
  Bot,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { storageService } from '@/services/storageService';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

/* =========================================================
   TYPES
========================================================= */

interface AdminLayoutProps {
  children: ReactNode;
}

interface NavItem {
  title: string;
  path: string;
  description: string;
  icon: typeof LayoutDashboard;
}

interface AdminAuthDisplay {
  name?: string;
  role?: string;
  email?: string;
}

/* =========================================================
   ADYANTA ADMIN NAVIGATION

   Visitor Analytics has been hidden from the sidebar.
   Keep these paths aligned with src/routes.tsx.
========================================================= */

const NAV_ITEMS: NavItem[] = [
  {
    title: 'Dashboard & Intelligence',
    path: '/admin/dashboard',
    description: 'Business overview and KPIs',
    icon: LayoutDashboard,
  },
  {
    title: 'Lead Management (CRM)',
    path: '/admin/leads',
    description: 'Manage enquiries and pipeline',
    icon: Users,
  },
  {
    title: 'Content CMS Manager',
    path: '/admin/content',
    description: 'Manage website content',
    icon: FileText,
  },
  {
    title: 'Chatbot Knowledge Base',
    path: '/admin/chatbot-kb',
    description: 'Manage verified AI knowledge',
    icon: Bot,
  },
  {
    title: 'SEO & Portal Settings',
    path: '/admin/settings',
    description: 'Configure corporate settings',
    icon: Settings,
  },
];

const LOGIN_PATH = '/admin/login';

/* =========================================================
   HELPERS
========================================================= */

function getInitials(name?: string): string {
  const normalized = name?.trim();

  if (!normalized) return 'AD';

  return normalized
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

/** Profile values are display-only; server-side authorization is required. */
function readAdminDisplay(): AdminAuthDisplay | null {
  try {
    const result: unknown = storageService.getAdminAuth();

    if (
      typeof result !== 'object' ||
      result === null ||
      Array.isArray(result)
    ) {
      return null;
    }

    const value = result as Record<string, unknown>;

    return {
      name: typeof value.name === 'string' ? value.name : undefined,
      role: typeof value.role === 'string' ? value.role : undefined,
      email: typeof value.email === 'string' ? value.email : undefined,
    };
  } catch {
    return null;
  }
}

function isRouteActive(path: string, pathname: string): boolean {
  return (
    pathname === path ||
    Boolean(
      matchPath(
        {
          path: `${path}/*`,
          end: true,
        },
        pathname,
      ),
    )
  );
}

/* =========================================================
   ADMIN LAYOUT
========================================================= */

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const location = useLocation();
  const { signOut } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Refresh the UI profile after navigating between admin pages.
  const auth = useMemo(
    () => readAdminDisplay(),
    [location.pathname],
  );

  const operatorName = auth?.name?.trim() || 'Administrator';
  const operatorRole = auth?.role?.trim() || 'Admin';
  const operatorEmail = auth?.email?.trim() || '';

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((open) => !open);
  }, []);

  /* Close mobile menu after route navigation. */
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  /* Escape closes the mobile menu. */
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  /* Lock background scrolling while mobile menu is open. */
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  /*
   * Use AuthContext's canonical signOut flow.
   * AuthContext handles navigation to the admin login page.
   */
  const handleLogout = useCallback(async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setMobileMenuOpen(false);

    try {
      await signOut();
    } catch (error) {
      console.error('Admin logout failed:', error);

      toast.error('Unable to sign out. Please try again.');

      setIsLoggingOut(false);
    }
  }, [isLoggingOut, signOut]);

  /* =====================================================
     NAVIGATION ITEMS
  ===================================================== */

  const renderNavItems = (mobile = false) =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;

      const active = isRouteActive(
        item.path,
        location.pathname,
      );

      const showLabels = mobile || !sidebarCollapsed;

      return (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={mobile ? closeMobileMenu : undefined}
          aria-current={active ? 'page' : undefined}
          title={
            !mobile && sidebarCollapsed
              ? item.title
              : undefined
          }
          className={[
            'group relative flex items-center rounded-xl transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]',
            !showLabels
              ? 'justify-center px-2 py-3.5'
              : 'gap-3 px-3 py-3',
            active
              ? 'bg-gradient-to-r from-amber-300 to-yellow-400 text-[#071A3D] shadow-lg shadow-black/10'
              : 'text-slate-300 hover:bg-white/10 hover:text-white',
          ].join(' ')}
        >
          <Icon
            className={[
              'h-[18px] w-[18px] shrink-0 transition-colors',
              active
                ? 'text-[#071A3D]'
                : 'text-slate-400 group-hover:text-amber-200',
            ].join(' ')}
            aria-hidden="true"
          />

          {showLabels && (
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold leading-5">
                {item.title}
              </span>

              <span
                className={[
                  'mt-0.5 block text-[10px] leading-4',
                  active
                    ? 'text-[#071A3D]/70'
                    : 'text-slate-400 group-hover:text-slate-300',
                ].join(' ')}
              >
                {item.description}
              </span>
            </span>
          )}

          {active && showLabels && (
            <ChevronRight
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          )}
        </NavLink>
      );
    });

  /* =====================================================
     OPERATOR PROFILE
  ===================================================== */

  const renderOperatorProfile = (mobile = false) => (
    <div
      className={[
        'border-b border-white/10 bg-white/[0.04]',
        mobile
          ? 'mb-5 rounded-2xl border p-3'
          : sidebarCollapsed
            ? 'px-2 py-4'
            : 'px-4 py-4',
      ].join(' ')}
    >
      <div
        className={[
          'flex items-center',
          !mobile && sidebarCollapsed
            ? 'justify-center'
            : 'gap-3',
        ].join(' ')}
      >
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/25 bg-gradient-to-br from-amber-300/20 to-white/5 text-xs font-bold text-amber-200"
          title={operatorName}
          aria-label={`Signed-in user: ${operatorName}`}
        >
          {getInitials(operatorName)}
        </div>

        {(mobile || !sidebarCollapsed) && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {operatorName}
            </p>

            <p className="mt-1 flex items-center gap-1 text-[10px] font-medium text-slate-300">
              <ShieldCheck
                className="h-3 w-3 text-amber-300"
                aria-hidden="true"
              />

              {operatorRole}
            </p>

            {operatorEmail && (
              <p className="mt-1 truncate text-[10px] text-slate-400">
                {operatorEmail}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );

  /* =====================================================
     PUBLIC WEBSITE BUTTON
  ===================================================== */

  const renderPublicSiteButton = (mobile = false) => (
    <Button
      asChild
      variant="outline"
      size="sm"
      className={[
        'border-white/15 bg-white/[0.04] text-slate-200 hover:border-amber-300/40 hover:bg-white/10 hover:text-white',
        mobile
          ? 'w-full justify-start text-xs'
          : 'w-full text-xs',
        !mobile && sidebarCollapsed
          ? 'justify-center px-2'
          : 'justify-start',
      ].join(' ')}
    >
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={mobile ? closeMobileMenu : undefined}
        aria-label="Open public website in a new tab"
        title={
          !mobile && sidebarCollapsed
            ? 'Public website'
            : undefined
        }
      >
        <ExternalLink
          className={
            !mobile && sidebarCollapsed
              ? 'h-4 w-4'
              : 'mr-2 h-3.5 w-3.5'
          }
          aria-hidden="true"
        />

        {(mobile || !sidebarCollapsed) &&
          'View Public Website'}
      </a>
    </Button>
  );

  /* =====================================================
     LOGOUT BUTTON
  ===================================================== */

  const renderLogoutButton = (mobile = false) => (
    <Button
      type="button"
      onClick={() => void handleLogout()}
      disabled={isLoggingOut}
      variant="ghost"
      size="sm"
      className={[
        'w-full text-xs text-rose-300 hover:bg-rose-500/10 hover:text-rose-200',
        mobile
          ? 'justify-start'
          : sidebarCollapsed
            ? 'justify-center px-2'
            : 'justify-start',
      ].join(' ')}
      title={
        !mobile && sidebarCollapsed
          ? 'Terminate Session'
          : undefined
      }
      aria-label="Terminate admin session"
    >
      <LogOut
        className={
          !mobile && sidebarCollapsed
            ? 'h-4 w-4'
            : 'mr-2 h-3.5 w-3.5'
        }
        aria-hidden="true"
      />

      {(mobile || !sidebarCollapsed) &&
        (isLoggingOut
          ? 'Logging out…'
          : 'Terminate Session')}
    </Button>
  );

  /* =====================================================
     MAIN RENDER
  ===================================================== */

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F5F9] md:flex-row">

      {/* =================================================
          DESKTOP SIDEBAR
      ================================================= */}

      <aside
        className={[
          'sticky top-0 hidden h-screen shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-gradient-to-b from-[#071A3D] via-[#0B2149] to-[#06142C] shadow-xl shadow-[#071A3D]/10 transition-[width] duration-200 md:flex',
          sidebarCollapsed ? 'w-[78px]' : 'w-72',
        ].join(' ')}
      >
        {/* Brand */}

        <div
          className={[
            'flex min-h-[82px] items-center border-b border-white/10',
            sidebarCollapsed
              ? 'justify-center px-3'
              : 'justify-between px-5',
          ].join(' ')}
        >
          <Link
            to="/admin/dashboard"
            className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            aria-label="ADYANTA Admin Dashboard"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/30 bg-gradient-to-br from-amber-300 to-yellow-500 text-sm font-black tracking-wide text-[#071A3D] shadow-lg shadow-black/15">
              A
            </span>

            {!sidebarCollapsed && (
              <span className="min-w-0">
                <span className="block font-display text-sm font-extrabold tracking-[0.12em] text-white">
                  ADYANTA
                </span>

                <span className="mt-1 block text-[10px] font-medium text-slate-400">
                  Admin Control Center
                </span>
              </span>
            )}
          </Link>
        </div>

        {renderOperatorProfile()}

        {/* Navigation */}

        <nav
          aria-label="Admin navigation"
          className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4"
        >
          {!sidebarCollapsed && (
            <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Workspace
            </p>
          )}

          {renderNavItems()}
        </nav>

        {/* Sidebar controls */}

        <div className="space-y-2 border-t border-white/10 p-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={[
              'w-full text-xs text-slate-300 hover:bg-white/10 hover:text-white',
              sidebarCollapsed
                ? 'justify-center px-2'
                : 'justify-start',
            ].join(' ')}
            onClick={() =>
              setSidebarCollapsed((collapsed) => !collapsed)
            }
            aria-label={
              sidebarCollapsed
                ? 'Expand sidebar'
                : 'Collapse sidebar'
            }
            title={
              sidebarCollapsed
                ? 'Expand sidebar'
                : 'Collapse sidebar'
            }
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen
                className="h-4 w-4"
                aria-hidden="true"
              />
            ) : (
              <>
                <PanelLeftClose
                  className="mr-2 h-4 w-4"
                  aria-hidden="true"
                />
                Collapse sidebar
              </>
            )}
          </Button>

          {renderPublicSiteButton()}

          {renderLogoutButton()}

          {!sidebarCollapsed && (
            <p className="px-2 pt-2 text-center text-[9px] tracking-wide text-slate-500">
              BUILD SMARTER. GROW FASTER.
            </p>
          )}
        </div>
      </aside>

      {/* =================================================
          MOBILE HEADER
      ================================================= */}

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#071A3D]/10 bg-[#071A3D] px-4 py-3 shadow-md md:hidden">
        <Link
          to="/admin/dashboard"
          onClick={closeMobileMenu}
          className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          aria-label="ADYANTA Admin Dashboard"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-yellow-500 text-xs font-black text-[#071A3D]">
            A
          </span>

          <span>
            <span className="block font-display text-sm font-extrabold tracking-[0.12em] text-white">
              ADYANTA
            </span>

            <span className="block text-[10px] text-slate-300">
              Admin Control Center
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={toggleMobileMenu}
          className="rounded-xl border border-white/15 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          aria-label={
            mobileMenuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="admin-mobile-navigation"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* =================================================
          MOBILE NAVIGATION OVERLAY
      ================================================= */}

      {mobileMenuOpen && (
        <div
          id="admin-mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-[61px] z-30 overflow-y-auto border-t border-white/10 bg-gradient-to-b from-[#071A3D] to-[#06142C] p-4 shadow-2xl md:hidden"
        >
          {renderOperatorProfile(true)}

          <nav
            aria-label="Mobile admin navigation"
            className="space-y-1.5"
          >
            {renderNavItems(true)}
          </nav>

          <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
            {renderPublicSiteButton(true)}

            {renderLogoutButton(true)}
          </div>

          <p className="mt-5 text-center text-[9px] tracking-wide text-slate-500">
            BUILD SMARTER. GROW FASTER.
          </p>
        </div>
      )}

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main
        id="admin-main-content"
        className="min-w-0 flex-1 overflow-x-hidden p-3 sm:p-5 lg:p-7"
      >
        <div className="mx-auto w-full max-w-[1700px]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
