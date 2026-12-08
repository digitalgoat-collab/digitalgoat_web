import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { sanitizeUrl } from '../lib/defaults';
import type { Testimonial } from '../types/cms';
import { OptimizedImage } from './OptimizedImage';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

function getInitials(name: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const visibleTestimonials = testimonials.filter(
    (t) =>
      t.visible !== false &&
      Boolean(t.clientName?.trim()) &&
      Boolean(t.message?.trim()),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const markBrokenPhoto = (url: string) => {
    setBrokenPhotos((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  useEffect(() => {
    setActiveIndex((prev) =>
      visibleTestimonials.length > 0 ? prev % visibleTestimonials.length : 0,
    );
  }, [visibleTestimonials.length]);

  const handleNext = useCallback(() => {
    if (visibleTestimonials.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % visibleTestimonials.length);
  }, [visibleTestimonials.length]);

  const handlePrev = useCallback(() => {
    if (visibleTestimonials.length <= 1) return;
    setActiveIndex(
      (prev) =>
        (prev - 1 + visibleTestimonials.length) % visibleTestimonials.length,
    );
  }, [visibleTestimonials.length]);

  if (visibleTestimonials.length === 0) {
    return null;
  }

  const active = visibleTestimonials[activeIndex] || visibleTestimonials[0];
  const activePhotoUrl = sanitizeUrl(active.photoUrl);

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-28 burgundy-section-deep border-t border-[#64172D] overflow-hidden cv-auto"
    >
      {/* Subtle Ambient Burgundy Glow (pure radial gradient, zero GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-4xl h-[420px] rounded-full opacity-35 sm:opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(128,15,50,0.48) 0%, rgba(58,11,28,0.2) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
            Verified Client Voices
          </p>
          <h2 className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance">
            Client Testimonials
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#D8C3C6]">
            Real feedback from Tamil Nadu real estate builders, promoters, and
            developers growing with our Buyer Journey Method.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 relative">
          {/* Large Editorial Luxury Burgundy Testimonial Card */}
          <div
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current !== null) {
                const delta =
                  e.changedTouches[0].clientX - touchStartX.current;
                if (delta < -40) handleNext();
                else if (delta > 40) handlePrev();
              }
              touchStartX.current = null;
            }}
            className="relative rounded-[20px] sm:rounded-[28px] border border-[#C43D63]/30 bg-gradient-to-b from-[#3A0B1C]/92 via-[#240711]/95 to-[#16050B]/98 backdrop-blur-md px-6 py-12 sm:px-14 sm:py-16 lg:px-20 lg:py-20 overflow-hidden shadow-[0_30px_90px_-28px_rgba(0,0,0,0.9)]"
          >
            {/* Decorative Curved Line Art Backdrop */}
            <svg
              viewBox="0 0 960 520"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
            >
              <path
                d="M -40 420 C 160 290, 320 490, 520 350 C 700 220, 820 360, 1000 180"
                stroke="#C43D63"
                strokeOpacity="0.22"
                strokeWidth="1.4"
              />
              <path
                d="M -60 140 C 180 40, 340 240, 560 110 C 740 10, 860 120, 1020 40"
                stroke="#800F32"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle
                cx="104"
                cy="92"
                r="46"
                stroke="#C43D63"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <circle
                cx="858"
                cy="418"
                r="58"
                stroke="#C43D63"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </svg>

            {/* Testimonial Active Slide Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto"
              >
                <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#C43D63] uppercase">
                  CLIENT TESTIMONIAL
                </p>

                {active.heading && (
                  <h3 className="font-display mt-3 text-lg sm:text-2xl font-bold text-[#F7E8D5] text-balance">
                    {active.heading}
                  </h3>
                )}

                <blockquote className="mt-6 sm:mt-7 text-base sm:text-xl lg:text-[1.35rem] font-medium text-[#F7E8D5]/95 leading-relaxed sm:leading-[1.68] text-balance">
                  &ldquo;{active.message}&rdquo;
                </blockquote>

                {/* Client Profile Photo */}
                <div className="mt-8 sm:mt-10">
                  {activePhotoUrl && !brokenPhotos[activePhotoUrl] ? (
                    <OptimizedImage
                      src={activePhotoUrl}
                      alt={`${active.clientName} profile photo`}
                      sizes="80px"
                      onError={() => markBrokenPhoto(activePhotoUrl)}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#C43D63]/75 shadow-[0_0_28px_rgba(196,61,99,0.28)]"
                    />
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C43D63]/65 bg-[#3A0B1C] flex items-center justify-center font-mono text-lg font-bold text-[#F7E8D5]">
                      {getInitials(active.clientName)}
                    </div>
                  )}
                </div>

                {/* Client Name */}
                <p className="font-display mt-4 text-lg sm:text-xl font-bold text-[#F7E8D5]">
                  {active.clientName}
                </p>

                {/* Client City */}
                <p className="mt-0.5 text-xs sm:text-sm text-[#D8C3C6]">
                  {active.city}
                </p>

                {/* Five-Star Rating */}
                <div
                  className="mt-3.5 inline-flex items-center gap-1"
                  aria-label={`Rated ${active.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, idx) => {
                    const filled =
                      idx < Math.max(1, Math.min(5, active.rating));
                    return (
                      <Star
                        key={idx}
                        className={`w-4 h-4 sm:w-5 sm:h-5 ${
                          filled
                            ? 'text-[#F7E8D5] fill-[#F7E8D5]'
                            : 'text-[#64172D]'
                        }`}
                      />
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          {visibleTestimonials.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {visibleTestimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`View testimonial from ${t.clientName}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === activeIndex
                        ? 'w-8 bg-[#F7E8D5]'
                        : 'w-2 bg-[#64172D] hover:bg-[#C43D63]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
