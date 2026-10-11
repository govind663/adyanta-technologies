import {
  useMemo,
  useState,
  type FC,
  type FormEvent,
} from 'react';
import {
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

type SettingsState = {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  location: string;
  hours: string;
  whatsappUrl: string;
  metaTitleTemplate: string;
  defaultDescription: string;
};

const DEFAULT_SETTINGS: SettingsState = {
  name: COMPANY_INFO.name,
  tagline: COMPANY_INFO.tagline,
  phone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
  location: COMPANY_INFO.location,
  hours: COMPANY_INFO.hours,
  whatsappUrl: COMPANY_INFO.whatsappUrl,
  metaTitleTemplate:
    '%s | ADYANTA Technologies Pvt. Ltd.',
  defaultDescription:
    'Official corporate portal of ADYANTA Technologies Pvt. Ltd. in Kamothe, Navi Mumbai. Explore custom software, enterprise systems, AI automation, cloud, cybersecurity and digital transformation services.',
};

function normalize(value: unknown): string {
  return String(value ?? '').trim();
}

function isValidEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value);
}

function isValidPhone(value: string): boolean {
  return /^[+0-9()\-\s]{7,20}$/.test(
    value,
  );
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      url.protocol === 'http:' ||
      url.protocol === 'https:'
    );
  } catch {
    return false;
  }
}

