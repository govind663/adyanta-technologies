import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  MessageSquare,
  Lock,
  Globe2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
  CORE_SOLUTIONS,
} from '@/data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071A3D] text-slate-200 border-t border-amber-500/20 mt-auto">
      {/* Top Banner with Direct Action */}
      <div className="border-b border-white/10 py-10 px-4 sm:px-6 bg-[#0B2A5B]/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
              Ready to engineer your next sovereign digital system?
            </h3>
            <p className="text-sm text-slate-300">
              Consult with ADYANTA’s senior enterprise architects in Kamothe, Navi Mumbai.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/get-a-quote"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-amber-500 text-[#071A3D] font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20 text-sm"
            >
              <span>Request Project Scoping</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-slate-600 bg-white/5 hover:bg-white/10 text-white font-semibold transition-colors text-sm"
            >
              <MessageSquare className="w-4 h-4 mr-2 text-emerald-400" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="ADYANTA Logo"
                className="w-16 h-16 object-contain rounded bg-white/10 p-1"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                }}
              />
              <div className="flex flex-col mr-10">
                <span className="font-display font-bold text-2xl tracking-wider text-white">
                  ADYANTA
                </span>
                <span className="block text-[11px] tracking-widest uppercase text-amber-400 font-semibold">
                  Technologies Pvt. Ltd.
                </span>
              </div>
            </div>

            <p className="text-xs uppercase font-bold tracking-widest text-amber-400">
              TAGLINE: {COMPANY_INFO.tagline}
            </p>

            <p className="text-sm text-slate-300 leading-relaxed pr-6">
              Engineering high-trust enterprise software, resilient civic e-governance portals, and scalable digital architectures. Founded on rigorous domain principles, advancing from origin to infinity.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-amber-400 transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-400 transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <div className="text-xs uppercase font-semibold text-slate-400 mb-2">Connect Across Platforms</div>
              <div className="flex items-center space-x-3">
                <a
                  href={COMPANY_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white flex items-center justify-center text-xs font-bold transition-colors"
                  aria-label="LinkedIn"
                >
                  IN
                </a>
                <a
                  href={COMPANY_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white flex items-center justify-center text-xs font-bold transition-colors"
                  aria-label="X / Twitter"
                >
                  X
                </a>
                <a
                  href={COMPANY_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white flex items-center justify-center text-xs font-bold transition-colors"
                  aria-label="Facebook"
                >
                  FB
                </a>
                <a
                  href={COMPANY_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white flex items-center justify-center text-xs font-bold transition-colors"
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  href={COMPANY_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white flex items-center justify-center text-xs font-bold transition-colors"
                  aria-label="YouTube"
                >
                  YT
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-amber-400">
              Core Services (22)
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {CORE_SERVICES.slice(0, 8).map((srv) => (
                <li key={srv.id}>
                  <Link to={`/services/${srv.slug}`} className="hover:text-amber-400 transition-colors">
                    {srv.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/services" className="text-amber-400 font-semibold hover:underline flex items-center gap-1">
                  <span>View All 22 Services</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industry Verticals */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-amber-400">
              Industry Verticals (21)
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {CORE_INDUSTRIES.slice(0, 8).map((ind) => (
                <li key={ind.id}>
                  <Link to={`/industries/${ind.slug}`} className="hover:text-amber-400 transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/industries" className="text-amber-400 font-semibold hover:underline flex items-center gap-1">
                  <span>All 21 Industries</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Deployments & Solutions */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-amber-400">
              Verified Deployments
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {VERIFIED_PORTFOLIO.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <Link to={`/portfolio/${item.slug}`} className="hover:text-amber-400 transition-colors line-clamp-1">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/portfolio" className="text-amber-400 font-semibold hover:underline flex items-center gap-1">
                  <span>Explore All 12 Systems</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-xs font-semibold uppercase text-slate-400 block">
                Corporate Governance
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>
                  <Link to="/about" className="hover:text-amber-400">About Leadership</Link>
                </li>
                <li>
                  <Link to="/technology" className="hover:text-amber-400">Technology Architecture</Link>
                </li>
                <li>
                  <Link to="/locations" className="hover:text-amber-400">Locations & Coverage</Link>
                </li>
                <li>
                  <Link to="/insights" className="hover:text-amber-400">Technical Case Studies</Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-amber-400">Media Gallery</Link>
                </li>
                <li>
                  <Link to="/admin/login" className="text-slate-400 hover:text-amber-400">
                    Administrator Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Compliance Strip */}
      <div className="border-t border-slate-800 bg-[#040F24] py-6 px-4 sm:px-6 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} ADYANTA Technologies Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-400">
              Kamothe, Sector-34, Navi Mumbai, Maharashtra, India. ISO and statutory municipal governance compliant.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link to="/terms-of-service" className="hover:text-amber-400 transition-colors">
              Terms of Service
            </Link>
            <span className="text-slate-700">|</span>
            <Link to="/cookie-policy" className="hover:text-amber-400 transition-colors">
              Cookie Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link to="/disclaimer" className="hover:text-amber-400 transition-colors">
              Disclaimer
            </Link>
            <span className="text-slate-700">|</span>
            <Link to="/sitemap" className="hover:text-amber-400 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
