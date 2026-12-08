import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { sanitizeUrl } from '../lib/defaults';
import type { TeamInfo } from '../types/cms';
import { OptimizedImage } from './OptimizedImage';

interface TeamSectionProps {
  teamInfo: TeamInfo;
  onTalkWithArunmani: () => void;
}

export function TeamSection({
  teamInfo,
  onTalkWithArunmani,
}: TeamSectionProps) {
  const [photoError, setPhotoError] = useState(false);
  const safePhoto = sanitizeUrl(teamInfo.photoUrl);

  useEffect(() => {
    setPhotoError(false);
  }, [safePhoto]);

  const showPhoto = Boolean(safePhoto) && !photoError;

  return (
    <section
      id="team"
      className="relative py-20 sm:py-28 burgundy-section-velvet border-t border-[#64172D] cv-auto"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT on Desktop / FIRST on Mobile: Team Photograph when available */}
          {showPhoto && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="burgundy-card-elevated rounded-2xl p-2.5 sm:p-3 h-full flex flex-col">
                <div className="group relative aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-xl overflow-hidden bg-[#16050B] min-h-[280px] sm:min-h-[360px]">
                  <OptimizedImage
                    src={safePhoto}
                    alt="THE DIGITAL GOAT performance marketing team in Tamil Nadu"
                    sizes="(max-width: 1024px) 92vw, 460px"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16050B]/88 via-[#16050B]/15 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C43D63]">
                      THE DIGITAL GOAT · Tamil Nadu
                    </p>
                    <p className="font-display mt-1 text-base font-bold text-[#F7E8D5]">
                      Dedicated Real Estate Performance Specialists
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* RIGHT on Desktop / FULL WIDTH if no photo: Introduction & 6 Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className={`${showPhoto ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col justify-between`}
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
                Leadership & Execution
              </p>
              <h2 className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] font-bold tracking-tight text-[#F7E8D5] text-balance">
                {teamInfo.headline}
              </h2>
              <p className="mt-3 text-lg sm:text-xl font-semibold text-[#F7E8D5]/90">
                {teamInfo.subheadline}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#D8C3C6] leading-relaxed max-w-2xl">
                {teamInfo.description}
              </p>

              {/* OUR EXPERIENCE SPEAKS */}
              <div className="mt-8 pt-7 border-t border-[#64172D]">
                <h3 className="font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#C43D63]">
                  Our Experience Speaks
                </h3>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
                  {teamInfo.stats.map((stat) => (
                    <div
                      key={stat.id}
                      className="burgundy-card-elevated burgundy-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                    >
                      <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#F7E8D5] tracking-tight">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#D8C3C6] leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {teamInfo.disclaimer && (
                  <p className="mt-4 text-[11px] sm:text-xs text-[#D8C3C6]/65 leading-relaxed">
                    * {teamInfo.disclaimer}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onTalkWithArunmani}
                className="btn-cream w-full sm:w-auto px-7 py-4 text-sm inline-flex items-center justify-center gap-2.5 min-h-[52px] whitespace-nowrap cursor-pointer"
              >
                <span>{teamInfo.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
