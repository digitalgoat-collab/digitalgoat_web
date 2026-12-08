import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import type { SiteSettings } from '../types/cms';

interface BuyerJourneySectionProps {
  settings: SiteSettings;
  onUnlockMethod: () => void;
}

const METHOD_STAGES = [
  {
    code: '01',
    name: 'Scroll-Stopping Property Positioning',
    detail:
      'Region-calibrated Tamil & English creative hooks tailored for layout, villa, and apartment buyers.',
  },
  {
    code: '02',
    name: 'Intent-Filtered Buyer Funnel',
    detail:
      'Structured qualification touchpoints that separate casual browsers from serious site-visit prospects.',
  },
  {
    code: '03',
    name: 'Sales-Ready Site Visit Pipeline',
    detail:
      'Systematic follow-up cadence supporting your sales team in confirming weekend and weekday property visits.',
  },
  {
    code: '04',
    name: 'Booking Attribution & Scale',
    detail:
      'Continuous budget reallocation toward creatives and buyer segments driving measurable booking outcomes.',
  },
];

export function BuyerJourneySection({
  settings,
  onUnlockMethod,
}: BuyerJourneySectionProps) {
  return (
    <section
      id="buyer-journey-method"
      className="relative py-20 sm:py-28 burgundy-section-deep border-t border-[#64172D] overflow-hidden cv-auto"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-4xl h-[420px] rounded-full opacity-35 sm:opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(196,61,99,0.22) 0%, rgba(128,15,50,0.32) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="burgundy-card rounded-[20px] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
                <Lock className="w-3.5 h-3.5" />
                <span>Exclusive Playbook</span>
              </p>

              <h2 className="font-display mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7E8D5] leading-tight text-balance">
                {settings.buyerJourneyHeadline}
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#D8C3C6] leading-relaxed">
                {settings.buyerJourneyDescription}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onUnlockMethod}
                  className="btn-cream w-full sm:w-auto px-6 py-4 text-sm inline-flex items-center justify-center gap-2.5 min-h-[52px] whitespace-nowrap cursor-pointer"
                >
                  <span>{settings.buyerJourneyCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </motion.div>

            {/* Right Visual Representation of the Buyer Journey */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="space-y-3">
                {METHOD_STAGES.map((stage, idx) => (
                  <div
                    key={stage.code}
                    className="rounded-2xl bg-[#3A0B1C] border border-[#C43D63]/25 hover:border-[#C43D63]/60 transition-colors duration-200 p-4 sm:p-5 flex items-start gap-4"
                  >
                    <span className="font-mono tabular-nums text-xs font-bold text-[#240711] bg-[#F7E8D5] rounded-lg w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">
                      {stage.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#F7E8D5]">
                        {stage.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#D8C3C6] leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                    <span className="hidden sm:inline font-mono tabular-nums text-[11px] text-[#D8C3C6]/70 shrink-0">
                      Stage {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
