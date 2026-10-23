import React from "react";
import { Link } from "react-router-dom";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
  faArrowRight,
  faCode,
  faGlobe,
  faShieldHalved,
  faLaptopCode,
  // faHouse,
  faBuilding,
  // faSitemap,
  faFileLines,
  faBarsProgress,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faLinkedinIn,
  faXTwitter,
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  COMPANY_INFO,
  CORE_SERVICES,
  CORE_INDUSTRIES,
  VERIFIED_PORTFOLIO,
} from "@/data/mockData";

const COMPANY_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: COMPANY_INFO.social.linkedin,
    icon: faLinkedinIn,
  },
  {
    label: "X",
    href: COMPANY_INFO.social.twitter,
    icon: faXTwitter,
  },
  {
    label: "Facebook",
    href: COMPANY_INFO.social.facebook,
    icon: faFacebookF,
  },
  {
    label: "Instagram",
    href: COMPANY_INFO.social.instagram,
    icon: faInstagram,
  },
  {
    label: "YouTube",
    href: COMPANY_INFO.social.youtube,
    icon: faYoutube,
  },
];

const FOOTER_LINK_CLASS =
  "transition-colors duration-200 hover:text-amber-400 focus-visible:outline-none focus-visible:text-amber-400";

const SOCIAL_LINK_CLASS =
  "flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/50 hover:bg-amber-500 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";

