import React, { useMemo, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { Campaign } from '../types/cms';

interface ResultsSectionProps {
  campaigns: Campaign[];
  onOpenStrategyCall: () => void;
}

interface CampaignResultCardProps {
  campaign: Campaign;
  index: number;
}

function CampaignResultCard({ campaign, index }: CampaignResultCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl border border-[#64172D] bg-[#16050B]/92 sm:bg-[#16050B]/75 sm:backdrop-blur-md overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#C43D63]/70 hover:shadow-[0_24px_48px_-20px_rgba(128,15,50,0.58)]"
    >
      {/* Subtle top rose highlight line on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C43D63]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Top Editorial Identity & Metrics */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Location & Editorial Index */}
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C43D63] font-semibold truncate">
              {campaign.city}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-xs tabular-nums text-[#D8C3C6]/50 group-hover:text-[#C43D63] transition-colors shrink-0"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Client / Company Name & Project Name */}
          <h3 className="mt-3 font-display text-2xl sm:text-[1.6rem] font-bold tracking-tight text-[#F7E8D5] leading-snug">
            {campaign.clientName}
          </h3>
          <p className="mt-1.5 text-sm text-[#D8C3C6]/90 leading-relaxed">
            {campaign.projectName}
          </p>
        </div>

        {/* 4 Key Performance Metrics with Hairline Dividers */}
        <dl className="mt-6 pt-5 border-t border-[#64172D] grid grid-cols-2 gap-x-5 gap-y-5">
          <div className="pr-2">
            <dt className="text-[11px] uppercase tracking-[0.06em] text-[#D8C3C6]/75 leading-tight">
              Total Leads Generated
            </dt>
            <dd className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#F7E8D5] tracking-tight">
              {campaign.totalLeads}
            </dd>
          </div>

          <div className="border-l border-[#64172D] pl-4">
            <dt className="text-[11px] uppercase tracking-[0.06em] text-[#D8C3C6]/75 leading-tight">
              Amount Spent
            </dt>
            <dd className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#F7E8D5] tracking-tight">
              {campaign.totalSpent}
            </dd>
          </div>

          <div className="pt-4 border-t border-[#64172D]/75 pr-2">
            <dt className="text-[11px] uppercase tracking-[0.06em] text-[#D8C3C6]/75 leading-tight">
              Site Visits
            </dt>
            <dd className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#F7E8D5] tracking-tight">
              {campaign.siteVisits}
            </dd>
          </div>

          <div className="pt-4 border-t border-[#64172D]/75 border-l border-[#64172D] pl-4">
            <dt className="text-[11px] uppercase tracking-[0.06em] text-[#D8C3C6]/75 leading-tight">
              Confirmed Bookings
            </dt>
            <dd className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#C43D63] tracking-tight">
              {campaign.bookings}
            </dd>
          </div>
        </dl>
      </div>

      {/* Bottom Highlight Strip: Deal Value Influenced */}
      <div className="px-6 sm:px-7 py-4 border-t border-[#64172D] bg-[#3A0B1C]/65 group-hover:bg-[#3A0B1C]/90 transition-colors flex items-baseline justify-between gap-3">
        <span className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[#D8C3C6]">
          Deal Value Influenced
        </span>
        <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#F7E8D5] tracking-tight">
          {campaign.dealValue}
        </span>
      </div>
    </motion.article>
  );
}

export function ResultsSection({
  campaigns,
  onOpenStrategyCall,
}: ResultsSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  const verifiedCampaigns = useMemo(
    () =>
      campaigns.filter(
        (c) =>
          !c.isDemo &&
          Boolean(c.clientName?.trim()) &&
          Boolean(c.projectName?.trim()),
      ),
    [campaigns],
  );

  if (verifiedCampaigns.length === 0) {
    return null;
  }

  const totalCount = verifiedCampaigns.length;

  function handleAllCampaignsClick() {
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <section
      id="results"
      aria-labelledby="selected-campaigns-heading"
      className="relative py-20 sm:py-28 lg:py-32 burgundy-section-velvet text-[#F7E8D5] border-t border-b border-[#64172D] overflow-x-clip cv-auto"
    >
      {/* Subtle Ambient Burgundy Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[380px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(128, 15, 50, 0.56) 0%, rgba(58, 11, 28, 0.24) 48%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-0 right-0 w-[480px] h-[360px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(196, 61, 99, 0.34) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* LEFT COLUMN: Fixed Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#D8C3C6]">
                <span className="text-[#C43D63] mr-1.5">/</span>
                OUR RESULTS
              </p>

              <h2
                id="selected-campaigns-heading"
                className="mt-4 font-['Barlow_Condensed',sans-serif] text-5xl sm:text-6xl xl:text-[4.5rem] font-extrabold uppercase tracking-[-0.01em] leading-[0.9] text-[#F7E8D5] text-balance"
              >
                SELECTED
                <br />
                CAMPAIGNS
              </h2>

              <p className="mt-5 text-sm sm:text-[15px] text-[#D8C3C6] leading-relaxed max-w-[30ch]">
                Real Estate Campaigns. Real Performance. Measurable Growth.
              </p>

              {/* Single Burgundy Accent Campaign Filter Button */}
              <div className="mt-8">
                <button
                  type="button"
                  aria-pressed={true}
                  onClick={handleAllCampaignsClick}
                  className="min-h-[46px] px-5 py-3 rounded-[10px] bg-[#800F32] border border-[#C43D63]/75 text-[#F7E8D5] text-xs font-mono font-semibold uppercase tracking-[0.14em] whitespace-nowrap inline-flex items-center justify-between gap-4 shadow-[0_14px_30px_-12px_rgba(128,15,50,0.75)] hover:bg-[#800F32]/90 hover:border-[#C43D63] transition-all duration-200 cursor-pointer"
                >
                  <span>ALL CAMPAIGNS — {totalCount}</span>
                </button>
              </div>
            </div>

            {/* Minimal Editorial Footer Anchor on Left Column */}
            <div className="mt-10 lg:mt-16 pt-6 border-t border-[#64172D] space-y-4">
              <p className="text-xs text-[#D8C3C6]/80 leading-relaxed">
                {totalCount} verified client{' '}
                {totalCount === 1 ? 'campaign' : 'campaigns'} featured · 100+
                brands served with our Proven Buyer Journey Method.
              </p>
              <button
                type="button"
                onClick={onOpenStrategyCall}
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#F7E8D5] hover:text-[#C43D63] transition-colors py-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Plan Your Campaign</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Image-Free 2-Column Campaign Results Grid */}
          <div ref={gridRef} className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {verifiedCampaigns.map((campaign, idx) => (
                <CampaignResultCard
                  key={campaign.id}
                  campaign={campaign}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
