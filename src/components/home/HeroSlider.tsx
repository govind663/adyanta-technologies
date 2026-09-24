import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Layers,
  Cpu,
  Globe2,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COMPANY_INFO } from '@/data/mockData';

export interface SlideData {
  id: number;
  tagline: string;
  title: string;
  highlightText: string;
  subtitle: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  badgeIcon: React.ReactNode;
  bgGradient: string;
  stats: { label: string; value: string }[];
}

export const HERO_SLIDES: SlideData[] = [
  {
    id: 1,
    tagline: 'FROM ORIGIN TO INFINITY',
    title: 'Technology From Origin to Infinity',
    highlightText: 'Build Smarter. Transform Faster. Scale Further.',
    subtitle: 'From foundational code to infinite enterprise scalability.',
    description:
      'We architect sovereign e-governance systems, resilient enterprise software, and scalable digital architectures that power municipal corporations and growing businesses across India and worldwide.',
    primaryCtaText: 'Explore Solutions',
    primaryCtaLink: '/solutions',
    secondaryCtaText: 'Request Consultation',
    secondaryCtaLink: '/get-a-quote',
    badgeIcon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
    bgGradient: 'from-[#071A3D] via-[#0B2A5B] to-[#071A3D]',
    stats: [
      { label: 'Verified Public Deployments', value: '12 Live' },
      { label: 'Engineering Integrity', value: '100% Sovereign' },
      { label: 'Support & Uptime Focus', value: '24/7 SLA' },
    ],
  },
  {
    id: 2,
    tagline: 'HIGH-PERFORMANCE ENGINEERING',
    title: 'Custom Software Built Around Your Business',
    highlightText: 'Workflow automation to enterprise platforms.',
    subtitle: 'Deterministic architectures eliminating operational bottlenecks.',
    description:
      'Purpose-engineered web and mobile solutions, automated shop-floor workflows, and high-concurrency Laravel and React platforms tailored precisely to your operational requirements.',
    primaryCtaText: 'Explore Custom Software',
    primaryCtaLink: '/services/custom-software-development',
    secondaryCtaText: 'View Case Studies',
    secondaryCtaLink: '/portfolio',
    badgeIcon: <Layers className="w-4 h-4 text-amber-400" />,
    bgGradient: 'from-[#040F24] via-[#071A3D] to-[#0B2A5B]',
    stats: [
      { label: 'Enterprise Agility', value: 'Agile 2-Wk' },
      { label: 'Stack Rigor', value: 'Laravel & React' },
      { label: 'Data Model', value: 'ACID Compliant' },
    ],
  },
  {
    id: 3,
    tagline: 'GROUNDED INTELLIGENCE',
    title: 'AI That Works With Your Business',
    highlightText: 'AI automation, intelligent chatbots and data solutions.',
    subtitle: 'Practical, reliable intelligence rooted in your enterprise knowledge.',
    description:
      'Enterprise chatbots, intelligent workflow agents, and document understanding pipelines strictly grounded in company data—delivering verifiable answers without hallucination.',
    primaryCtaText: 'Discover AI Solutions',
    primaryCtaLink: '/ai',
    secondaryCtaText: 'Try AI Chatbot',
    secondaryCtaLink: '#ai-chatbot-teaser',
    badgeIcon: <Sparkles className="w-4 h-4 text-amber-400" />,
    bgGradient: 'from-[#0B2A5B] via-[#071A3D] to-[#040F24]',
    stats: [
      { label: 'Grounded Retrieval', value: 'Zero-Hallucination' },
      { label: 'WhatsApp Bridge', value: 'Instant Handoff' },
      { label: 'Response Latency', value: '<500ms' },
    ],
  },
  {
    id: 4,
    tagline: 'OPERATIONAL EXCELLENCE',
    title: 'Enterprise Technology. Real Business Outcomes.',
    highlightText: 'ERP, CRM, HRMS, portals and integrations.',
    subtitle: 'Integrated digital ecosystems replacing fragmented paper files.',
    description:
      'Eliminate manual data re-entry, untracked approval chains, and disparate legacy silos with modern ERP and CRM portals built with enterprise-grade security and role-based controls.',
    primaryCtaText: 'Enterprise Portals',
    primaryCtaLink: '/services/erp-crm-development',
    secondaryCtaText: 'Get Architecture Audit',
    secondaryCtaLink: '/get-a-quote',
    badgeIcon: <Cpu className="w-4 h-4 text-amber-400" />,
    bgGradient: 'from-[#071A3D] via-[#0B2A5B] to-[#1E293B]',
    stats: [
      { label: 'Process Acceleration', value: 'Up to 80%' },
      { label: 'Audit Trail', value: '100% Immutable' },
      { label: 'Integration', value: 'REST & GraphQL' },
    ],
  },
  {
    id: 5,
    tagline: 'PAN-INDIA & GLOBAL REACH',
    title: 'Technology for India and Global Businesses',
    highlightText: 'Solutions for startups, SMEs, enterprises and institutions.',
    subtitle: 'Navi Mumbai headquarters with national and overseas delivery.',
    description:
      'Serving municipal corporations, manufacturing leaders, and international partners with rigorous technology standards, transparent milestones, and steadfast engineering integrity.',
    primaryCtaText: 'Pan-India Services',
    primaryCtaLink: '/locations',
    secondaryCtaText: 'Global Delivery',
    secondaryCtaLink: '/about',
    badgeIcon: <Globe2 className="w-4 h-4 text-amber-400" />,
    bgGradient: 'from-[#040F24] via-[#0B2A5B] to-[#071A3D]',
    stats: [
      { label: 'Corporate HQ', value: 'Navi Mumbai' },
      { label: 'Coverage', value: 'Pan-India' },
      { label: 'Delivery Model', value: 'Hybrid Onsite/Remote' },
    ],
  },
];

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const totalSlides = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay (5.5s)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (Math.abs(distance) > 50) {
      if (distance > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section
      aria-label="Hero Showcase Slider"
      className="relative w-full overflow-hidden bg-[#071A3D] text-white pt-24 pb-16 md:pt-32 md:pb-24 border-b border-amber-500/20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Decorative Grid and Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[480px]">
          {/* Main Slide Content */}
          <div className="lg:col-span-8 space-y-6 animate-fadeIn transition-all duration-500">
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-wider uppercase">
              {slide.badgeIcon}
              <span>{slide.tagline}</span>
            </div>

            {/* Title & Highlight */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white leading-tight">
                {slide.title}
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-gradient-saffron leading-snug">
                {slide.highlightText}
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {slide.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold shadow-lg shadow-amber-500/25 px-6 sm:px-8 cursor-pointer"
              >
                <Link to={slide.primaryCtaLink}>
                  <span>{slide.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                size="lg"
                className="border border-white/60 bg-white/5 hover:bg-white/10 text-white hover:text-amber-300 cursor-pointer"
              >
                <Link to={slide.secondaryCtaLink}>
                  <span>{slide.secondaryCtaText}</span>
                </Link>
              </Button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4 ml-1"
              >
                WhatsApp Quick Connect: +91 90047 63926
              </a>
            </div>

            {/* Live Indicators / Value Props */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-800">
              {slide.stats.map((stat, i) => (
                <div key={i} className="space-y-0.5">
                  <div className="text-xs text-slate-400 uppercase tracking-wider">{stat.label}</div>
                  <div className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                    <span>{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Card with Slide Indicators */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="relative rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/15 p-6 backdrop-blur-md shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  Overview & Focus
                </span>
                <span className="text-xs text-slate-300 font-mono">
                  0{slide.id} / 0{totalSlides}
                </span>
              </div>

              <div className="space-y-3">
                <div className="text-xs text-amber-300 font-semibold uppercase tracking-wider">
                  Key Strategic Value
                </div>
                <p className="text-sm text-slate-200 leading-relaxed font-medium">
                  {slide.subtitle}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
                <div className="text-xs text-slate-400">Official Municipal & Corporate Deployments</div>
                <div className="text-xs text-amber-300 font-medium">
                  Panvel Municipal Corporation (PMC) • Ulhasnagar (UMC) • Shiv Shakkti • Jett4 • Bhairaav
                </div>
              </div>

              {/* Slide Navigation Controls */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="p-2 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="p-2 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071A3D] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, index) => (
                    <button
                      key={s.id}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                        currentSlide === index
                          ? 'w-7 bg-amber-400'
                          : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
