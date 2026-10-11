import { useState, useCallback, type ReactNode } from 'react';
import {
  Link,
  useNavigate,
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

interface AdminLayoutProps {
  children: ReactNode;
}

interface NavItem {
  title: string;
  path: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  {
    title: 'Dashboard & Intelligence',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Lead Management (CRM)',
    path: '/admin/leads',
    icon: Users,
  },
  {
    title: 'Content CMS Manager',
    path: '/admin/content',
    icon: FileText,
  },
  {
    title: 'Chatbot Knowledge Base',
    path: '/admin/chatbot-kb',
    icon: Bot,
  },
  {
    title: 'SEO & Portal Settings',
    path: '/admin/settings',
    icon: Settings,
  },
];

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const auth = storageService.getAdminAuth();

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const handleLogout = useCallback(() => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      storageService.clearAdminAuth();
      setMobileMenuOpen(false);
      toast.success('You have been logged out.');
      navigate('/admin/login', { replace: true });
    } catch (error) {
      console.error('Admin logout failed:', error);
      toast.error('Unable to log out. Please try again.');
      setIsLoggingOut(false);
    }
  }, [isLoggingOut, navigate]);

  const isActiveRoute = useCallback(
    (path: string) => {
      return (
        location.pathname === path ||
        Boolean(
          matchPath(
            {
              path: `${path}/*`,
              end: true,
            },
            location.pathname,
          ),
        )
      );
    },
    [location.pathname],
  );

  const renderNavItems = (mobile = false) =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const active = isActiveRoute(item.path);

      return (
        <Link
          key={item.path}
          to={item.path}
          onClick={mobile ? closeMobileMenu : undefined}
          aria-current={active ? 'page' : undefined}
          className={[
            'flex items-center gap-3 rounded-lg px-3.5 py-2.5',
            'text-xs font-medium transition-colors',
            'focus-visible:outline-none focus-visible:ring-2',
            'focus-visible:ring-ring focus-visible:ring-offset-2',
            active
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          ].join(' ')}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.title}</span>
        </Link>
      );
    });

  return (
    <div className="flex min-h-screen flex-col bg-muted/20 md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card md:flex">
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-border/80 p-5">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="ADYANTA home"
          >
            <span className="font-display text-sm font-bold tracking-wide text-foreground">
              ADYANTA
            </span>

            <span className="rounded bg-accent/20 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
              Admin CMS
            </span>
          </Link>
        </div>

        {/* Current Operator */}
        <div className="border-b border-border/60 bg-muted/30 px-5 py-4">
          <p className="truncate text-xs font-semibold text-foreground">
            {auth?.name || 'Administrator'}
          </p>

          <p className="text-[10px] font-medium text-accent">
            Role: {auth?.role || 'Admin'}
          </p>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Admin navigation"
          className="flex-1 space-y-1 p-3"
        >
          {renderNavItems()}
        </nav>

        {/* Footer Actions */}
        <div className="space-y-2 border-t border-border/80 p-4">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-full justify-start text-xs"
          >
            <Link to="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink
                className="mr-2 h-3.5 w-3.5"
                aria-hidden="true"
              />
              View Public Website
            </Link>
          </Button>

          <Button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-xs text-destructive hover:bg-destructive/10"
          >
            <LogOut className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
            {isLoggingOut ? 'Logging out...' : 'Terminate Session'}
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="flex items-center justify-between border-b border-border bg-card p-4 md:hidden">
        <Link
          to="/admin/dashboard"
          onClick={closeMobileMenu}
          className="rounded-sm font-display text-sm font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          ADYANTA Admin
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-md p-2 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="admin-mobile-navigation"
          className="space-y-2 border-b border-border bg-card p-4 md:hidden"
        >
          <nav aria-label="Mobile admin navigation" className="space-y-1">
            {renderNavItems(true)}
          </nav>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-1 text-xs text-accent hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Public Website
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-1 text-xs text-destructive hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;