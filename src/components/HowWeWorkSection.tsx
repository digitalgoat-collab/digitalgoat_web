import React, { useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DEFAULT_MIND_MAP_NODES } from '../lib/defaults';
import { useMediaQuery } from '../lib/useMediaQuery';
import type { MindMapNode } from '../types/cms';

interface HowWeWorkSectionProps {
  nodes: MindMapNode[];
}

interface PositionedNode {
  node: MindMapNode;
  index: number;
  xPct: number;
  yPct: number;
  depth: 'near' | 'mid' | 'far';
  floatDuration: number;
  floatDelay: number;
}

const PRESET_12_POSITIONS: {
  x: number;
  y: number;
  depth: 'near' | 'mid' | 'far';
}[] = [
  { x: 50, y: 9.5, depth: 'near' },
  { x: 72.5, y: 15.5, depth: 'mid' },
  { x: 86, y: 31.5, depth: 'far' },
  { x: 88, y: 50, depth: 'near' },
  { x: 86, y: 68.5, depth: 'mid' },
  { x: 72.5, y: 84.5, depth: 'far' },
  { x: 50, y: 90.5, depth: 'near' },
  { x: 27.5, y: 84.5, depth: 'mid' },
  { x: 14, y: 68.5, depth: 'far' },
  { x: 12, y: 50, depth: 'near' },
  { x: 14, y: 31.5, depth: 'mid' },
  { x: 27.5, y: 15.5, depth: 'far' },
];

function computeNodePositions(nodes: MindMapNode[]): PositionedNode[] {
  const count = nodes.length;
  return nodes.map((node, i) => {
    if (count === 12) {
      const p = PRESET_12_POSITIONS[i];
      return {
        node,
        index: i,
        xPct: p.x,
        yPct: p.y,
        depth: p.depth,
        floatDuration: 5.2 + (i % 4) * 0.7,
        floatDelay: (i % 6) * 0.35,
      };
    }

    const angle = -Math.PI / 2 + (i / Math.max(1, count)) * Math.PI * 2;
    const rx = count > 10 ? 38 : 35;
    const ry = count > 10 ? 40 : 38;
    const jitter = i % 2 === 0 ? 1.0 : 0.94;
    const xPct = Math.max(12, Math.min(88, 50 + Math.cos(angle) * rx * jitter));
    const yPct = Math.max(10, Math.min(90, 50 + Math.sin(angle) * ry * jitter));
    const depth: 'near' | 'mid' | 'far' =
      i % 3 === 0 ? 'near' : i % 3 === 1 ? 'mid' : 'far';

    return {
      node,
      index: i,
      xPct,
      yPct,
      depth,
      floatDuration: 5.2 + (i % 4) * 0.7,
      floatDelay: (i % 6) * 0.35,
    };
  });
}

function buildCurvedPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  idx: number,
): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const curveSign = idx % 2 === 0 ? 1 : -1;
  const bend = 0.12 * curveSign;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function HowWeWorkSection({ nodes }: HowWeWorkSectionProps) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const activeNodes = nodes.length > 0 ? nodes : DEFAULT_MIND_MAP_NODES;
  const [selectedId, setSelectedId] = useState<string>(
    activeNodes[0]?.id || 'mm-01',
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const desktopButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const positioned = useMemo(
    () => (isDesktop ? computeNodePositions(activeNodes) : []),
    [activeNodes, isDesktop],
  );

  const focusedId = hoveredId || selectedId;
  const activeNodeIndex = Math.max(
    0,
    activeNodes.findIndex((n) => n.id === focusedId),
  );
  const activeNode = activeNodes[activeNodeIndex] || activeNodes[0];

  const selectByIndex = (nextIndex: number, focusButton = false) => {
    const count = activeNodes.length;
    if (count === 0) return;
    const wrapped = (nextIndex + count) % count;
    const nextNode = activeNodes[wrapped];
    if (!nextNode) return;
    setSelectedId(nextNode.id);
    setHoveredId(null);
    if (focusButton) {
      desktopButtonRefs.current[wrapped]?.focus();
    }
  };

  const handleDesktopKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectByIndex(index + 1, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectByIndex(index - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectByIndex(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectByIndex(activeNodes.length - 1, true);
    }
  };

  const processCountLabel =
    activeNodes.length === 12
      ? '12 Integrated Growth Processes'
      : `${activeNodes.length} Integrated Growth Processes`;

  return (
    <section
      id="process"
      aria-labelledby="how-we-work-heading"
      className="relative py-20 sm:py-28 burgundy-section-deep border-t border-[#64172D] overflow-x-clip cv-auto"
    >
      {/* Subtle Ambient Burgundy Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-4xl h-[540px] rounded-full opacity-35 sm:opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(128,15,50,0.48) 0%, rgba(58,11,28,0.22) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
              OUR GROWTH FRAMEWORK
            </p>
            <h2
              id="how-we-work-heading"
              className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance leading-[1.12]"
            >
              How We Turn Property Enquiries Into{' '}
              <span className="italic text-[#C43D63]">
                Qualified Site Visits.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#D8C3C6] leading-relaxed max-w-2xl">
              From understanding your business to generating qualified enquiries
              and driving site visits, every stage works together to move
              property buyers closer to a decision.
            </p>
          </div>
          <p className="font-mono tabular-nums text-xs sm:text-sm text-[#D8C3C6]/80 shrink-0 lg:pb-1">
            {processCountLabel}
          </p>
        </motion.div>

        {isDesktop ? (
          /* ============================================================
              DESKTOP INTERACTIVE RADIAL ECOSYSTEM (lg+)
             ============================================================ */
          <div className="mt-12">
          <div
            role="region"
            aria-label="12 integrated growth processes connected to Qualified Site Visits"
            className="relative w-full h-[700px] xl:h-[720px] rounded-[20px] border border-[#64172D] bg-[#240711]/72 backdrop-blur-md overflow-hidden shadow-[0_24px_65px_-28px_rgba(0,0,0,0.85)]"
          >
            {/* Curved Rose-Burgundy Connection Lines SVG */}
            <svg
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                <radialGradient
                  id="mindmap-center-halo"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop offset="0%" stopColor="#C43D63" stopOpacity="0.24" />
                  <stop offset="52%" stopColor="#800F32" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#16050B" stopOpacity="0" />
                </radialGradient>
                <filter
                  id="rose-line-glow"
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%"
                >
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <circle
                cx="500"
                cy="350"
                r="250"
                fill="url(#mindmap-center-halo)"
              />

              {/* Subtle orbital guide rings */}
              <ellipse
                cx="500"
                cy="350"
                rx="380"
                ry="280"
                fill="none"
                stroke="#C43D63"
                strokeOpacity="0.12"
                strokeDasharray="4 8"
              />
              <ellipse
                cx="500"
                cy="350"
                rx="235"
                ry="172"
                fill="none"
                stroke="#C43D63"
                strokeOpacity="0.09"
              />

              {/* Curved paths from Center (500, 350) to each Pillar */}
              {positioned.map((item) => {
                const targetX = (item.xPct / 100) * 1000;
                const targetY = (item.yPct / 100) * 700;
                const d = buildCurvedPath(
                  500,
                  350,
                  targetX,
                  targetY,
                  item.index,
                );
                const isActive = item.node.id === focusedId;

                return (
                  <g key={`path-${item.node.id}`}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="#64172D"
                      strokeWidth={1.3}
                      strokeOpacity={isActive ? 0.3 : 0.72}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{
                        duration: 0.75,
                        delay: item.index * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#C43D63"
                      strokeWidth={2.4}
                      filter="url(#rose-line-glow)"
                      style={{
                        opacity: isActive ? 0.98 : 0,
                        transition: 'opacity 300ms ease',
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* CENTRAL CORE OBJECTIVE: QUALIFIED SITE VISITS */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
            >
              <div className="relative w-60 h-60 rounded-full flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-pulse-burgundy absolute inset-1 rounded-full bg-[#800F32]/55 blur-xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full border border-[#F7E8D5]/18"
                />
                <div className="relative w-52 h-52 rounded-full border-2 border-[#C43D63] bg-[#3A0B1C]/95 backdrop-blur-xl flex flex-col items-center justify-center text-center px-5 shadow-[0_0_56px_-10px_rgba(196,61,99,0.45)]">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#D8C3C6] uppercase">
                    OUR CORE OBJECTIVE
                  </span>
                  <span className="font-display mt-2 text-lg xl:text-xl font-bold tracking-tight text-[#F7E8D5] leading-tight">
                    QUALIFIED SITE VISITS
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-[1.5px] w-10 rounded-full bg-[#C43D63]"
                  />
                  <span className="mt-2 text-xs font-medium text-[#D8C3C6] tracking-wide">
                    Real Estate Growth
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 12 SURROUNDING INTERACTIVE PILLAR NODES */}
            {positioned.map((item) => {
              const isHighlighted = item.node.id === focusedId;
              const isSelected = item.node.id === selectedId;
              const num = String(item.index + 1).padStart(2, '0');

              return (
                <div
                  key={item.node.id}
                  style={{
                    left: `${item.xPct}%`,
                    top: `${item.yPct}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isHighlighted
                      ? 'z-30'
                      : item.depth === 'near'
                        ? 'z-20'
                        : 'z-10'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + item.index * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="animate-float-gentle"
                    style={
                      {
                        '--float-duration': `${item.floatDuration}s`,
                        '--float-delay': `${item.floatDelay}s`,
                      } as React.CSSProperties
                    }
                  >
                    <button
                      ref={(el) => {
                        desktopButtonRefs.current[item.index] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setHoveredId(item.node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setSelectedId(item.node.id)}
                      onClick={() => setSelectedId(item.node.id)}
                      onKeyDown={(e) => handleDesktopKeyDown(e, item.index)}
                      aria-pressed={isSelected}
                      aria-controls="how-we-work-detail-panel"
                      className={`group rounded-2xl px-3.5 xl:px-4 py-3 text-left transition-all duration-300 ease-out border cursor-pointer w-[178px] xl:w-[202px] min-h-[48px] focus-visible:outline-2 focus-visible:outline-[#F7E8D5] focus-visible:outline-offset-2 ${
                        isHighlighted
                          ? 'bg-[#3A0B1C] border-[#C43D63] shadow-[0_0_32px_-6px_rgba(196,61,99,0.45)] scale-[1.04]'
                          : item.depth === 'near'
                            ? 'bg-[#240711] border-[#64172D] hover:border-[#C43D63]/75 shadow-xl'
                            : 'bg-[#16050B]/95 border-[#64172D]/80 hover:border-[#C43D63]/65 shadow-lg'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className={`font-mono tabular-nums text-[11px] font-bold shrink-0 pt-[1px] transition-colors duration-300 ${
                            isHighlighted
                              ? 'text-[#F7E8D5]'
                              : 'text-[#C43D63] group-hover:text-[#F7E8D5]'
                          }`}
                        >
                          {num}.
                        </span>
                        <span className="text-xs xl:text-[13px] font-semibold text-[#F7E8D5] leading-snug">
                          {item.node.title}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Interactive Selected Pillar Explanation Panel */}
          {activeNode && (
            <div
              id="how-we-work-detail-panel"
              aria-live="polite"
              className="mt-5 burgundy-card-elevated rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 min-w-0"
                >
                  <span className="font-mono tabular-nums text-xs font-extrabold text-[#240711] bg-[#F7E8D5] rounded-[10px] w-10 h-10 flex items-center justify-center shrink-0">
                    {String(activeNodeIndex + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7E8D5]">
                        {activeNode.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="text-[#C43D63] text-xs"
                      >
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#D8C3C6]/80">
                        Stage {String(activeNodeIndex + 1).padStart(2, '0')} of{' '}
                        {String(activeNodes.length).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#D8C3C6] leading-relaxed max-w-3xl">
                      {activeNode.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  type="button"
                  onClick={() => selectByIndex(activeNodeIndex - 1)}
                  aria-label="Previous growth pillar"
                  className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] text-[#D8C3C6] hover:border-[#C43D63] hover:text-[#F7E8D5] transition-colors duration-300 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectByIndex(activeNodeIndex + 1)}
                  aria-label="Next growth pillar"
                  className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] text-[#D8C3C6] hover:border-[#C43D63] hover:text-[#F7E8D5] transition-colors duration-300 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        ) : (
          /* ============================================================
              MOBILE & TABLET VERTICAL NUMBERED PROCESS (< lg)
             ============================================================ */
          <div className="mt-10">
          {/* Top Central QUALIFIED SITE VISITS Objective Hub */}
          <div className="flex flex-col items-center">
            <div className="relative w-52 h-52 rounded-full flex items-center justify-center">
              <div
                aria-hidden="true"
                className="animate-pulse-burgundy absolute inset-1 rounded-full bg-[#800F32]/45 blur-xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-[#F7E8D5]/18"
              />
              <div className="relative w-44 h-44 rounded-full border-2 border-[#C43D63] bg-[#3A0B1C] flex flex-col items-center justify-center text-center px-4 shadow-[0_0_40px_-10px_rgba(196,61,99,0.4)]">
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.13em] text-[#D8C3C6] uppercase">
                  OUR CORE OBJECTIVE
                </span>
                <span className="font-display mt-1.5 text-base font-bold text-[#F7E8D5] leading-tight">
                  QUALIFIED SITE VISITS
                </span>
                <span
                  aria-hidden="true"
                  className="mt-2 h-[1.5px] w-8 rounded-full bg-[#C43D63]"
                />
                <span className="mt-1.5 text-[11px] font-medium text-[#D8C3C6]">
                  Real Estate Growth
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="w-0.5 h-8 bg-gradient-to-b from-[#C43D63] to-[#64172D]"
            />
          </div>

          {/* Clean Vertical Numbered Growth Process */}
          <ol className="relative pl-6 sm:pl-8 space-y-3">
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3.5 top-0 bottom-5 w-[2px] bg-gradient-to-b from-[#C43D63] via-[#800F32] to-[#64172D]"
            />

            {activeNodes.map((node, index) => {
              const isSelected = node.id === selectedId;
              const num = String(index + 1).padStart(2, '0');

              return (
                <li key={node.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-3.5 sm:-left-4.5 top-6 w-3.5 sm:w-4.5 h-0.5 transition-colors duration-300 ${
                      isSelected ? 'bg-[#C43D63]' : 'bg-[#64172D]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[18px] sm:-left-[22px] top-[21px] w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#F7E8D5] border-[#C43D63] shadow-[0_0_12px_rgba(196,61,99,0.7)]'
                        : 'bg-[#240711] border-[#C43D63]/60'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 ease-out cursor-pointer min-h-[54px] ${
                      isSelected
                        ? 'bg-[#3A0B1C] border-[#C43D63] shadow-[0_14px_34px_-14px_rgba(128,15,50,0.55)]'
                        : 'burgundy-card hover:border-[#C43D63]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono tabular-nums text-xs font-bold shrink-0 transition-colors duration-300 ${
                            isSelected ? 'text-[#F7E8D5]' : 'text-[#C43D63]'
                          }`}
                        >
                          {num}.
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#F7E8D5] leading-snug">
                          {node.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? 'rotate-180 text-[#F7E8D5]'
                            : 'text-[#D8C3C6]'
                        }`}
                      />
                    </div>
                    <AnimatePresence initial={false}>
                      {isSelected && node.description && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pl-7 text-sm text-[#D8C3C6] leading-relaxed">
                            {node.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        )}
      </div>
    </section>
  );
}
