import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import {
  COMPANY_INFO,
  CORE_SERVICES,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
} from "@/data/mockData";

const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

export const Footer: React.FC = () => {
  const phoneHref = `tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`;

  return (
    <footer
      className="mt-auto border-t border-amber-500/20 bg-[#071A3D] text-slate-200"
      aria-label="ADYANTA Technologies website footer"
    >
      {/* Top Banner with Direct Action */}
      <section
        className="border-b border-white/10 bg-[#0B2A5B]/50 px-4 py-10 sm:px-6"
        aria-labelledby="footer-cta-title"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="space-y-1 text-center md:text-left">
            <h2
              id="footer-cta-title"
              className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
            >
              Ready to engineer your next digital system?
            </h2>

            <p className="text-sm leading-relaxed text-slate-300">
              Consult with ADYANTA Technologies for custom software,
              e-governance, AI, ERP, CRM, cloud, cybersecurity, and digital
              transformation solutions from Kamothe, Panvel, Navi Mumbai.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/get-a-quote"
              aria-label="Request a software project quote from ADYANTA Technologies"
              className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-[#071A3D] shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0B2A5B]"
            >
              <span>Request Project Scoping</span>

              <ArrowRight
                className="ml-2 h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact ADYANTA Technologies on WhatsApp"
              className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0B2A5B]"
            >
              <MessageSquare
                className="mr-2 h-4 w-4 text-emerald-400"
                aria-hidden="true"
              />

              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Company Profile */}
          <section
            className="space-y-4 lg:col-span-2"
            aria-labelledby="footer-company-title"
          >
            <div className="flex items-center gap-3">
              <Link
                to="/"
                aria-label="ADYANTA Technologies home page"
                className="shrink-0 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="ADYANTA Technologies Pvt. Ltd. logo"
                  className="h-16 w-16 rounded bg-white/10 object-contain p-1"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </Link>

              <div className="mr-10 flex flex-col">
                <h2
                  id="footer-company-title"
                  className="font-display text-2xl font-bold tracking-wider text-white"
                >
                  ADYANTA
                </h2>

                <span className="block text-[11px] font-semibold uppercase tracking-widest text-amber-400">
                  Technologies Pvt. Ltd.
                </span>
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              TAGLINE: {COMPANY_INFO.tagline}
            </p>

            <p className="pr-6 text-sm leading-relaxed text-slate-300">
              ADYANTA Technologies Pvt. Ltd. provides custom software
              development, enterprise web applications, mobile app
              development, ERP, CRM, HRMS, AI automation, e-governance,
              cloud, DevOps, cybersecurity, API integration, technical SEO,
              and digital transformation services for businesses,
              institutions, and public-sector organizations.
            </p>

            <address className="space-y-2 pt-2 text-xs not-italic text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <span>{COMPANY_ADDRESS}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <a
                  href={phoneHref}
                  aria-label={`Call ADYANTA Technologies at ${COMPANY_INFO.phone}`}
                  className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  aria-label={`Email ADYANTA Technologies at ${COMPANY_INFO.email}`}
                  className="break-all transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <span>{COMPANY_INFO.hours}</span>
              </div>
            </address>

            {/* Social Links */}
            <div className="pt-2">
              <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                Connect Across Platforms
              </p>

              <nav
                className="flex items-center space-x-3"
                aria-label="ADYANTA Technologies social media"
              >
                <a
                  href={COMPANY_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies on LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  IN
                </a>

                <a
                  href={COMPANY_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies on X / Twitter"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  X
                </a>

                <a
                  href={COMPANY_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies on Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  FB
                </a>

                <a
                  href={COMPANY_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies on Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  IG
                </a>

                <a
                  href={COMPANY_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ADYANTA Technologies on YouTube"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  YT
                </a>
              </nav>
            </div>
          </section>

          {/* Column 2: Core Services */}
          <section
            className="space-y-4"
            aria-labelledby="footer-services-title"
          >
            <h3
              id="footer-services-title"
              className="font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              Core Services (22)
            </h3>

            <nav aria-label="ADYANTA Technologies core services">
              <ul className="space-y-2 text-xs text-slate-300">
                {CORE_SERVICES.slice(0, 8).map((srv) => (
                  <li key={srv.id}>
                    <Link
                      to={`/services/${srv.slug}`}
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      {srv.title}
                    </Link>
                  </li>
                ))}

                <li className="pt-1">
                  <Link
                    to="/services"
                    className="flex items-center gap-1 font-semibold text-amber-400 hover:underline focus:outline-none"
                  >
                    <span>View All 22 Services</span>

                    <ArrowRight
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Column 3: Industry Verticals */}
          <section
            className="space-y-4"
            aria-labelledby="footer-industries-title"
          >
            <h3
              id="footer-industries-title"
              className="font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              Industry Verticals (21)
            </h3>

            <nav aria-label="ADYANTA Technologies industry solutions">
              <ul className="space-y-2 text-xs text-slate-300">
                {CORE_INDUSTRIES.slice(0, 8).map((ind) => (
                  <li key={ind.id}>
                    <Link
                      to={`/industries/${ind.slug}`}
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      {ind.name}
                    </Link>
                  </li>
                ))}

                <li className="pt-1">
                  <Link
                    to="/industries"
                    className="flex items-center gap-1 font-semibold text-amber-400 hover:underline focus:outline-none"
                  >
                    <span>View All 21 Industries</span>

                    <ArrowRight
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Column 4: Verified Deployments & Solutions */}
          <section
            className="space-y-4"
            aria-labelledby="footer-deployments-title"
          >
            <h3
              id="footer-deployments-title"
              className="font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              Verified Deployments
            </h3>

            <nav aria-label="ADYANTA Technologies portfolio">
              <ul className="space-y-2 text-xs text-slate-300">
                {VERIFIED_PORTFOLIO.slice(0, 6).map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/portfolio/${item.slug}`}
                      title={item.name}
                      className="line-clamp-1 transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}

                <li className="pt-1">
                  <Link
                    to="/portfolio"
                    className="flex items-center gap-1 font-semibold text-amber-400 hover:underline focus:outline-none"
                  >
                    <span>Explore All 12 Systems</span>

                    <ArrowRight
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-2 border-t border-slate-800 pt-4">
              <span className="block text-xs font-semibold uppercase text-slate-400">
                Corporate Resources
              </span>

              <nav aria-label="ADYANTA Technologies company resources">
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li>
                    <Link
                      to="/about"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      About ADYANTA Technologies
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/technology"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Technology Architecture
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/locations"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Locations & Coverage
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/insights"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Technology Insights
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/gallery"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Technology Gallery
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/contact"
                      className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Contact ADYANTA
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/login"
                      className="text-slate-400 transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
                    >
                      Administrator Login
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Legal & Compliance Strip */}
      <div className="border-t border-slate-800 bg-[#040F24] px-4 py-6 text-xs text-slate-400 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} ADYANTA Technologies Pvt. Ltd. All
              rights reserved.
            </p>

            <p className="text-[11px] leading-relaxed text-slate-400">
              Corporate Headquarters: {COMPANY_ADDRESS}.
            </p>
          </div>

          <nav aria-label="Legal and website links">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
              <Link
                to="/privacy-policy"
                className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
              >
                Privacy Policy
              </Link>

              <span className="text-slate-700" aria-hidden="true">
                |
              </span>

              <Link
                to="/terms-of-service"
                className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
              >
                Terms of Service
              </Link>

              <span className="text-slate-700" aria-hidden="true">
                |
              </span>

              <Link
                to="/cookie-policy"
                className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
              >
                Cookie Policy
              </Link>

              <span className="text-slate-700" aria-hidden="true">
                |
              </span>

              <Link
                to="/disclaimer"
                className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
              >
                Disclaimer
              </Link>

              <span className="text-slate-700" aria-hidden="true">
                |
              </span>

              <Link
                to="/sitemap"
                className="transition-colors hover:text-amber-400 focus:outline-none focus:text-amber-400"
              >
                Sitemap
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
};