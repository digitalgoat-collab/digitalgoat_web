import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenStrategyCall: () => void;
  visibleSections: {
    results: boolean;
    clients: boolean;
    works: boolean;
    testimonials: boolean;
  };
}

export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="#240711"
          stroke="#C43D63"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <path
          d="M8.5 21.5L11.5 11.5L16 16.5L20.5 11.5L23.5 21.5H8.5Z"
          fill="#F7E8D5"
        />
        <path
          d="M12.5 24H19.5"
          stroke="#C43D63"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F7E8D5]">
        THE DIGITAL <span className="text-[#C43D63] italic">GOAT</span>
      </span>
    </span>
  );
}

export function Navbar({ onOpenStrategyCall, visibleSections }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const desktopNavLinks = useMemo(() => {
    const links: { label: string; href: string; id: string }[] = [];
    if (visibleSections.results) {
      links.push({ label: 'Results', href: '#results', id: 'results' });
    }
    if (visibleSections.works) {
      links.push({ label: 'Works', href: '#works', id: 'works' });
    }
    links.push({ label: 'Method', href: '#process', id: 'process' });
    links.push({ label: 'Why Us', href: '#comparison', id: 'comparison' });
    if (visibleSections.testimonials) {
      links.push({
        label: 'Reviews',
        href: '#testimonials',
        id: 'testimonials',
      });
    }
    links.push({ label: 'Team', href: '#team', id: 'team' });
    return links.slice(0, 4);
  }, [visibleSections.results, visibleSections.works, visibleSections.testimonials]);

  const mobileNavLinks = useMemo(() => {
    const links: { label: string; href: string }[] = [];
    if (visibleSections.results) {
      links.push({ label: 'Our Results', href: '#results' });
    }
    if (visibleSections.clients) {
      links.push({ label: 'Our Clients', href: '#clients' });
    }
    if (visibleSections.works) {
      links.push({ label: 'Creative Works', href: '#works' });
    }
    links.push({ label: 'How We Work', href: '#process' });
    links.push({ label: 'Why Our Method', href: '#comparison' });
    if (visibleSections.testimonials) {
      links.push({ label: 'Client Testimonials', href: '#testimonials' });
    }
    links.push({ label: 'Meet Our Team', href: '#team' });
    links.push({ label: 'Buyer Journey', href: '#buyer-journey-method' });
    return links;
  }, [
    visibleSections.results,
    visibleSections.clients,
    visibleSections.works,
    visibleSections.testimonials,
  ]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      !window.matchMedia('(min-width: 768px)').matches
    ) {
      return;
    }

    const ids = desktopNavLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    const observeTargets = () => {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    observeTargets();
    const retryTimer = window.setTimeout(observeTargets, 1200);
    return () => {
      window.clearTimeout(retryTimer);
      observer.disconnect();
    };
  }, [desktopNavLinks]);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto glass-nav rounded-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-6 sm:gap-8 pointer-events-auto">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="focus-visible:outline-none whitespace-nowrap shrink-0"
          aria-label="THE DIGITAL GOAT Home"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Concise single-line nav links with active underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D8C3C6]"
        >
          {desktopNavLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F7E8D5]'
                    : 'text-[#D8C3C6] hover:text-[#F7E8D5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#C43D63] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Rounded Outline Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenStrategyCall}
            className="hidden sm:inline-flex items-center justify-center btn-outline-cream rounded-full px-5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            Book Strategy Call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#64172D] bg-[#240711]/90 text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 glass-nav rounded-2xl p-5 pointer-events-auto shadow-2xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {mobileNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-semibold text-[#F7E8D5] hover:bg-[#3A0B1C]/80 hover:text-[#F7E8D5] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#64172D]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenStrategyCall();
              }}
              className="btn-cream w-full px-5 py-3.5 text-sm min-h-[48px] cursor-pointer"
            >
              BOOK YOUR FREE STRATEGY CALL
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
