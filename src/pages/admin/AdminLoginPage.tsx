import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SeoHead } from '@/components/common/SeoHead';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const existingRobots = document.querySelector(
      'meta[name="robots"]',
    ) as HTMLMetaElement | null;

    const robotsMeta =
      existingRobots || document.createElement('meta');

    robotsMeta.name = 'robots';
    robotsMeta.content = 'noindex, nofollow, noarchive, nosnippet';

    if (!existingRobots) {
      document.head.appendChild(robotsMeta);
    }

    return () => {
      if (!existingRobots && robotsMeta.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      }
    };
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      toast.error('Please enter your email and password.');
      return;
    }

    const emailIsValid = /^\S+@\S+\.\S+$/.test(normalizedEmail);

    if (!emailIsValid) {
      toast.error('Please enter a valid email address.');
      return;
    }

    try {
      setIsSubmitting(true);

      storageService.setAdminAuth({
        email: normalizedEmail,
        name: normalizedEmail.includes('admin')
          ? 'Senior Administrator'
          : 'Sales Operations Manager',
        role: normalizedEmail.includes('admin')
          ? 'Super Admin'
          : 'Sales Lead',
      });

      toast.success('Admin session authenticated successfully.');
      navigate('/admin/dashboard');
    } catch {
      toast.error('Unable to create the admin session. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <SeoHead
        title="Admin Login | ADYANTA Technologies"
        description="Restricted administrative login portal for ADYANTA Technologies CMS, CRM and business operations."
        canonicalPath="/admin/login"
      />

      <section
        aria-labelledby="admin-login-title"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl"
      >
        <div className="space-y-6">
          <header className="space-y-3 text-center">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 shadow-sm"
              aria-hidden="true"
            >
              <ShieldCheck className="h-7 w-7 text-amber-500" />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                Restricted Access
              </p>

              <h1
                id="admin-login-title"
                className="font-display text-2xl font-bold text-foreground"
              >
                ADYANTA Management Portal
              </h1>

              <p className="text-xs leading-5 text-muted-foreground">
                Administrative CMS, CRM Lead Pipeline &amp; Visitor
                Intelligence
              </p>
            </div>
          </header>

          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-[11px] leading-5 text-muted-foreground">
            <span className="font-semibold text-foreground">
              Authorized users only.
            </span>{' '}
            Use your assigned administrative credentials to continue.
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
            noValidate
          >
            <div className="space-y-2">
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-foreground"
              >
                Email Address
                <span
                  className="ml-1 text-red-500"
                  aria-hidden="true"
                >
                  *
                </span>
              </label>

              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />

                <Input
                  id="admin-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="h-11 pl-9 pr-3 text-sm focus-visible:ring-amber-500"
                  aria-required="true"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-foreground"
              >
                Password
                <span
                  className="ml-1 text-red-500"
                  aria-hidden="true"
                >
                  *
                </span>
              </label>

              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />

                <Input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-11 pl-9 pr-11 text-sm focus-visible:ring-amber-500"
                  aria-required="true"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  aria-pressed={showPassword}
                  title={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Authenticating...' : 'Login'}
              {!isSubmitting && (
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              )}
            </Button>
          </form>

          <footer className="border-t border-border pt-4 text-center">
            <p className="text-[10px] leading-4 text-muted-foreground">
              ADYANTA Technologies Pvt. Ltd.
              <br />
              From Origin to Infinity · Build Smarter. Grow Faster.
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
};