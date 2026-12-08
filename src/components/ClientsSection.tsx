import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { sanitizeUrl } from '../lib/defaults';
import { useInViewport, useMediaQuery } from '../lib/useMediaQuery';
import type { ClientSlot } from '../types/cms';
import { OptimizedImage } from './OptimizedImage';

interface ClientsSectionProps {
  clients: ClientSlot[];
}

function ClientLogoTile({
  client,
  onImageError,
}: {
  client: ClientSlot;
  onImageError: (url: string) => void;
}) {
  const safeLogo = sanitizeUrl(client.logoUrl);
  const safeHref = sanitizeUrl(client.websiteUrl);

  const inner = (
    <div className="group burgundy-card burgundy-card-hover rounded-2xl px-6 py-5 w-[184px] sm:w-[216px] h-[96px] sm:h-[108px] shrink-0 snap-start flex items-center justify-center">
      <OptimizedImage
        src={safeLogo}
        alt={
          client.clientName
            ? `${client.clientName} logo`
            : `Client brand logo ${client.slotNumber}`
        }
        sizes="(max-width: 640px) 144px, 168px"
        onError={() => onImageError(safeLogo)}
        className="max-h-12 sm:max-h-14 max-w-[144px] sm:max-w-[168px] w-auto h-auto object-contain opacity-85 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.04]"
      />
    </div>
  );

  if (safeHref) {
    return (
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={client.clientName || `Client partner ${client.slotNumber}`}
        className="shrink-0 focus-visible:outline-none"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

export function ClientsSection({ clients }: ClientsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isDesktopMarquee = useMediaQuery('(min-width: 640px)');
  const isInView = useInViewport(sectionRef, '160px 0px');
  const [brokenUrls, setBrokenUrls] = useState<Record<string, boolean>>({});

  const markBroken = (url: string) => {
    setBrokenUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  // Strictly show only visible slots that have a valid, loadable uploaded logo
  const visibleLogoClients = clients.filter((c) => {
    const safeLogo = sanitizeUrl(c.logoUrl);
    return c.visible !== false && safeLogo.length > 0 && !brokenUrls[safeLogo];
  });

  if (visibleLogoClients.length === 0) {
    return null;
  }

  const marqueeClients = isDesktopMarquee
    ? visibleLogoClients.length < 6
      ? Array.from({
          length: Math.ceil(12 / visibleLogoClients.length),
        }).flatMap(() => visibleLogoClients)
      : [...visibleLogoClients, ...visibleLogoClients]
    : [];

  return (
    <section
      ref={sectionRef}
      id="clients"
      className="relative py-20 sm:py-24 burgundy-section-deep border-t border-[#64172D] overflow-hidden cv-auto"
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
            Real Estate Partners
          </p>
          <h2 className="font-display mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance">
            Our Clients
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#D8C3C6]">
            Building Growth Partnerships with Ambitious Real Estate Brands.
          </p>
        </motion.div>
      </div>

      {isDesktopMarquee ? (
        /* Desktop / Tablet: Seamless Left-Moving Logo-Only Marquee (pauses off-screen) */
        <div className="mt-10 sm:mt-12 marquee-container relative overflow-hidden py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#16050B] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#16050B] to-transparent"
          />
          <div
            className="marquee-track gap-5 px-4"
            style={{
              ['--marquee-duration' as string]: '18s',
              ...(isInView ? {} : { animationPlayState: 'paused' }),
            }}
          >
            {marqueeClients.map((client, idx) => (
              <ClientLogoTile
                key={`${client.id}-${idx}`}
                client={client}
                onImageError={markBroken}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Mobile: Touch-Friendly Horizontal Scrolling Logo Strip (no desktop marquee overhead) */
        <div className="mt-9 px-4">
          <div className="-mx-4 px-4 overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-3.5 pb-2">
            {visibleLogoClients.map((client) => (
              <ClientLogoTile
                key={client.id}
                client={client}
                onImageError={markBroken}
              />
            ))}
          </div>
          {visibleLogoClients.length > 1 && (
            <p className="mt-2.5 text-right text-xs text-[#F7E8D5]">
              Swipe logos →
            </p>
          )}
        </div>
      )}
    </section>
  );
}
