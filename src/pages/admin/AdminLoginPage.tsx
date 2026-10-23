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
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { signInWithUsername, user, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* =====================================================
     REDIRECT AUTHENTICATED USERS
  ===================================================== */

  useEffect(() => {
    if (loading || isSubmitting || !user) {
      return;
    }

    navigate('/admin/dashboard', { replace: true });
  }, [user, loading, isSubmitting, navigate]);

  /* =====================================================
     SEO: KEEP LOGIN PAGE OUT OF SEARCH RESULTS
  ===================================================== */

  useEffect(() => {
    const existingRobots = document.querySelector(
      'meta[name="robots"]',
    ) as HTMLMetaElement | null;

    const robotsMeta =
      existingRobots ?? document.createElement('meta');

    const previousContent = robotsMeta.content;

    robotsMeta.name = 'robots';
    robotsMeta.content = 'noindex, nofollow, noarchive, nosnippet';

    if (!existingRobots) {
      document.head.appendChild(robotsMeta);
    }

    return () => {
      if (!existingRobots) {
        robotsMeta.remove();
      } else {
        existingRobots.content = previousContent;
      }
    };
  }, []);

  /* =====================================================
     LOGIN HANDLER
  ===================================================== */

  const handleLogin = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    if (isSubmitting || loading) {
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    /* Validate required fields */

    if (!normalizedEmail || !password) {
      toast.error('Please enter your email and password.');
      return;
    }

    /* Validate email format */

    const emailIsValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!emailIsValid) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await signInWithUsername(
        normalizedEmail,
        password,
      );

      if (error) {
        toast.error(
          error.message || 'Login failed. Please try again.',
        );
        return;
      }

      toast.success('Login successful.');

      /*
       * Keep the existing application route.
       * AuthContext is responsible for updating the user
       * and authentication state.
       */
      navigate('/admin/dashboard', { replace: true });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to sign in. Please try again.';

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =====================================================
     FORM STATE
  ===================================================== */

  const busy = loading || isSubmitting;

  /* =====================================================
     UI
  ===================================================== */

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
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
          {/* Header */}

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

          {/* Access notice */}

          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-[11px] leading-5 text-muted-foreground">
            <span className="font-semibold text-foreground">
              Authorized users only.
            </span>{' '}
            Use your assigned administrative credentials to continue.
          </div>

          {/* Login form */}

          <form
            onSubmit={handleLogin}
            className="space-y-5"
            noValidate
          >
            {/* Email */}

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
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                  className="h-11 pl-9 pr-3 text-sm focus-visible:ring-amber-500"
                  aria-required="true"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  disabled={busy}
                />
              </div>
            </div>

            {/* Password */}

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
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="h-11 pl-9 pr-11 text-sm focus-visible:ring-amber-500"
                  aria-required="true"
                  required
                  disabled={busy}
                />

                {/* Password visibility toggle */}

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                  disabled={busy}
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  aria-pressed={showPassword}
                  title={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword ? (
                    <EyeOff
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  ) : (
                    <Eye
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}

            <Button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? 'Authenticating...'
                : loading
                  ? 'Checking session...'
                  : 'Login'}

              {!busy && (
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              )}
            </Button>
          </form>

          {/* Footer */}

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

export default AdminLoginPage;