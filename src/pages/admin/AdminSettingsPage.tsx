import {
  cloneElement,
  isValidElement,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactElement,
  type FC,
  type FormEvent,
  type ReactNode,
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
  Building2,
  Clock3,
  Search,
  Info,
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

const SEO_STORAGE_KEY = 'adyanta_seo_defaults';

const DEFAULT_SETTINGS: SettingsState = {
  name: COMPANY_INFO.name,
  tagline: COMPANY_INFO.tagline,
  phone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
  location: COMPANY_INFO.location,
  hours: COMPANY_INFO.hours,
  whatsappUrl: COMPANY_INFO.whatsappUrl,
  metaTitleTemplate: '%s | ADYANTA Technologies Pvt. Ltd.',
  defaultDescription:
    'Official corporate portal of ADYANTA Technologies Pvt. Ltd. in Kamothe, Navi Mumbai. Explore custom software, enterprise systems, AI automation, cloud, cybersecurity and digital transformation services.',
};

function normalize(value: unknown): string {
  return String(value ?? '').trim();
}

function loadInitialSettings(): SettingsState {
  let storedCompany: ReturnType<typeof storageService.getCompanySettings>;
  try {
    storedCompany = storageService.getCompanySettings();
  } catch {
    storedCompany = {} as ReturnType<typeof storageService.getCompanySettings>;
  }

  let storedSeo: Partial<Pick<SettingsState, 'metaTitleTemplate' | 'defaultDescription'>> = {};
  try {
    const raw = localStorage.getItem(SEO_STORAGE_KEY);
    if (raw) storedSeo = JSON.parse(raw) as typeof storedSeo;
  } catch {
    // Ignore unreadable local SEO preferences and use defaults.
  }

  return {
    name: normalize(storedCompany.name) || DEFAULT_SETTINGS.name,
    tagline: normalize(storedCompany.tagline) || DEFAULT_SETTINGS.tagline,
    phone: normalize(storedCompany.phone) || DEFAULT_SETTINGS.phone,
    email: normalize(storedCompany.email) || DEFAULT_SETTINGS.email,
    location: normalize(storedCompany.location) || DEFAULT_SETTINGS.location,
    hours: normalize(storedCompany.hours) || DEFAULT_SETTINGS.hours,
    whatsappUrl: normalize(storedCompany.whatsappUrl) || DEFAULT_SETTINGS.whatsappUrl,
    metaTitleTemplate: normalize(storedSeo.metaTitleTemplate) || DEFAULT_SETTINGS.metaTitleTemplate,
    defaultDescription: normalize(storedSeo.defaultDescription) || DEFAULT_SETTINGS.defaultDescription,
  };
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string): boolean {
  return /^[+0-9()\-\s]{7,20}$/.test(value);
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function sameSettings(a: SettingsState, b: SettingsState): boolean {
  return (Object.keys(DEFAULT_SETTINGS) as Array<keyof SettingsState>).every(
    (key) => normalize(a[key]) === normalize(b[key]),
  );
}

export const AdminSettingsPage: FC = () => {
  const initialSettings = useMemo(() => loadInitialSettings(), []);
  const initialSettingsRef = useRef<SettingsState>(initialSettings);
  const [settings, setSettings] = useState<SettingsState>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const hasChanges = !sameSettings(settings, initialSettingsRef.current);

  const updateField = useCallback(
    (field: keyof SettingsState, value: string) => {
      setSettings((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const validateSettings = (): boolean => {
    if (normalize(settings.name).length < 2) {
      toast.error('Company name must contain at least 2 characters.');
      return false;
    }
    if (!normalize(settings.tagline)) {
      toast.error('Company tagline is required.');
      return false;
    }
    if (!isValidPhone(normalize(settings.phone))) {
      toast.error('Please enter a valid corporate phone number.');
      return false;
    }
    if (!isValidEmail(normalize(settings.email))) {
      toast.error('Please enter a valid corporate email address.');
      return false;
    }
    if (!normalize(settings.location)) {
      toast.error('Registered business address is required.');
      return false;
    }
    if (!normalize(settings.hours)) {
      toast.error('Operating hours are required.');
      return false;
    }
    if (!isValidUrl(normalize(settings.whatsappUrl))) {
      toast.error('Please enter a valid HTTP or HTTPS WhatsApp URL.');
      return false;
    }
    if (!normalize(settings.metaTitleTemplate)) {
      toast.error('Meta title template is required.');
      return false;
    }
    if (!normalize(settings.defaultDescription)) {
      toast.error('Default meta description is required.');
      return false;
    }
    if (settings.defaultDescription.trim().length > 320) {
      toast.error('Default meta description should not exceed 320 characters.');
      return false;
    }
    return true;
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving || !validateSettings()) return;

    setIsSaving(true);
    try {
      const currentSettings = storageService.getCompanySettings();
      storageService.setCompanySettings({
        ...currentSettings,
        name: normalize(settings.name),
        tagline: normalize(settings.tagline),
        phone: normalize(settings.phone),
        email: normalize(settings.email),
        location: normalize(settings.location),
        hours: normalize(settings.hours),
        whatsappUrl: normalize(settings.whatsappUrl),
      });

      // SEO defaults are persisted as browser-local preferences. This does not
      // by itself publish them to the server or make SEO components consume them.
      try {
        localStorage.setItem(
          SEO_STORAGE_KEY,
          JSON.stringify({
            metaTitleTemplate: normalize(settings.metaTitleTemplate),
            defaultDescription: normalize(settings.defaultDescription),
          }),
        );
      } catch {
        toast.warning('Company settings saved, but SEO preferences could not be saved in this browser.');
      }

      const saved = { ...settings };
      initialSettingsRef.current = saved;
      setSettings(saved);
      setLastSaved(new Date());
      toast.success('Corporate configuration saved successfully.');
    } catch (error) {
      console.error('Failed to save company settings:', error);
      toast.error('Unable to save global configuration. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (isSaving) return;
    const baseline = { ...initialSettingsRef.current };
    setSettings(baseline);
    toast.info('Unsaved changes have been reset.');
  };

  const handleRestoreDefaults = () => {
    if (isSaving) return;
    setSettings({ ...DEFAULT_SETTINGS });
    toast.info('Default values loaded. Save configuration to keep these changes.');
  };

  return (
    <AdminLayout>
      <main className="mx-auto w-full space-y-6 pb-8">
        {/* Brand header */}
        <header className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#071A3D] via-[#102B59] to-[#173D72] p-5 text-white shadow-xl shadow-[#071A3D]/15 sm:p-7 lg:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute right-16 top-10 -z-10 h-32 w-32 rounded-full border border-amber-300/20" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[-90px] left-[38%] -z-10 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-300/10 text-amber-200 shadow-inner sm:h-14 sm:w-14">
                <Settings className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">ADYANTA · GLOBAL CONFIGURATION</p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">System &amp; Corporate Settings</h1>
                <p className="mt-2 max-w-3xl text-xs leading-6 text-blue-100/75">Manage the public company identity, contact coordinates, WhatsApp destination and default SEO preferences in one workspace.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-[10px] text-blue-100/70">
                  <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" /> Configuration center active</span>
                  {lastSaved && <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Saved {lastSaved.toLocaleString('en-IN')}</span>}
                </div>
              </div>
            </div>
            <Button type="button" variant="outline" onClick={handleRestoreDefaults} disabled={isSaving} className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <RotateCcw className="mr-2 h-4 w-4" /> Load defaults
            </Button>
          </div>
        </header>

        {/* Configuration status */}
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-foreground">Configuration status</h2>
                <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${hasChanges ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'}`}>
                  {hasChanges ? 'Unsaved changes' : 'In sync'}
                </span>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Company contact fields are saved using the existing company settings service. SEO defaults below are stored in this browser; server-wide SEO behavior requires your SEO components or backend to read these preferences.</p>
            </div>
          </div>
        </section>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Corporate identity */}
          <SettingsSection
            eyebrow="Corporate identity"
            title="Company & contact coordinates"
            description="Primary public-facing business information used by supported app components."
            icon={Building2}
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField label="Company name" icon={ShieldCheck} required>
                <Input value={settings.name} onChange={(event) => updateField('name', event.target.value)} placeholder="ADYANTA Technologies Pvt. Ltd." maxLength={180} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Tagline" icon={Globe} required>
                <Input value={settings.tagline} onChange={(event) => updateField('tagline', event.target.value)} placeholder="From Origin to Infinity" maxLength={200} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Telephone contact" icon={Phone} required>
                <Input type="tel" value={settings.phone} onChange={(event) => updateField('phone', event.target.value)} placeholder="+91 90047 63926" maxLength={20} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Corporate email" icon={Mail} required>
                <Input type="email" value={settings.email} onChange={(event) => updateField('email', event.target.value)} placeholder="company@example.com" maxLength={254} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Registered business address" icon={MapPin} required fullWidth>
                <Input value={settings.location} onChange={(event) => updateField('location', event.target.value)} placeholder="Office address, city, state, country" maxLength={500} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Official operating hours" icon={Clock3} required>
                <Input value={settings.hours} onChange={(event) => updateField('hours', event.target.value)} placeholder="Monday to Saturday, 09:00 AM to 07:00 PM IST" maxLength={180} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="WhatsApp chat endpoint" icon={Smartphone} required>
                <Input type="url" value={settings.whatsappUrl} onChange={(event) => updateField('whatsappUrl', event.target.value)} placeholder="https://wa.me/919004763926" maxLength={500} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
            </div>
          </SettingsSection>

          {/* SEO defaults */}
          <SettingsSection
            eyebrow="Search infrastructure"
            title="SEO & structured data defaults"
            description="Fallback metadata preferences for pages without page-specific SEO settings."
            icon={Search}
          >
            <div className="space-y-5">
              <FormField label="Meta title pattern" icon={Globe} required helper="Use %s for the individual page title.">
                <Input value={settings.metaTitleTemplate} onChange={(event) => updateField('metaTitleTemplate', event.target.value)} placeholder="%s | ADYANTA Technologies Pvt. Ltd." maxLength={180} className="h-11 pl-10 focus-visible:ring-amber-500" required />
              </FormField>
              <FormField label="Default meta description" icon={Info} required helper={`${settings.defaultDescription.length}/320 characters`}>
                <Textarea value={settings.defaultDescription} onChange={(event) => updateField('defaultDescription', event.target.value)} rows={5} maxLength={320} placeholder="Default search description for pages without custom metadata..." className="resize-y pl-10 pt-3 leading-6 focus-visible:ring-amber-500" required />
              </FormField>
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                  <p className="text-[11px] leading-5 text-muted-foreground">These SEO preferences are saved locally in this browser. They will not automatically update search metadata or production visitors unless the application’s SEO implementation is wired to read them.</p>
                </div>
              </div>
            </div>
          </SettingsSection>

          {/* Governance */}
          <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <p className="text-xs font-bold text-foreground">Configuration governance</p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">Keep contact information accurate and consistent with approved business records. Avoid unsupported claims, fabricated rankings or unverifiable performance metrics in public-facing metadata.</p>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="sticky bottom-3 z-20 flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={handleReset} disabled={isSaving || !hasChanges}>
                <RotateCcw className="mr-2 h-4 w-4" /> Discard changes
              </Button>
            </div>
            <Button type="submit" disabled={isSaving || !hasChanges} className="bg-amber-500 font-semibold text-[#071A3D] hover:bg-amber-600 disabled:opacity-60">
              <Save className="mr-2 h-4 w-4" /> {isSaving ? 'Saving configuration…' : 'Save configuration'}
            </Button>
          </div>
        </form>
      </main>
    </AdminLayout>
  );
};

type FormFieldProps = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  required?: boolean;
  fullWidth?: boolean;
  helper?: string;
  children: ReactNode;
};

const FormField: FC<FormFieldProps> = ({
  label,
  icon: Icon,
  required = false,
  fullWidth = false,
  helper,
  children,
}) => {
  const id = useMemo(() => `settings-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, [label]);

  return (
    <div className={fullWidth ? 'space-y-2 md:col-span-2' : 'space-y-2'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-foreground">
          {label}{required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
        </label>
        {helper && <span className="text-[9px] text-muted-foreground">{helper}</span>}
      </div>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        {isValidElement(children)
          ? cloneElement(children as ReactElement<{ id?: string }>, { id })
          : children}
      </div>
    </div>
  );
};

type SettingsSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
};

const SettingsSection: FC<SettingsSectionProps> = ({ eyebrow, title, description, icon: Icon, children }) => (
  <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-card shadow-md shadow-slate-900/[0.03]">
    <div className="flex items-start gap-3 border-b border-border bg-gradient-to-r from-amber-500/[0.08] via-transparent to-transparent px-5 py-5 sm:px-7">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">{eyebrow}</p>
        <h2 className="mt-1 font-display text-lg font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
      </div>
    </div>
    <div className="p-5 sm:p-7">{children}</div>
  </section>
);

export default AdminSettingsPage;
