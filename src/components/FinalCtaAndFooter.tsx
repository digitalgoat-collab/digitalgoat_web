import React from 'react';
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, sanitizeSocialProfileUrl } from '../lib/defaults';
import type { SiteSettings } from '../types/cms';
import { BrandLogo } from './Navbar';

interface FinalCtaAndFooterProps {
  settings: SiteSettings;
  onOpenStrategyCall: () => void;
  visibleSections: {
    results: boolean;
    clients: boolean;
    works: boolean;
    testimonials: boolean;
  };
}

export function FinalCtaAndFooter({
  settings,
  onOpenStrategyCall,
  visibleSections,
}: FinalCtaAndFooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hi The Digital GOAT,\n\nI am interested in your Real Estate Marketing Services and would like to discuss my project.',
  );

  const safeInstagram = sanitizeSocialProfileUrl(settings.instagramUrl);
  const safeFacebook = sanitizeSocialProfileUrl(settings.facebookUrl);
  const safeLinkedin = sanitizeSocialProfileUrl(settings.linkedinUrl);

  const quickNavLinks = [
    ...(visibleSections.results
      ? [{ label: 'Our Results', href: '#results' }]
      : []),
    ...(visibleSections.clients
      ? [{ label: 'Our Clients', href: '#clients' }]
      : []),
    ...(visibleSections.works
      ? [{ label: 'Creative Works', href: '#works' }]
      : []),
    { label: 'How We Work', href: '#process' },
    { label: 'Why Our Method', href: '#comparison' },
    ...(visibleSections.testimonials
      ? [{ label: 'Testimonials', href: '#testimonials' }]
      : []),
    { label: 'Meet Our Team', href: '#team' },
  ];

  return (
    <>
      {/* FINAL CTA */}
      <section
        id="final-cta"
        className="relative py-20 sm:py-28 burgundy-section-velvet border-t border-[#64172D] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 blur-[120px] opacity-35 sm:opacity-50"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 50% 100%, rgba(196,61,99,0.45), rgba(128,15,50,0.32) 60%, transparent 82%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="burgundy-card-elevated rounded-[20px] px-6 py-12 sm:px-12 sm:py-16"
          >
            <p className="font-mono text-xs font-semibold text-[#C43D63] tracking-[0.14em] uppercase">
              Ready to Scale Site Visits?
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7E8D5] text-balance">
              {settings.finalCtaHeadline}
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#D8C3C6] leading-relaxed max-w-2xl mx-auto">
              {settings.finalCtaDescription}
            </p>

            <div className="mt-8 flex flex-col items-center">
              <button
                type="button"
                onClick={onOpenStrategyCall}
                className="btn-cream w-full sm:w-auto px-8 py-4 text-sm sm:text-base inline-flex items-center justify-center gap-2.5 min-h-[54px] whitespace-nowrap cursor-pointer"
              >
                <span>{settings.finalCtaButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <p className="mt-4 text-xs sm:text-sm text-[#D8C3C6]/80">
                {settings.finalCtaSubtext}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="dot-matrix-base border-t border-[#64172D] pt-14 pb-24 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#64172D]">
            {/* Brand & Description */}
            <div className="lg:col-span-4">
              <BrandLogo />
              <p className="mt-4 text-sm text-[#D8C3C6] leading-relaxed max-w-sm">
                {settings.footerDescription}
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7E8D5]">
                Quick Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D8C3C6]">
                {quickNavLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="hover:text-[#F7E8D5] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7E8D5]">
                Our Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D8C3C6]">
                <li>Real Estate Performance Ads</li>
                <li>Buyer Journey Funnel Strategy</li>
                <li>Site Visit Generation Systems</li>
                <li>Property Video & Creative Production</li>
                <li>Lead Qualification & CRM Structuring</li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7E8D5]">
                Connect With Us
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#D8C3C6]">
                {settings.businessEmail && (
                  <a
                    href={`mailto:${settings.businessEmail}`}
                    className="flex items-center gap-2.5 hover:text-[#F7E8D5] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#C43D63] shrink-0" />
                    <span>{settings.businessEmail}</span>
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#F7E8D5] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C43D63] shrink-0" />
                  <span>WhatsApp Strategy Desk (+91 90806 32564)</span>
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                {safeInstagram && (
                  <a
                    href={safeInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {safeFacebook && (
                  <a
                    href={safeFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {safeLinkedin && (
                  <a
                    href={safeLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C3C6]/70">
            <p>{settings.copyrightText}</p>
            <p className="text-[#D8C3C6]/65">
              Real Estate Performance Marketing · Tamil Nadu
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
