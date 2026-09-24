import React, { useState } from 'react';
import {
  Settings,
  Save,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { COMPANY_INFO } from '@/data/mockData';
import { toast } from 'sonner';

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState({
    name: COMPANY_INFO.name,
    tagline: COMPANY_INFO.tagline,
    phone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    location: COMPANY_INFO.location,
    hours: COMPANY_INFO.hours,
    whatsappUrl: COMPANY_INFO.whatsappUrl,
    metaTitleTemplate: '%s | ADYANTA Technologies Pvt. Ltd.',
    defaultDescription:
      'Official corporate portal of ADYANTA Technologies Pvt. Ltd. (Kamothe, Navi Mumbai). E-Governance, custom software, AI, and enterprise architectures.',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Corporate configuration and SEO schema rules updated.');
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            System & Corporate Parameters
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage global contact coordinates, WhatsApp redirection links, and structured SEO default templates.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Corporate Identity */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Corporate Identity & Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-medium text-foreground mb-1">Company Name</label>
                <Input
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">Tagline</label>
                <Input
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">Telephone Contact</label>
                <Input
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">Corporate Email</label>
                <Input
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-medium text-foreground mb-1">Registered Address</label>
                <Input
                  value={settings.location}
                  onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">Official Operating Hours</label>
                <Input
                  value={settings.hours}
                  onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">WhatsApp Chat Endpoint URL</label>
                <Input
                  value={settings.whatsappUrl}
                  onChange={(e) => setSettings({ ...settings, whatsappUrl: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* SEO Defaults */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent" />
              SEO & Structured Schema Defaults
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-foreground mb-1">Meta Title Pattern</label>
                <Input
                  value={settings.metaTitleTemplate}
                  onChange={(e) => setSettings({ ...settings, metaTitleTemplate: e.target.value })}
                />
              </div>

              <div>
                <label className="block font-medium text-foreground mb-1">Default Meta Description</label>
                <Textarea
                  rows={3}
                  value={settings.defaultDescription}
                  onChange={(e) => setSettings({ ...settings, defaultDescription: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" className="bg-primary text-primary-foreground font-semibold">
              <Save className="w-4 h-4 mr-1.5" />
              Save Global Configuration
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};
