import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { sanitizeUrl } from '../lib/defaults';
import { useInViewport } from '../lib/useMediaQuery';
import type { PortfolioCreative, PortfolioVideo } from '../types/cms';
import { OptimizedImage } from './OptimizedImage';

interface PortfolioSectionProps {
  videos: PortfolioVideo[];
  creatives: PortfolioCreative[];
  onPlayVideo: (video: PortfolioVideo) => void;
  onOpenCreativeLightbox: (
    images: { url: string; title: string; subtitle: string }[],
    startIndex: number,
  ) => void;
}

function getCircularOffset(
  index: number,
  active: number,
  length: number,
): number {
  if (length <= 1) return 0;
  let diff = (index - active + length) % length;
  if (diff > length / 2) diff -= length;
  return diff;
}

export function PortfolioSection({
  videos,
  creatives,
  onPlayVideo,
  onOpenCreativeLightbox,
}: PortfolioSectionProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const markBrokenImage = (url: string) => {
    setBrokenImages((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const validVideos = useMemo(
    () =>
      videos.filter(
        (v) =>
          Boolean(sanitizeUrl(v.videoUrl)) && Boolean(v.projectName?.trim()),
      ),
    [videos],
  );

  const validCreatives = useMemo(
    () =>
      creatives.filter((c) => {
        const safeUrl = sanitizeUrl(c.imageUrl);
        return (
          Boolean(safeUrl) &&
          !brokenImages[safeUrl] &&
          Boolean(c.projectName?.trim())
        );
      }),
    [creatives, brokenImages],
  );

  const ringVideos = useMemo(() => {
    if (validVideos.length === 0) return [];
    if (validVideos.length >= 5 || validVideos.length === 1) return validVideos;
    return Array.from({ length: Math.max(5, validVideos.length * 2) }, (_, i) => ({
      ...validVideos[i % validVideos.length],
      _ringKey: `${validVideos[i % validVideos.length].id}-r${i}`,
    }));
  }, [validVideos]);

  const videoStageRef = useRef<HTMLDivElement | null>(null);
  const videoStageInView = useInViewport(videoStageRef, '100px 0px');

  const [videoIdx, setVideoIdx] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const videoTouchStartX = useRef<number | null>(null);

  const [creativeIdx, setCreativeIdx] = useState(0);
  const creativeTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    setVideoIdx((prev) =>
      ringVideos.length > 0 ? prev % ringVideos.length : 0,
    );
  }, [ringVideos.length]);

  useEffect(() => {
    setCreativeIdx((prev) =>
      validCreatives.length > 0 ? prev % validCreatives.length : 0,
    );
  }, [validCreatives.length]);

  const nextVideo = useCallback(() => {
    if (ringVideos.length <= 1) return;
    setVideoIdx((prev) => (prev + 1) % ringVideos.length);
  }, [ringVideos.length]);

  const prevVideo = useCallback(() => {
    if (ringVideos.length <= 1) return;
    setVideoIdx((prev) => (prev - 1 + ringVideos.length) % ringVideos.length);
  }, [ringVideos.length]);

  const nextCreative = useCallback(() => {
    if (validCreatives.length <= 1) return;
    setCreativeIdx((prev) => (prev + 1) % validCreatives.length);
  }, [validCreatives.length]);

  const prevCreative = useCallback(() => {
    if (validCreatives.length <= 1) return;
    setCreativeIdx(
      (prev) => (prev - 1 + validCreatives.length) % validCreatives.length,
    );
  }, [validCreatives.length]);

  useEffect(() => {
    if (videoPaused || !videoStageInView || ringVideos.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(nextVideo, 2800);
    return () => window.clearInterval(timer);
  }, [videoPaused, videoStageInView, ringVideos.length, nextVideo]);

  if (validVideos.length === 0 && validCreatives.length === 0) {
    return null;
  }

  const lightboxList = validCreatives.map((c) => ({
    url: sanitizeUrl(c.imageUrl),
    title: `${c.clientName} — ${c.projectName}`,
    subtitle: `${c.category} · ${c.city}`,
  }));

  const activeCreative = validCreatives[creativeIdx] || validCreatives[0];

  return (
    <section
      id="works"
      className="relative py-20 sm:py-28 burgundy-section-velvet border-t border-[#64172D] overflow-hidden cv-auto"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
            Performance Creative Studio
          </p>
          <h2 className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance">
            Our Creative Works
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#D8C3C6]">
            Creativity That Captures Attention. Marketing That Drives Action.
          </p>
        </motion.div>

        {/* SHOWCASE A: VIDEO WORKS — 3D PERSPECTIVE 9:16 VERTICAL CAROUSEL */}
        {validVideos.length > 0 && (
          <div className="mt-12 sm:mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7E8D5]">
                  Video Works
                </h3>
                <p className="text-xs sm:text-sm text-[#D8C3C6]/85 mt-1">
                  Vertical 9:16 property reels and ad films engineered for
                  mobile feeds — tap the active reel to play.
                </p>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs text-[#D8C3C6]/80">
                  {validVideos.length}{' '}
                  {validVideos.length === 1 ? 'reel' : 'reels'} (9:16)
                </span>
                {ringVideos.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevVideo}
                      aria-label="Previous video reel"
                      className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B]/90 flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextVideo}
                      aria-label="Next video reel"
                      className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B]/90 flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 3D Perspective Stage */}
            <div
              ref={videoStageRef}
              className="relative mt-8 sm:mt-10 h-[440px] sm:h-[520px] md:h-[560px] flex items-center justify-center select-none overflow-hidden"
              style={{ perspective: '1300px' }}
              onMouseEnter={() => setVideoPaused(true)}
              onMouseLeave={() => setVideoPaused(false)}
              onTouchStart={(e) => {
                setVideoPaused(true);
                videoTouchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (videoTouchStartX.current !== null) {
                  const delta =
                    e.changedTouches[0].clientX - videoTouchStartX.current;
                  if (delta < -40) nextVideo();
                  else if (delta > 40) prevVideo();
                }
                videoTouchStartX.current = null;
                setVideoPaused(false);
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[420px] h-96 sm:h-[460px] rounded-full opacity-40 sm:opacity-60"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(196,61,99,0.28) 0%, rgba(128,15,50,0.34) 40%, transparent 72%)',
                }}
              />

              <div className="relative w-full h-full flex items-center justify-center">
                {ringVideos.map((vid, idx) => {
                  const offset = getCircularOffset(
                    idx,
                    videoIdx,
                    ringVideos.length,
                  );
                  const absOffset = Math.abs(offset);
                  if (absOffset > 2) return null;

                  const isCenter = offset === 0;
                  const thumb = sanitizeUrl(vid.thumbnailUrl);

                  const translateX =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? 84
                        : offset === -1
                          ? -84
                          : offset === 2
                            ? 152
                            : -152;
                  const scale =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.85 : 0.7;
                  const rotateY =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? -20
                        : offset === -1
                          ? 20
                          : offset === 2
                            ? -32
                            : 32;
                  const opacity =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.42;
                  const zIndex =
                    absOffset === 0 ? 30 : absOffset === 1 ? 20 : 10;

                  const ringKey =
                    '_ringKey' in vid
                      ? String(
                          (vid as PortfolioVideo & { _ringKey: string })
                            ._ringKey,
                        )
                      : vid.id;

                  return (
                    <motion.article
                      key={ringKey}
                      animate={{
                        x: `${translateX}%`,
                        scale,
                        rotateY,
                        opacity,
                      }}
                      transition={{
                        duration: 0.55,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        zIndex,
                        transformStyle: 'preserve-3d',
                      }}
                      className={`absolute w-[228px] sm:w-[264px] md:w-[286px] aspect-[9/16] rounded-[20px] overflow-hidden border transition-shadow duration-300 ${
                        isCenter
                          ? 'border-[#C43D63]/75 shadow-[0_24px_65px_-12px_rgba(0,0,0,0.88),0_0_38px_-10px_rgba(196,61,99,0.38)]'
                          : 'border-[#64172D] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isCenter) onPlayVideo(vid);
                          else setVideoIdx(idx);
                        }}
                        aria-label={
                          isCenter
                            ? `Play 9:16 video reel for ${vid.projectName}`
                            : `Focus video reel ${vid.projectName}`
                        }
                        className="group relative w-full h-full bg-[#16050B] block text-left cursor-pointer"
                      >
                        {thumb && !brokenImages[thumb] ? (
                          <OptimizedImage
                            src={thumb}
                            alt={`${vid.clientName} — ${vid.projectName} vertical reel`}
                            sizes="(max-width: 640px) 228px, 286px"
                            onError={() => markBrokenImage(thumb)}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#3A0B1C] to-[#16050B] p-5 text-center">
                            <span className="text-xs font-semibold text-[#F7E8D5]">
                              {vid.projectName}
                            </span>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#16050B] via-[#16050B]/25 to-[#16050B]/35" />

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-[#F7E8D5]">
                          <span className="text-[#F7E8D5] font-semibold">
                            9:16 Reel
                          </span>
                          <span className="text-[#D8C3C6] truncate max-w-[120px]">
                            {vid.city}
                          </span>
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={`rounded-full flex items-center justify-center transition-all duration-200 ${
                              isCenter
                                ? 'w-16 h-16 bg-[#F7E8D5] text-[#240711] shadow-[0_0_32px_rgba(128,15,50,0.65)] group-hover:scale-105'
                                : 'w-12 h-12 bg-[#16050B]/75 border border-[#F7E8D5]/30 text-[#F7E8D5]'
                            }`}
                          >
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="text-[11px] font-medium text-[#C43D63] truncate">
                            {vid.clientName}
                          </p>
                          <h4 className="font-display mt-0.5 text-sm sm:text-base font-bold text-[#F7E8D5] leading-snug line-clamp-2">
                            {vid.projectName}
                          </h4>
                          <p className="mt-1.5 text-[11px] text-[#D8C3C6]/80">
                            {isCenter
                              ? 'Tap to watch full reel'
                              : 'Tap to focus'}
                          </p>
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            {validVideos.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2">
                {validVideos.map((v, i) => {
                  const isActive = videoIdx % validVideos.length === i;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVideoIdx(i)}
                      aria-label={`View video ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#F7E8D5]'
                          : 'w-2 bg-[#64172D] hover:bg-[#C43D63]'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* SHOWCASE B: IMAGE CREATIVES — LAYERED OVERLAPPING PORTFOLIO */}
        {validCreatives.length > 0 && (
          <div
            className={
              validVideos.length > 0
                ? 'mt-20 sm:mt-28 pt-16 sm:pt-20 border-t border-[#64172D]'
                : 'mt-12 sm:mt-16'
            }
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7E8D5]">
                  Image Creatives
                </h3>
                <p className="text-xs sm:text-sm text-[#D8C3C6]/85 mt-1">
                  Layered static ad creatives, launch posters, and retargeting
                  visuals — click any design to focus or inspect full size.
                </p>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs text-[#D8C3C6]/80">
                  {validCreatives.length}{' '}
                  {validCreatives.length === 1 ? 'creative' : 'creatives'}
                </span>
                {validCreatives.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevCreative}
                      aria-label="Previous creative"
                      className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B]/90 flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextCreative}
                      aria-label="Next creative"
                      className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B]/90 flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div
              className="relative mt-10 sm:mt-12 rounded-[20px] border border-[#64172D] bg-[#16050B]/88 px-4 py-10 sm:px-8 sm:py-14 overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]"
              onTouchStart={(e) => {
                creativeTouchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (creativeTouchStartX.current !== null) {
                  const delta =
                    e.changedTouches[0].clientX - creativeTouchStartX.current;
                  if (delta < -40) nextCreative();
                  else if (delta > 40) prevCreative();
                }
                creativeTouchStartX.current = null;
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full opacity-35 sm:opacity-50"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(196,61,99,0.22) 0%, rgba(128,15,50,0.32) 45%, transparent 74%)',
                }}
              />

              <div className="relative h-[340px] sm:h-[420px] md:h-[460px] flex items-center justify-center">
                {validCreatives.map((creative, idx) => {
                  const offset = getCircularOffset(
                    idx,
                    creativeIdx,
                    validCreatives.length,
                  );
                  const absOffset = Math.abs(offset);
                  if (absOffset > 2) return null;

                  const isCenter = offset === 0;
                  const imgUrl = sanitizeUrl(creative.imageUrl);

                  const translateX =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? 66
                        : offset === -1
                          ? -66
                          : offset === 2
                            ? 114
                            : -114;
                  const translateY =
                    absOffset === 0 ? 0 : absOffset === 1 ? 18 : 34;
                  const rotateZ =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? 6.5
                        : offset === -1
                          ? -6.5
                          : offset === 2
                            ? 12
                            : -12;
                  const scale =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.74;
                  const opacity =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.78 : 0.42;
                  const zIndex =
                    absOffset === 0 ? 30 : absOffset === 1 ? 20 : 10;

                  return (
                    <motion.div
                      key={creative.id}
                      animate={{
                        x: `${translateX}%`,
                        y: translateY,
                        rotate: rotateZ,
                        scale,
                        opacity,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ zIndex }}
                      className={`absolute w-[250px] sm:w-[320px] md:w-[360px] aspect-[4/4.3] rounded-2xl overflow-hidden border bg-[#240711] ${
                        isCenter
                          ? 'border-[#C43D63]/75 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.92),0_0_38px_-10px_rgba(196,61,99,0.34)]'
                          : 'border-[#64172D] shadow-[0_24px_55px_-16px_rgba(0,0,0,0.88)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isCenter) {
                            onOpenCreativeLightbox(lightboxList, idx);
                          } else {
                            setCreativeIdx(idx);
                          }
                        }}
                        aria-label={
                          isCenter
                            ? `Open full-size view for ${creative.projectName}`
                            : `Bring ${creative.projectName} to center`
                        }
                        className="group relative w-full h-full block text-left cursor-pointer"
                      >
                        <OptimizedImage
                          src={imgUrl}
                          alt={`${creative.clientName} — ${creative.projectName} ${creative.category}`}
                          sizes="(max-width: 640px) 250px, 360px"
                          onError={() => markBrokenImage(imgUrl)}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#16050B]/92 via-[#16050B]/15 to-transparent" />

                        {isCenter && (
                          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-[10px] bg-[#16050B]/85 border border-[#C43D63]/55 px-3 py-1.5 text-xs font-semibold text-[#F7E8D5]">
                            <Expand className="w-3.5 h-3.5 text-[#C43D63]" />
                            <span>Full Preview</span>
                          </span>
                        )}

                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="text-[11px] font-semibold text-[#C43D63]">
                            {creative.category}
                          </p>
                          <h4 className="font-display mt-0.5 text-sm sm:text-base font-bold text-[#F7E8D5] leading-snug truncate">
                            {creative.projectName}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#D8C3C6] truncate">
                            {creative.clientName} · {creative.city}
                          </p>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {activeCreative && (
                <div className="relative z-10 mt-8 pt-6 border-t border-[#64172D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#C43D63] font-semibold">
                      {activeCreative.category} · {activeCreative.city}
                    </p>
                    <p className="font-display mt-1 text-base sm:text-lg font-bold text-[#F7E8D5]">
                      {activeCreative.clientName} — {activeCreative.projectName}
                    </p>
                    {activeCreative.description && (
                      <p className="mt-1 text-xs sm:text-sm text-[#D8C3C6] max-w-2xl">
                        {activeCreative.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCreativeLightbox(lightboxList, creativeIdx)
                      }
                      className="btn-outline-cream px-4 py-2.5 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <Expand className="w-3.5 h-3.5 text-[#C43D63]" />
                      <span>Inspect Full Size</span>
                    </button>
                  </div>
                </div>
              )}

              {validCreatives.length > 1 && (
                <div className="relative z-10 mt-5 flex items-center justify-center gap-2">
                  {validCreatives.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCreativeIdx(idx)}
                      aria-label={`Select creative ${idx + 1}: ${c.projectName}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === creativeIdx
                          ? 'w-7 bg-[#F7E8D5]'
                          : 'w-2 bg-[#64172D] hover:bg-[#C43D63]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
