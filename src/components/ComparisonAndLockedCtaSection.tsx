import React, { useState } from 'react';
import { ArrowDown, Check, Lock, Minus, Unlock } from 'lucide-react';
import { motion } from 'motion/react';

interface ComparisonAndLockedCtaSectionProps {
  onNavigateToMethod: () => void;
}

const WITHOUT_METHOD_POINTS = [
  'Campaign budget wasted',
  'Random enquiries',
  'Unqualified leads',
  'No proper optimisation',
  'Poor follow-up structure',
  'Month ends with zero bookings',
];

const WITH_METHOD_POINTS = [
  'Business-specific campaigns',
  'Powerful strategic creatives',
  'Actual buyer-focused targeting',
  'Buyer qualification questions',
  'Daily campaign optimisation',
  'Structured follow-up process',
  'Better opportunities for property bookings',
];

export function ComparisonAndLockedCtaSection({
  onNavigateToMethod,
}: ComparisonAndLockedCtaSectionProps) {
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section
      id="comparison"
      className="relative py-20 sm:py-28 burgundy-section-velvet border-t border-[#64172D] overflow-hidden cv-auto"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-24 right-0 w-[48vw] max-w-xl h-[460px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(128,15,50,0.5) 0%, rgba(58,11,28,0.2) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
            Buyer Journey Method Comparison
          </p>
          <h2 className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance leading-tight">
            30 Days. Thousands Spent.{' '}
            <span className="italic text-[#C43D63]">Still No Bookings?</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#D8C3C6] leading-relaxed max-w-2xl">
            Your property deserves more than just enquiries. Our Buyer Journey
            Method combines strategic campaigns, powerful creatives, buyer
            filtering and daily optimisation to move potential buyers closer to
            booking.
          </p>
        </motion.div>

        {/* COMPARISON PANELS */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* LEFT PANEL: WITHOUT OUR METHOD */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="rounded-[20px] border border-[#64172D]/80 bg-[#16050B] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-dashed border-[#64172D]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D8C3C6]/60">
                    Before · Disconnected Ads
                  </p>
                  <h3 className="font-display mt-1.5 text-xl sm:text-2xl font-bold text-[#D8C3C6]">
                    Without Our Method
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#D8C3C6]/60 shrink-0">
                  Ad-Hoc Spend
                </span>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#D8C3C6]/75 leading-relaxed">
                Generic boosted posts and unfiltered lead forms create noise for
                your sales team while draining monthly budgets.
              </p>

              <ul className="mt-6 space-y-3">
                {WITHOUT_METHOD_POINTS.map((point, idx) => (
                  <li
                    key={point}
                    className={`rounded-xl border border-dashed border-[#64172D]/75 bg-[#240711]/55 px-4 py-3.5 flex items-center gap-3.5 text-sm text-[#D8C3C6]/80 ${
                      idx % 2 === 1 ? 'sm:translate-x-2' : ''
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg border border-[#64172D] bg-[#16050B] flex items-center justify-center text-[#D8C3C6]/60 shrink-0">
                      <Minus className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-dashed border-[#64172D]/80 text-xs text-[#D8C3C6]/65">
              Result: High call fatigue, low site-visit turnout, unpredictable
              pipeline.
            </div>
          </motion.div>

          {/* RIGHT PANEL: WITH OUR METHOD */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-[20px] border border-[#C43D63]/50 bg-[#3A0B1C] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_24px_65px_-22px_rgba(128,15,50,0.65)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(196,61,99,0.42) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#64172D]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C43D63]">
                    After · Structured Growth System
                  </p>
                  <h3 className="font-display mt-1.5 text-xl sm:text-2xl font-bold text-[#F7E8D5]">
                    With Our Method
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#F7E8D5] shrink-0">
                  Buyer Journey
                </span>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#D8C3C6] leading-relaxed">
                A disciplined real estate marketing system aligning creative
                positioning, buyer filtering, and daily optimisation.
              </p>

              <ul className="mt-6 relative space-y-2.5">
                <div
                  aria-hidden="true"
                  className="absolute left-[27px] top-5 bottom-5 w-px bg-gradient-to-b from-[#C43D63]/75 via-[#800F32] to-[#C43D63]/50"
                />
                {WITH_METHOD_POINTS.map((point, idx) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative rounded-xl border border-[#64172D] hover:border-[#C43D63]/65 bg-[#240711]/90 px-4 py-3 flex items-center gap-3.5 text-sm text-[#F7E8D5] transition-colors duration-200"
                  >
                    <span className="relative z-10 w-6 h-6 rounded-lg bg-[#F7E8D5] text-[#240711] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                    </span>
                    <span className="font-medium leading-snug">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-7 pt-4 border-t border-[#64172D] text-xs text-[#F7E8D5]/90 font-medium">
              Outcome: Higher buyer intent, clearer sales conversations,
              stronger site-visit opportunities.
            </div>
          </motion.div>
        </div>

        {/* ============================================================
            SPECIAL LOCKED CTA: BUYER JOURNEY METHOD
           ============================================================ */}
        <motion.div
          id="unlock-buyer-journey"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.5 }}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          className={`mt-10 sm:mt-14 relative rounded-[20px] border p-7 sm:p-10 lg:p-12 text-center overflow-hidden transition-all duration-300 backdrop-blur-md ${
            ctaHovered
              ? 'border-[#C43D63]/80 bg-[#3A0B1C]/92 shadow-[0_0_65px_-16px_rgba(196,61,99,0.42)]'
              : 'border-[#64172D] bg-[#16050B]/92 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]'
          }`}
        >
          {/* Ambient Burgundy Halo */}
          <div
            aria-hidden="true"
            className="animate-pulse-burgundy pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] sm:w-[600px] h-[280px] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(196,61,99,0.24) 0%, rgba(128,15,50,0.34) 45%, transparent 74%)',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <motion.div
              animate={
                ctaHovered
                  ? { scale: 1.08, rotate: -6 }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`w-16 h-16 rounded-2xl border flex items-center justify-center transition-colors duration-200 ${
                ctaHovered
                  ? 'bg-[#F7E8D5] border-[#F7E8D5] text-[#240711] shadow-[0_0_32px_rgba(196,61,99,0.5)]'
                  : 'bg-[#3A0B1C] border-[#C43D63]/55 text-[#F7E8D5]'
              }`}
            >
              {ctaHovered ? (
                <Unlock className="w-7 h-7" />
              ) : (
                <Lock className="w-7 h-7" />
              )}
            </motion.div>

            <p className="font-display mt-5 text-lg sm:text-2xl font-bold text-[#F7E8D5] text-balance">
              Ready to stop wasting your marketing budget?
            </p>

            <button
              type="button"
              onClick={onNavigateToMethod}
              className="mt-6 btn-cream w-full sm:w-auto px-7 sm:px-9 py-4 text-xs sm:text-sm font-extrabold tracking-wide inline-flex items-center justify-center gap-2.5 min-h-[54px] whitespace-nowrap cursor-pointer group"
            >
              <span>UNLOCK YOUR BUYER JOURNEY METHOD</span>
              <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <p className="mt-4 text-xs sm:text-sm text-[#D8C3C6] leading-relaxed">
              Discover the system that moves enquiries towards real property
              buyers.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