export const AdminSettingsPage: FC = () => {
  const [settings, setSettings] =
    useState<SettingsState>(() => {
      const stored =
        storageService.getCompanySettings();

      return {
        name:
          normalize(stored.name) ||
          DEFAULT_SETTINGS.name,
        tagline:
          normalize(stored.tagline) ||
          DEFAULT_SETTINGS.tagline,
        phone:
          normalize(stored.phone) ||
          DEFAULT_SETTINGS.phone,
        email:
          normalize(stored.email) ||
          DEFAULT_SETTINGS.email,
        location:
          normalize(stored.location) ||
          DEFAULT_SETTINGS.location,
        hours:
          normalize(stored.hours) ||
          DEFAULT_SETTINGS.hours,
        whatsappUrl:
          normalize(stored.whatsappUrl) ||
          DEFAULT_SETTINGS.whatsappUrl,
        metaTitleTemplate:
          DEFAULT_SETTINGS.metaTitleTemplate,
        defaultDescription:
          DEFAULT_SETTINGS.defaultDescription,
      };
    });

  const [isSaving, setIsSaving] =
    useState(false);

  const [lastSaved, setLastSaved] =
    useState<Date | null>(null);

  const hasChanges = useMemo(() => {
    return (
      settings.name !==
        DEFAULT_SETTINGS.name ||
      settings.tagline !==
        DEFAULT_SETTINGS.tagline ||
      settings.phone !==
        DEFAULT_SETTINGS.phone ||
      settings.email !==
        DEFAULT_SETTINGS.email ||
      settings.location !==
        DEFAULT_SETTINGS.location ||
      settings.hours !==
        DEFAULT_SETTINGS.hours ||
      settings.whatsappUrl !==
        DEFAULT_SETTINGS.whatsappUrl ||
      settings.metaTitleTemplate !==
        DEFAULT_SETTINGS.metaTitleTemplate ||
      settings.defaultDescription !==
        DEFAULT_SETTINGS.defaultDescription
    );
  }, [settings]);

  const updateField = (
    field: keyof SettingsState,
    value: string,
  ) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const validateSettings = (): boolean => {
    const name = normalize(settings.name);
    const tagline = normalize(settings.tagline);
    const phone = normalize(settings.phone);
    const email = normalize(settings.email);
    const location = normalize(settings.location);
    const hours = normalize(settings.hours);
    const whatsappUrl = normalize(
      settings.whatsappUrl,
    );
    const metaTitleTemplate = normalize(
      settings.metaTitleTemplate,
    );
    const defaultDescription = normalize(
      settings.defaultDescription,
    );

    if (!name) {
      toast.error(
        'Company name is required.',
      );
      return false;
    }

    if (name.length < 2) {
      toast.error(
        'Company name must contain at least 2 characters.',
      );
      return false;
    }

    if (!tagline) {
      toast.error(
        'Company tagline is required.',
      );
      return false;
    }

    if (!phone || !isValidPhone(phone)) {
      toast.error(
        'Please enter a valid corporate phone number.',
      );
      return false;
    }

    if (!email || !isValidEmail(email)) {
      toast.error(
        'Please enter a valid corporate email address.',
      );
      return false;
    }

    if (!location) {
      toast.error(
        'Registered business address is required.',
      );
      return false;
    }

    if (!hours) {
      toast.error(
        'Operating hours are required.',
      );
      return false;
    }

    if (
      !whatsappUrl ||
      !isValidUrl(whatsappUrl)
    ) {
      toast.error(
        'Please enter a valid WhatsApp URL.',
      );
      return false;
    }

    if (!metaTitleTemplate) {
      toast.error(
        'Meta title template is required.',
      );
      return false;
    }

    if (!defaultDescription) {
      toast.error(
        'Default meta description is required.',
      );
      return false;
    }

    if (defaultDescription.length > 320) {
      toast.error(
        'Default meta description should not exceed 320 characters.',
      );
      return false;
    }

    return true;
  };

  const handleSave = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!validateSettings()) {
      return;
    }

    setIsSaving(true);

    try {
      const currentSettings =
        storageService.getCompanySettings();

      /*
       * Persist only supported company settings fields.
       * Existing locations and other company configuration
       * remain untouched.
       */
      storageService.setCompanySettings({
        ...currentSettings,
        name: normalize(settings.name),
        tagline: normalize(settings.tagline),
        phone: normalize(settings.phone),
        email: normalize(settings.email),
        location: normalize(
          settings.location,
        ),
        hours: normalize(settings.hours),
        whatsappUrl: normalize(
          settings.whatsappUrl,
        ),
      });

      setLastSaved(new Date());

      toast.success(
        'Corporate configuration saved successfully.',
      );
    } catch {
      toast.error(
        'Unable to save global configuration. Please try again.',
      );
    } finally {
      window.setTimeout(() => {
        setIsSaving(false);
      }, 350);
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setLastSaved(null);

    toast.info(
      'Unsaved changes have been reset to the default configuration.',
    );
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full max-w-5xl space-y-6">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent" />

          <div className="relative flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
                <Settings className="h-7 w-7" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                  Global Configuration
                </p>

                <h1 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  System &amp; Corporate Parameters
                </h1>

                <p className="mt-2 max-w-3xl text-xs leading-6 text-muted-foreground">
                  Manage the public company identity, contact
                  details, WhatsApp destination and default SEO
                  configuration used across the application.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/20 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-[10px] font-medium text-muted-foreground">
                Configuration Center
              </span>
            </div>
          </div>
        </section>

        {/* Status */}
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />

            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground">
                Configuration Status
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Contact and company information is stored through
                the application's company settings layer. Changes
                apply to supported frontend configuration consumers.
              </p>

              {lastSaved && (
                <p className="mt-2 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  Last saved:{' '}
                  {lastSaved.toLocaleString(
                    'en-IN',
                  )}
                </p>
              )}
            </div>
          </div>
        </section>

        <form
          onSubmit={handleSave}
          className="space-y-6"
        >
          {/* Corporate Identity */}
          <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7">
            <div className="flex items-start gap-3 border-b border-border pb-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                <ShieldCheck className="h-5 w-5" />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Corporate Identity
                </p>

                <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                  Company &amp; contact coordinates
                </h2>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  These values represent the primary public-facing
                  business information.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                label="Company Name"
                icon={ShieldCheck}
                required
              >
                <Input
                  value={settings.name}
                  onChange={(event) =>
                    updateField(
                      'name',
                      event.target.value,
                    )
                  }
                  placeholder="ADYANTA Technologies Pvt. Ltd."
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Tagline"
                icon={Globe}
                required
              >
                <Input
                  value={settings.tagline}
                  onChange={(event) =>
                    updateField(
                      'tagline',
                      event.target.value,
                    )
                  }
                  placeholder="FROM ORIGIN TO INFINITY"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Telephone Contact"
                icon={Phone}
                required
              >
                <Input
                  type="tel"
                  value={settings.phone}
                  onChange={(event) =>
                    updateField(
                      'phone',
                      event.target.value,
                    )
                  }
                  placeholder="+91 90047 63926"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Corporate Email"
                icon={Mail}
                required
              >
                <Input
                  type="email"
                  value={settings.email}
                  onChange={(event) =>
                    updateField(
                      'email',
                      event.target.value,
                    )
                  }
                  placeholder="company@example.com"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Registered Business Address"
                icon={MapPin}
                required
                fullWidth
              >
                <Input
                  value={settings.location}
                  onChange={(event) =>
                    updateField(
                      'location',
                      event.target.value,
                    )
                  }
                  placeholder="Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Official Operating Hours"
                icon={Globe}
                required
              >
                <Input
                  value={settings.hours}
                  onChange={(event) =>
                    updateField(
                      'hours',
                      event.target.value,
                    )
                  }
                  placeholder="Monday to Saturday, 09:00 AM to 07:00 PM IST"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="WhatsApp Chat Endpoint"
                icon={Smartphone}
                required
              >
                <Input
                  type="url"
                  value={settings.whatsappUrl}
                  onChange={(event) =>
                    updateField(
                      'whatsappUrl',
                      event.target.value,
                    )
                  }
                  placeholder="https://wa.me/919004763926"
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>
            </div>
          </section>

          {/* SEO */}
          <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7">
            <div className="flex items-start gap-3 border-b border-border pb-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                <Globe className="h-5 w-5" />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  Search Infrastructure
                </p>

                <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                  SEO &amp; Structured Data Defaults
                </h2>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Default templates used where page-specific SEO
                  configuration is not explicitly provided.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <FormField
                label="Meta Title Pattern"
                icon={Globe}
                required
                helper="Use %s where the individual page title should be inserted."
              >
                <Input
                  value={
                    settings.metaTitleTemplate
                  }
                  onChange={(event) =>
                    updateField(
                      'metaTitleTemplate',
                      event.target.value,
                    )
                  }
                  placeholder="%s | ADYANTA Technologies Pvt. Ltd."
                  className="h-11 pl-10 text-sm focus-visible:ring-amber-500"
                  required
                />
              </FormField>

              <FormField
                label="Default Meta Description"
                icon={FileDescriptionIcon}
                required
                helper={`${settings.defaultDescription.length}/320 characters`}
              >
                <Textarea
                  rows={5}
                  value={
                    settings.defaultDescription
                  }
                  onChange={(event) =>
                    updateField(
                      'defaultDescription',
                      event.target.value,
                    )
                  }
                  maxLength={320}
                  placeholder="Default search description for pages without custom metadata..."
                  className="resize-y pl-10 text-sm leading-6 focus-visible:ring-amber-500"
                  required
                />
              </FormField>
            </div>
          </section>

          {/* Governance */}
          <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

              <div>
                <p className="text-xs font-bold text-foreground">
                  Configuration Governance
                </p>

                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  Keep corporate contact information accurate and
                  consistent with approved business records. Avoid
                  adding unsupported claims, rankings, guarantees or
                  fabricated performance metrics to SEO metadata.
                </p>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isSaving || !hasChanges}
              className="inline-flex items-center justify-center gap-2 rounded-md border-amber-500 bg-background px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Changes
            </Button>

            <Button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {isSaving
                ? 'Saving Configuration...'
                : 'Save Global Configuration'}
            </Button>
          </div>
        </form>
      </main>
    </AdminLayout>
  );
};

type FormFieldProps = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  required?: boolean;
  fullWidth?: boolean;
  helper?: string;
  children: React.ReactNode;
};

const FormField: FC<FormFieldProps> = ({
  label,
  icon: Icon,
  required = false,
  fullWidth = false,
  helper,
  children,
}) => {
  return (
    <div
      className={
        fullWidth
          ? 'space-y-2 md:col-span-2'
          : 'space-y-2'
      }
    >
      <div className="flex items-center justify-between gap-3">
        <label className="text-xs font-semibold text-foreground">
          {label}
          {required && (
            <span
              className="ml-1 text-red-500"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>

        {helper && (
          <span className="text-[9px] text-muted-foreground">
            {helper}
          </span>
        )}
      </div>

      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />

        {children}
      </div>
    </div>
  );
};

/*
 * Small icon adapter so FormField can keep a consistent icon API
 * while using a document-description glyph in the SEO section.
 */
const FileDescriptionIcon: FC<{
  className?: string;
}> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="14" y2="17" />
  </svg>
);