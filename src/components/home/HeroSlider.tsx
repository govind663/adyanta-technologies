import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudCog,
  Code2,
  Globe2,
  Landmark,
  Layers,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  // ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
} from "lucide-react";
import { SeoHead } from "@/components/common/SeoHead";
import { COMPANY_INFO } from "@/data/mockData";

export interface SlideData {
  id: number;
  tagline: string;
  title: string;
  highlightText: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  badgeIcon: React.ReactNode;
  backgroundImage: string;
  backgroundImageSrcSet: string;
  services: string[];
  customerOutcome: string;
}

const imageUrl = (photoId: string, width: number) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=68`;

const imageSrcSet = (photoId: string) =>
  [640, 960, 1280, 1600, 1920]
    .map((width) => `${imageUrl(photoId, width)} ${width}w`)
    .join(", ");

const buildSlide = (
  slide: Omit<SlideData, "primaryCtaText" | "primaryCtaLink" | "backgroundImage" | "backgroundImageSrcSet"> & {
    photoId: string;
  },
): SlideData => ({
  ...slide,
  primaryCtaText: "Get a Project Quote",
  primaryCtaLink: "/get-a-quote",
  backgroundImage: imageUrl(slide.photoId, 1920),
  backgroundImageSrcSet: imageSrcSet(slide.photoId),
});

/**
 * Conversion-focused homepage hero for ADYANTA Technologies.
 * - One active full-width photograph at a time
 * - Responsive CDN image variants to reduce mobile downloads
 * - Clear project-enquiry CTA on every slide
 * - Service-specific supporting links and WhatsApp contact
 * - Autoplay pauses on hover, keyboard focus, reduced-motion preference,
 *   hidden browser tabs, and while the hero is outside the viewport
 */
export const HERO_SLIDES: SlideData[] = [
  buildSlide({
    id: 1,
    tagline: "TECHNOLOGY PARTNER FOR GROWING BUSINESSES",
    title: "Turn Your Business Goals into Digital Results",
    highlightText: "Websites · Custom Software · Business Automation",
    description:
      "From building a professional online presence to simplifying daily operations, ADYANTA creates practical digital solutions around the way your business works.",
    secondaryCtaText: "Explore Our Services",
    secondaryCtaLink: "/services",
    badgeIcon: <Target className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1497366754035-f200968a6e72",
    services: [
      "Business Websites",
      "Custom Web Applications",
      "ERP · CRM · HRMS",
      "AI & Workflow Automation",
    ],
    customerOutcome:
      "One technology partner for your website, software and business process needs.",
  }),
  buildSlide({
    id: 2,
    tagline: "WEBSITES THAT WORK FOR YOUR BUSINESS",
    title: "Build Trust and Make It Easier to Generate Enquiries",
    highlightText: "Professional websites designed around your customers.",
    description:
      "Present your services clearly with responsive corporate websites, focused landing pages, enquiry forms, content management and SEO-ready foundations that make it easier for prospects to contact you.",
    secondaryCtaText: "View Our Portfolio",
    secondaryCtaLink: "/portfolio",
    badgeIcon: <Globe2 className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1498050108023-c5249f4df085",
    services: [
      "Corporate & Service Websites",
      "Landing Pages & Lead Forms",
      "SEO-Ready Website Structure",
      "Website Revamp & Maintenance",
    ],
    customerOutcome:
      "Give potential customers a clear reason and an easy way to contact your business.",
  }),
  buildSlide({
    id: 3,
    tagline: "CUSTOM SOFTWARE & DIGITAL COMMERCE",
    title: "Replace Manual Work with Software That Fits Your Process",
    highlightText: "Laravel · PHP · React · eCommerce · Mobile Experiences",
    description:
      "Build customer portals, internal tools and online stores with the features your operations need—from product catalogues and payment integration to dashboards, APIs and custom workflows.",
    secondaryCtaText: "Explore Software Projects",
    secondaryCtaLink: "/portfolio",
    badgeIcon: <Code2 className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1556742049-0cfed4f6a45d",
    services: [
      "Laravel & PHP Development",
      "React Web Applications",
      "eCommerce & Payment Gateway",
      "Mobile-Friendly Portals",
    ],
    customerOutcome:
      "Replace disconnected tools with a digital experience built for your workflow.",
  }),
  buildSlide({
    id: 4,
    tagline: "ERP · CRM · HRMS · BUSINESS PORTALS",
    title: "Bring Your Business Operations into One Connected System",
    highlightText: "Manage customers, employees, approvals and business data.",
    description:
      "Connect day-to-day operations with tailored ERP, CRM and HRMS platforms, role-based dashboards, employee and customer portals, approval workflows and business reports.",
    secondaryCtaText: "Explore ERP & CRM Solutions",
    secondaryCtaLink: "/services/erp-crm-development",
    badgeIcon: <Layers className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1460925895917-afdab827c52f",
    services: [
      "ERP & Operations Management",
      "CRM & Sales Tracking",
      "HRMS & Employee Portals",
      "Dashboards & Approval Workflows",
    ],
    customerOutcome:
      "Keep important business information and processes organized in one place.",
  }),
  buildSlide({
    id: 5,
    tagline: "AI & BUSINESS PROCESS AUTOMATION",
    title: "Give Your Team More Time for High-Value Work",
    highlightText: "Practical AI assistants, chatbots and automated workflows.",
    description:
      "Explore useful AI and automation for customer queries, knowledge search, document processing, repetitive tasks and workflow hand-offs—selected around real business use cases.",
    secondaryCtaText: "Discover AI Solutions",
    secondaryCtaLink: "/ai",
    badgeIcon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1521737711867-e3b97375f902",
    services: [
      "AI Chatbots & Assistants",
      "Knowledge-Based Search",
      "Document Processing",
      "Workflow Automation",
    ],
    customerOutcome:
      "Identify repetitive work that can be simplified with connected automation.",
  }),
  buildSlide({
    id: 6,
    tagline: "E-GOVERNANCE · PORTALS · API INTEGRATIONS",
    title: "Connect Your Services, Systems and People",
    highlightText: "Secure portals and integrations for complex workflows.",
    description:
      "Develop public-facing and institutional portals, service-request workflows, REST APIs, third-party integrations and secure role-based applications that help systems work together.",
    secondaryCtaText: "View Relevant Deployments",
    secondaryCtaLink: "/portfolio",
    badgeIcon: <Landmark className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1556761175-b413da4baf72",
    services: [
      "e-Governance Portals",
      "REST API Development",
      "Third-Party Integrations",
      "Role-Based Workflows",
    ],
    customerOutcome:
      "Make information and services easier to access across teams and platforms.",
  }),
  buildSlide({
    id: 7,
    tagline: "CLOUD · SECURITY · PERFORMANCE · SUPPORT",
    title: "Launch with Confidence. Keep Improving as You Grow.",
    highlightText: "AWS · Cloud · DevOps · Cybersecurity · Technical SEO",
    description:
      "Support your digital products with cloud deployment, AWS infrastructure, CI/CD workflows, security-minded implementation, performance optimization, technical SEO and ongoing maintenance.",
    secondaryCtaText: "Explore Technology Services",
    secondaryCtaLink: "/services",
    badgeIcon: <CloudCog className="h-4 w-4" aria-hidden="true" />,
    photoId: "photo-1558494949-ef010cbdcc31",
    services: [
      "AWS & Cloud Deployment",
      "DevOps & CI/CD",
      "Cybersecurity Practices",
      "Performance & Technical SEO",
    ],
    customerOutcome:
      "Plan for a secure, maintainable digital product—not just a one-time launch.",
  }),
];

const trustPoints = [
  {
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    text: "Business-focused solutions",
  },
  {
    icon: <Smartphone className="h-4 w-4" aria-hidden="true" />,
    text: "Responsive web experiences",
  },
  {
    icon: <Globe2 className="h-4 w-4" aria-hidden="true" />,
    text: "Navi Mumbai · India · Global delivery",
  },
];

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const totalSlides = HERO_SLIDES.length;
  const slide = HERO_SLIDES[currentSlide] ?? HERO_SLIDES[0];

  const nextSlide = useCallback(() => {
    setCurrentSlide((previous) => (previous + 1) % totalSlides);
  }, [totalSlides]);

  const previousSlide = useCallback(() => {
    setCurrentSlide((previous) => (previous - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) setCurrentSlide(index);
    },
    [totalSlides],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () =>
      mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry?.isIntersecting ?? true),
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isHovering ||
      isFocusWithin ||
      prefersReducedMotion ||
      !isInView ||
      !isPageVisible
    ) {
      return;
    }

    const intervalId = window.setInterval(nextSlide, 7000);
    return () => window.clearInterval(intervalId);
  }, [
    currentSlide,
    isPaused,
    isHovering,
    isFocusWithin,
    prefersReducedMotion,
    isInView,
    isPageVisible,
    nextSlide,
  ]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX === null || endX === undefined) return;
    const distance = startX - endX;
    if (Math.abs(distance) < 55) return;
    if (distance > 0) nextSlide();
    else previousSlide();
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
      setIsFocusWithin(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes adyantaHeroPhotoIn {
          from { opacity: .78; transform: scale(1.015); }
          to { opacity: 1; transform: scale(1.035); }
        }
        @keyframes adyantaHeroTextIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .adyanta-hero-photo {
          animation: adyantaHeroPhotoIn 7.4s ease-out both;
          will-change: transform, opacity;
        }
        .adyanta-hero-copy {
          animation: adyantaHeroTextIn 420ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .adyanta-hero-photo,
          .adyanta-hero-copy {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <SeoHead
        title="ADYANTA Technologies | Business Websites, Software, ERP, CRM & AI Automation"
        description="ADYANTA Technologies helps businesses with professional websites, custom software, eCommerce, ERP, CRM, HRMS, AI automation, e-Governance portals, API integrations, AWS, cloud, DevOps, cybersecurity and technical SEO from Navi Mumbai, India."
        canonicalPath="/"
        schemaData={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://adyanta.shivshaktiequipments.com/#organization",
              name: "ADYANTA Technologies Pvt. Ltd.",
              alternateName: "ADYANTA Technologies",
              url: "https://adyanta.shivshaktiequipments.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://adyanta.shivshaktiequipments.com/backend/assets/img/logo/logo-dark.svg",
              },
              description:
                "ADYANTA Technologies provides business websites, custom software, web and mobile applications, eCommerce, ERP, CRM, HRMS, AI automation, e-Governance portals, API integration, cloud, DevOps, cybersecurity and digital transformation services.",
              telephone: COMPANY_INFO.phone,
              email: COMPANY_INFO.email,
              areaServed: [
                { "@type": "Country", name: "India" },
                { "@type": "AdministrativeArea", name: "Maharashtra" },
                { "@type": "City", name: "Navi Mumbai" },
                { "@type": "City", name: "Mumbai" },
                { "@type": "City", name: "Panvel" },
              ],
              sameAs: [COMPANY_INFO.whatsappUrl],
            },
            {
              "@type": "WebSite",
              "@id": "https://adyanta.shivshaktiequipments.com/#website",
              url: "https://adyanta.shivshaktiequipments.com/",
              name: "ADYANTA Technologies Pvt. Ltd.",
              publisher: {
                "@id": "https://adyanta.shivshaktiequipments.com/#organization",
              },
            },
            {
              "@type": "WebPage",
              "@id": "https://adyanta.shivshaktiequipments.com/#webpage",
              url: "https://adyanta.shivshaktiequipments.com/",
              name: "ADYANTA Technologies | Business Websites, Software, ERP, CRM & AI Automation",
              description:
                "Business-focused technology services including websites, custom software, enterprise systems, AI automation, cloud and digital transformation.",
              isPartOf: {
                "@id": "https://adyanta.shivshaktiequipments.com/#website",
              },
              about: {
                "@id": "https://adyanta.shivshaktiequipments.com/#organization",
              },
              inLanguage: "en-IN",
            },
          ],
        }}
      />

      <section
        ref={sectionRef}
        aria-label="ADYANTA Technologies business solutions"
        aria-roledescription="carousel"
        className="relative isolate min-h-[740px] w-full overflow-hidden border-b border-amber-500/25 bg-[#040F24] text-white sm:min-h-[700px] lg:min-h-[720px]"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onFocusCapture={() => setIsFocusWithin(true)}
        onBlurCapture={handleBlurCapture}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Lightweight solid fallback is visible while the photograph loads. */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#071A3D] via-[#0B2A5B] to-[#040F24]"
          aria-hidden="true"
        />

        <img
          key={slide.id}
          src={slide.backgroundImage}
          srcSet={slide.backgroundImageSrcSet}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1920}
          height={1080}
          loading={currentSlide === 0 ? "eager" : "lazy"}
          decoding="async"
          className="adyanta-hero-photo absolute inset-0 h-full w-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        {/* Strong readable overlay; no extra image panel or heavy blur effects. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(4,15,36,.94) 0%, rgba(4,15,36,.86) 38%, rgba(4,15,36,.52) 70%, rgba(4,15,36,.28) 100%), linear-gradient(0deg, rgba(4,15,36,.92) 0%, rgba(4,15,36,.08) 50%, rgba(4,15,36,.20) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[740px] max-w-7xl flex-col justify-center px-5 pb-36 pt-24 sm:min-h-[700px] sm:px-8 sm:pb-32 lg:min-h-[720px] lg:px-10">
          <div
            key={slide.id}
            className="adyanta-hero-copy max-w-4xl"
            role="group"
            aria-label={`Slide ${slide.id} of ${totalSlides}: ${slide.title}`}
          >
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-amber-300/45 bg-[#071A3D]/65 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-amber-200 shadow-sm backdrop-blur-sm sm:text-xs sm:tracking-[0.18em]">
              <span className="shrink-0 text-amber-300">{slide.badgeIcon}</span>
              <span>{slide.tagline}</span>
            </div>

            <p className="mb-3 max-w-3xl text-sm font-semibold leading-6 text-amber-300 sm:text-base">
              {slide.highlightText}
            </p>

            <h1
              className="max-w-4xl text-[2.35rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl"
              itemProp="headline"
            >
              {slide.title}
            </h1>

            <p
              className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-200 sm:text-lg sm:leading-8"
              itemProp="description"
            >
              {slide.description}
            </p>

            <div
              className="mt-5 flex max-w-4xl flex-wrap gap-2"
              aria-label="Services highlighted in this slide"
            >
              {slide.services.map((service) => (
                <span
                  key={service}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/20 bg-[#071A3D]/65 px-3 py-1.5 text-xs font-medium text-white shadow-sm sm:text-sm"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  {service}
                </span>
              ))}
            </div>

            {/* Lead-generation CTA: one consistent enquiry destination on every slide. */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to={slide.primaryCtaLink}
                aria-label="Get a project quote from ADYANTA Technologies"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#071A3D] shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D]"
              >
                {slide.primaryCtaText}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to={slide.secondaryCtaLink}
                aria-label={`${slide.secondaryCtaText} - ADYANTA Technologies`}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-amber-300 hover:bg-white/15 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                {slide.secondaryCtaText}
              </Link>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Start a WhatsApp conversation with ADYANTA Technologies at ${COMPANY_INFO.phone}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-emerald-300 transition-colors hover:bg-emerald-400/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-300 sm:text-sm">
              {slide.customerOutcome} <span className="text-white/50">Share your requirement to start a project discussion.</span>
            </p>
          </div>

          {/* Simple controls: accessible buttons, clear active state, no tab-role misuse. */}
          <div className="absolute bottom-[68px] left-0 right-0 z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:bottom-[66px] sm:px-8 lg:px-10">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#071A3D]/55 text-white transition-colors hover:border-amber-300 hover:bg-amber-400 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#071A3D]/55 text-white transition-colors hover:border-amber-300 hover:bg-amber-400 hover:text-[#071A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="ml-1 flex items-center gap-1.5" role="group" aria-label="Choose a slide">
                {HERO_SLIDES.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Show slide ${index + 1}: ${item.tagline}`}
                    aria-current={currentSlide === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A3D] ${
                      currentSlide === index
                        ? "w-8 bg-amber-400"
                        : "w-2.5 bg-white/45 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? "Resume automatic slides" : "Pause automatic slides"}
                aria-pressed={isPaused}
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <span className="hidden font-mono text-xs tracking-[0.16em] text-white/75 sm:block">
              {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Compact trust strip: factual positioning, no invented metrics or guarantees. */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#040F24]/80">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-4 py-3 text-[10px] font-semibold text-slate-200 sm:justify-between sm:px-8 sm:text-[11px] lg:px-10">
            {trustPoints.map((point) => (
              <div key={point.text} className="flex items-center gap-2">
                <span className="text-amber-300">{point.icon}</span>
                <span>{point.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSlider;