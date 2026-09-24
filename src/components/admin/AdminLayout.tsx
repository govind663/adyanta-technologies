import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  Bot,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
  Database,
  BarChart2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const auth = storageService.getAdminAuth();

  const handleLogout = () => {
    storageService.clearAdminAuth();
    toast.info('Logged out of admin session.');
    navigate('/admin/login');
  };

  const navItems = [
    { title: 'Dashboard & Intelligence', path: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Lead Management (CRM)', path: '/admin/leads', icon: Users },
    { title: 'Content CMS Manager', path: '/admin/content', icon: FileText },
    { title: 'Chatbot Knowledge Base', path: '/admin/chatbot-kb', icon: Bot },
    { title: 'SEO & Portal Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-muted/20">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border shrink-0">
        <div className="p-5 border-b border-border/80 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display font-bold text-sm tracking-wide text-foreground">
              ADYANTA
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-semibold">
              Admin CMS
            </span>
          </Link>
        </div>

        {/* Current Operator */}
        <div className="px-5 py-4 border-b border-border/60 bg-muted/30">
          <p className="text-xs font-semibold text-foreground truncate">
            {auth.name}
          </p>
          <p className="text-[10px] text-accent font-medium">
            Role: {auth.role}
          </p>
        </div>

        {/* Nav Links */}
        <nav className="p-3 flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border/80 space-y-2">
          <Button asChild variant="outline" size="sm" className="w-full justify-start text-xs">
            <Link to="/" target="_blank">
              <ExternalLink className="w-3.5 h-3.5 mr-2" />
              View Public Website
            </Link>
          </Button>

          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-xs text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-3.5 h-3.5 mr-2" />
            Terminate Session
          </Button>
        </div>
      </aside>

      {/* Mobile Header Bar */}
      <div className="md:hidden bg-card border-b border-border p-4 flex items-center justify-between">
        <span className="font-display font-bold text-sm text-foreground">
          ADYANTA Admin
        </span>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-foreground"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-b border-border p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2 rounded text-xs font-medium text-foreground hover:bg-muted"
              >
                <Icon className="w-4 h-4 text-accent" />
                {item.title}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-border flex justify-between">
            <Link to="/" className="text-xs text-accent">Visit Public Website</Link>
            <button onClick={handleLogout} className="text-xs text-destructive">Logout</button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