export const Footer: React.FC = () => {
  const phoneHref = `tel:${COMPANY_INFO.phone.replace(/[^\d+]/g, "")}`;

  const emailHref = `mailto:${COMPANY_INFO.email}`;

  return (
    <footer
      className="mt-auto border-t border-amber-500/20 bg-[#071A3D] text-slate-200"
      aria-label="ADYANTA Technologies website footer"
    >
      {/* Call to Action */}
      <section
        className="border-b border-white/10 bg-gradient-to-r from-[#0B2A5B] via-[#0A2450] to-[#071A3D] px-4 py-10 sm:px-6 lg:py-12"
        aria-labelledby="footer-cta-title"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="max-w-3xl space-y-2 text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              <FontAwesomeIcon
                icon={faCode}
                className="mr-2"
                aria-hidden="true"
              />
              Build Something Exceptional
            </p>

            <h2
              id="footer-cta-title"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Ready to engineer your next digital system?
            </h2>

            <p className="text-sm leading-relaxed text-slate-300">
              Consult with ADYANTA Technologies for custom software,
              e-governance, AI, ERP, CRM, cloud, cybersecurity, and digital
              transformation solutions from Kamothe, Panvel, Navi Mumbai.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              to="/get-a-quote"
              aria-label="Request a software project quote from ADYANTA Technologies"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-[#071A3D] shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
            >
              <span>Request Project Scoping</span>

              <FontAwesomeIcon
                icon={faArrowRight}
                className="ml-3 h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact ADYANTA Technologies on WhatsApp"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <FontAwesomeIcon
                icon={faWhatsapp}
                className="mr-2 h-5 w-5 text-emerald-400"
                aria-hidden="true"
              />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Company Profile */}
          <section
            className="space-y-5 sm:col-span-2 lg:col-span-2"
            aria-labelledby="footer-company-title"
          >
            <div className="flex items-center gap-3">
              <Link
                to="/"
                aria-label="ADYANTA Technologies home page"
                className="group shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="ADYANTA Technologies Pvt. Ltd. logo"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-lg bg-white/10 p-1 object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(event) => {
                    console.error(
                      "Unable to load ADYANTA logo:",
                      COMPANY_INFO.logoUrl,
                    );
                    event.currentTarget.style.display = "none";
                  }}
                />
              </Link>

              <div className="min-w-0">
                <h2
                  id="footer-company-title"
                  className="font-display text-xl font-bold tracking-wider text-white sm:text-2xl"
                >
                  ADYANTA
                </h2>

                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.15em] text-amber-400 sm:text-[11px]">
                  Technologies Pvt. Ltd.
                </span>

                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    aria-hidden="true"
                  />
                  Technology & Digital Solutions
                </span>
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {COMPANY_INFO.tagline}
            </p>

            <p className="max-w-xl text-sm leading-7 text-slate-300">
              ADYANTA Technologies Pvt. Ltd. provides custom software
              development, enterprise web applications, mobile app
              development, ERP, CRM, HRMS, AI automation, e-governance,
              cloud, DevOps, cybersecurity, API integration, technical SEO,
              and digital transformation services for businesses,
              institutions, and public-sector organizations.
            </p>

            {/* Contact Information */}
            <address className="space-y-3 border-t border-white/10 pt-5 text-sm not-italic text-slate-300">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-1 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <span className="leading-6">{COMPANY_ADDRESS}</span>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="mt-1 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <a
                  href={phoneHref}
                  aria-label={`Call ADYANTA Technologies at ${COMPANY_INFO.phone}`}
                  className={FOOTER_LINK_CLASS}
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="mt-1 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <a
                  href={emailHref}
                  aria-label={`Email ADYANTA Technologies at ${COMPANY_INFO.email}`}
                  className={`break-all ${FOOTER_LINK_CLASS}`}
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faClock}
                  className="mt-1 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />

                <span className="leading-6">{COMPANY_INFO.hours}</span>
              </div>
            </address>

            {/* Social Media */}
            <div className="border-t border-white/10 pt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                Connect Across Platforms
              </p>

              <nav
                className="flex flex-wrap items-center gap-3"
                aria-label="ADYANTA Technologies social media"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ADYANTA Technologies on ${social.label}`}
                    title={social.label}
                    className={SOCIAL_LINK_CLASS}
                  >
                    <FontAwesomeIcon
                      icon={social.icon}
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>
            </div>
          </section>

          {/* Core Services */}
          <section
            className="space-y-5"
            aria-labelledby="footer-services-title"
          >
            <h3
              id="footer-services-title"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              <FontAwesomeIcon icon={faLaptopCode} aria-hidden="true" />
              Core Services
            </h3>

            <nav aria-label="ADYANTA Technologies core services">
              <ul className="space-y-3 text-sm text-slate-300">
                {CORE_SERVICES.slice(0, 8).map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services/${service.slug}`}
                      className={`flex items-start gap-2 ${FOOTER_LINK_CLASS}`}
                    >
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="mt-1 h-3 w-3 shrink-0 text-amber-500/70"
                        aria-hidden="true"
                      />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}

                <li className="border-t border-white/10 pt-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:underline"
                  >
                    View All Services
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Industries */}
          <section
            className="space-y-5"
            aria-labelledby="footer-industries-title"
          >
            <h3
              id="footer-industries-title"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              <FontAwesomeIcon icon={faGlobe} aria-hidden="true" />
              Industries
            </h3>

            <nav aria-label="ADYANTA Technologies industry solutions">
              <ul className="space-y-3 text-sm text-slate-300">
                {CORE_INDUSTRIES.slice(0, 8).map((industry) => (
                  <li key={industry.id}>
                    <Link
                      to={`/industries/${industry.slug}`}
                      className={`flex items-start gap-2 ${FOOTER_LINK_CLASS}`}
                    >
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="mt-1 h-3 w-3 shrink-0 text-amber-500/70"
                        aria-hidden="true"
                      />
                      <span>{industry.name}</span>
                    </Link>
                  </li>
                ))}

                <li className="border-t border-white/10 pt-3">
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:underline"
                  >
                    View All Industries
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Portfolio & Resources */}
          <section
            className="space-y-5 sm:col-span-2 lg:col-span-1"
            aria-labelledby="footer-deployments-title"
          >
            <h3
              id="footer-deployments-title"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber-400"
            >
              <FontAwesomeIcon icon={faBarsProgress} aria-hidden="true" />
              Verified Deployments
            </h3>

            <nav aria-label="ADYANTA Technologies portfolio">
              <ul className="space-y-3 text-sm text-slate-300">
                {VERIFIED_PORTFOLIO.slice(0, 6).map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/portfolio/${item.slug}`}
                      title={item.name}
                      className={`line-clamp-2 ${FOOTER_LINK_CLASS}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}

                <li className="border-t border-white/10 pt-3">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:underline"
                  >
                    Explore Portfolio
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Corporate Resources */}
            <div className="space-y-3 border-t border-white/10 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Corporate Resources
              </h4>

              <nav aria-label="ADYANTA Technologies company resources">
                <ul className="space-y-3 text-sm text-slate-300">
                  <li>
                    <Link to="/about" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faBuilding}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      About ADYANTA
                    </Link>
                  </li>

                  <li>
                    <Link to="/technology" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faCode}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      Technology
                    </Link>
                  </li>

                  <li>
                    <Link to="/locations" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      Locations
                    </Link>
                  </li>

                  <li>
                    <Link to="/insights" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faFileLines}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      Insights
                    </Link>
                  </li>

                  <li>
                    <Link to="/gallery" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faGlobe}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      Gallery
                    </Link>
                  </li>

                  <li>
                    <Link to="/contact" className={FOOTER_LINK_CLASS}>
                      <FontAwesomeIcon
                        icon={faEnvelope}
                        className="mr-2 w-3 text-amber-500/80"
                        aria-hidden="true"
                      />
                      Contact
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/login"
                      className={`text-slate-400 ${FOOTER_LINK_CLASS}`}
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

      {/* Legal & Compliance */}
      <div className="border-t border-white/10 bg-[#040F24] px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div className="space-y-2">
            <p className="text-xs text-slate-300">
              © {new Date().getFullYear()} ADYANTA Technologies Pvt. Ltd. All
              rights reserved.
            </p>

            <p className="text-[11px] leading-relaxed text-slate-500">
              Corporate Headquarters: {COMPANY_ADDRESS}.
            </p>
          </div>

          <nav aria-label="Legal and website links">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-slate-400">
              <li>
                <Link to="/privacy-policy" className={FOOTER_LINK_CLASS}>
                  Privacy Policy
                </Link>
              </li>

              <li aria-hidden="true" className="text-slate-700">
                |
              </li>

              <li>
                <Link to="/terms-of-service" className={FOOTER_LINK_CLASS}>
                  Terms of Service
                </Link>
              </li>

              <li aria-hidden="true" className="text-slate-700">
                |
              </li>

              <li>
                <Link to="/cookie-policy" className={FOOTER_LINK_CLASS}>
                  Cookie Policy
                </Link>
              </li>

              <li aria-hidden="true" className="text-slate-700">
                |
              </li>

              <li>
                <Link to="/disclaimer" className={FOOTER_LINK_CLASS}>
                  Disclaimer
                </Link>
              </li>

              <li aria-hidden="true" className="text-slate-700">
                |
              </li>

              <li>
                <Link to="/sitemap" className={FOOTER_LINK_CLASS}>
                  Sitemap
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};