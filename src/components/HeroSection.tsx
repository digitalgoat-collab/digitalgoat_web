import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { SiteSettings } from '../types/cms';

interface HeroSectionProps {
  settings: SiteSettings;
  onOpenStrategyCall: () => void;
  hasResults: boolean;
}

function renderHeadlineWithHighlight(headline: string, highlight: string) {
  if (!highlight || !headline.includes(highlight)) {
    return <span className="text-[#F7E8D5]">{headline}</span>;
  }
  const index = headline.indexOf(highlight);
  const before = headline.slice(0, index);
  const after = headline.slice(index + highlight.length);
  return (
    <>
      <span className="text-[#F7E8D5]">{before}</span>
      <span className="italic text-[#F7E8D5] decoration-[#C43D63]/70 underline decoration-[2px] underline-offset-[8px]">
        {highlight}
      </span>
      <span className="text-[#F7E8D5]">{after}</span>
    </>
  );
}

export function HeroSection({
  settings,
  onOpenStrategyCall,
  hasResults,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[92svh] sm:min-h-[100svh] flex items-center dot-matrix-hero pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Subtle Radial-Faded Dot-Matrix Texture Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-dot-overlay opacity-75 sm:opacity-100"
      />

      {/* Soft Ambient Burgundy & Rose Glow Effects */}
      <div
        aria-hidden="true"
        className="animate-glow-drift pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[92vw] max-w-5xl h-[460px] rounded-full blur-[140px] opacity-40 sm:opacity-65"
        style={{
          background:
            'radial-gradient(circle, rgba(128,15,50,0.68) 0%, rgba(58,11,28,0.34) 54%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-6 right-[8%] w-[420px] h-[300px] rounded-full blur-[130px] opacity-28"
        style={{
          background:
            'radial-gradient(circle, rgba(196,61,99,0.45) 0%, rgba(128,15,50,0.22) 55%, transparent 80%)',
        }}
      />

      {/* Minimal Abstract Glowing Curved SVG Lines Behind Content */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45 sm:opacity-75"
      >
        <defs>
          <linearGradient id="hero-arc-primary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#800F32" stopOpacity="0" />
            <stop offset="48%" stopColor="#C43D63" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#800F32" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-arc-secondary" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C43D63" stopOpacity="0" />
            <stop offset="50%" stopColor="#800F32" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#C43D63" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-arc-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Large framing curved orbits staying cleanly clear of central typography */}
        <circle
          cx="180"
          cy="760"
          r="430"
          stroke="url(#hero-arc-primary)"
          strokeWidth="1.2"
          filter="url(#hero-arc-glow)"
        />
        <circle
          cx="1290"
          cy="170"
          r="390"
          stroke="url(#hero-arc-primary)"
          strokeWidth="1.15"
          filter="url(#hero-arc-glow)"
        />
        <path
          d="M -120 690 C 260 540, 560 880, 980 730 C 1220 645, 1360 540, 1560 440"
          stroke="url(#hero-arc-secondary)"
          strokeWidth="1.25"
        />
        <path
          d="M -80 210 C 260 65, 580 140, 860 45 C 1100 -35, 1320 60, 1520 140"
          stroke="url(#hero-arc-secondary)"
          strokeWidth="1.1"
        />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start lg:items-center lg:text-center"
        >
          <p className="font-mono text-[11px] sm:text-xs font-medium text-[#C43D63] tracking-[0.18em] uppercase">
            Tamil Nadu Real Estate Performance Marketing Agency
          </p>

          <h1 className="font-display mt-5 sm:mt-6 text-[2.25rem] leading-[1.12] sm:text-5xl lg:text-[4rem] lg:leading-[1.08] font-bold tracking-tight text-balance max-w-4xl text-[#F7E8D5]">
            {renderHeadlineWithHighlight(
              settings.heroHeadline,
              settings.heroHighlight,
            )}
          </h1>

          {/* Refined Selective Glass Tagline */}
          <div className="mt-6 sm:mt-8 w-full sm:w-auto">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#C43D63]/35 bg-[#3A0B1C]/55 backdrop-blur-md px-4 py-3 sm:px-6 sm:py-3.5 shadow-[0_14px_34px_-16px_rgba(128,15,50,0.6)]">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-6 sm:w-8 rounded-full bg-[#C43D63] shrink-0"
              />
              <p className="text-sm sm:text-base font-semibold tracking-tight text-[#F7E8D5] text-left sm:text-center">
                {settings.heroTagline.replace(/^—\s*/, '')}
              </p>
            </div>
          </div>

          <p className="mt-6 sm:mt-7 text-sm sm:text-base lg:text-lg text-[#D8C3C6] leading-relaxed max-w-2xl">
            {settings.heroSubheadline}
          </p>

          {/* Primary Cream CTA & Secondary Cream Outline CTA */}
          <div className="mt-8 sm:mt-10 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onOpenStrategyCall}
              className="btn-cream px-7 py-4 text-sm sm:text-[0.95rem] inline-flex items-center justify-center gap-2.5 min-h-[54px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{settings.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={hasResults ? '#results' : '#process'}
              className="btn-outline-cream px-7 py-4 text-sm sm:text-[0.95rem] font-semibold inline-flex items-center justify-center gap-2 min-h-[54px] whitespace-nowrap shrink-0"
            >
              <span>
                {hasResults ? settings.heroSecondaryCta : 'EXPLORE OUR METHOD'}
              </span>
              <ArrowDownRight className="w-4 h-4 text-[#C43D63] shrink-0" />
            </a>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-[#D8C3C6]/80 leading-relaxed max-w-xl">
            {settings.heroBelowCta}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
