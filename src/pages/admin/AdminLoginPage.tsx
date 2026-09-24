import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SeoHead } from '@/components/common/SeoHead';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@adyanta.com');
  const [password, setPassword] = useState('admin123');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      storageService.setAdminAuth({
        email,
        name: email.includes('admin') ? 'Senior Administrator' : 'Sales Operations Manager',
        role: email.includes('admin') ? 'Super Admin' : 'Sales Lead',
      });
      toast.success('Admin session authenticated successfully.');
      navigate('/admin/dashboard');
    } else {
      toast.error('Please enter email and password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <SeoHead
        title="Admin Portal Authentication | ADYANTA Technologies"
        description="Restricted executive and operations management login for ADYANTA Technologies."
        canonicalPath="/admin/login"
      />

      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center mx-auto border border-accent/40 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-accent" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            ADYANTA Management Portal
          </h1>
          <p className="text-xs text-muted-foreground">
            Administrative CMS, CRM Lead Pipeline & Visitor Intelligence
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium text-foreground mb-1">Corporate Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 h-10 text-xs"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-foreground mb-1">Passphrase</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 h-10 text-xs"
                required
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-muted/50 border border-border/60 text-[11px] text-muted-foreground space-y-1">
            <span className="font-semibold text-foreground block">Quick Access Credentials:</span>
            <div>Admin: <code className="text-accent">admin@adyanta.com</code> / <code className="text-accent">admin123</code></div>
            <div>Sales: <code className="text-accent">sales@adyanta.com</code> / <code className="text-accent">admin123</code></div>
          </div>

          <Button type="submit" className="w-full bg-primary text-primary-foreground h-10 font-semibold text-xs">
            Authenticate Session <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </form>
      </div>
    </div>
  );
};
