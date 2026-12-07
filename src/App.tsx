import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BuyerJourneySection } from './components/BuyerJourneySection';
import { ClientsSection } from './components/ClientsSection';
import { ComparisonAndLockedCtaSection } from './components/ComparisonAndLockedCtaSection';
import {
  EnquiryModals,
  type ActiveModalType,
} from './components/EnquiryModals';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { HeroSection } from './components/HeroSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import {
  ImageLightbox,
  VideoPlayerModal,
  type LightboxImage,
} from './components/MediaLightboxes';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ResultsSection } from './components/ResultsSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  fetchPublicCms,
  getInitialPublishedContent,
  subscribeCampaigns,
  subscribeClients,
  subscribeMindMapNodes,
  subscribePortfolioCreatives,
  subscribePortfolioVideos,
  subscribeSiteSettings,
  subscribeTeamInfo,
  subscribeTestimonials,
} from './lib/cmsService';
import {
  buildWhatsAppUrl,
  DEFAULT_MIND_MAP_NODES,
  sanitizeUrl,
} from './lib/defaults';
import type {
  Campaign,
  ClientSlot,
  MindMapNode,
  PortfolioCreative,
  PortfolioVideo,
  SiteSettings,
  TeamInfo,
  Testimonial,
} from './types/cms';

function DigitalGoatApp() {
  const initialContent = useMemo(() => getInitialPublishedContent(), []);

  // Public published content hydrated from bundled snapshot + live Firestore read subscriptions
  const [campaigns, setCampaigns] = useState<Campaign[]>(
    initialContent.campaigns,
  );
  const [clients, setClients] = useState<ClientSlot[]>(initialContent.clients);
  const [videos, setVideos] = useState<PortfolioVideo[]>(initialContent.videos);
  const [creatives, setCreatives] = useState<PortfolioCreative[]>(
    initialContent.creatives,
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    initialContent.testimonials,
  );
  const [mindMapNodes, setMindMapNodes] = useState<MindMapNode[]>(
    DEFAULT_MIND_MAP_NODES,
  );
  const [teamInfo, setTeamInfo] = useState<TeamInfo>(initialContent.teamInfo);
  const [settings, setSettings] = useState<SiteSettings>(
    initialContent.settings,
  );

  // Interactive modals & lightboxes
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [activeVideo, setActiveVideo] = useState<PortfolioVideo | null>(null);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    let active = true;
    const syncFromServer = async () => {
      try {
        const snap = await fetchPublicCms();
        if (!active || !snap) return;
        if (snap.campaigns.length > 0) setCampaigns(snap.campaigns);
        if (snap.clients.some((c) => c.clientName || c.logoUrl)) {
          setClients(snap.clients);
        }
        if (snap.portfolioVideos.length > 0) setVideos(snap.portfolioVideos);
        if (snap.portfolioCreatives.length > 0) {
          setCreatives(snap.portfolioCreatives);
        }
        if (snap.testimonials.length > 0) setTestimonials(snap.testimonials);
        if (snap.mindMapNodes.length > 0) setMindMapNodes(snap.mindMapNodes);
        if (snap.teamInfo) setTeamInfo(snap.teamInfo);
        if (snap.siteSettings) setSettings(snap.siteSettings);
      } catch {
        // Bundled static snapshot and live Firestore remain active
      }
    };

    void syncFromServer();

    const unsubs = [
      subscribeCampaigns((items) => {
        if (items.length > 0) setCampaigns(items);
      }),
      subscribeClients((items) => {
        if (items.some((c) => c.clientName || c.logoUrl)) setClients(items);
      }),
      subscribePortfolioVideos((items) => {
        if (items.length > 0) setVideos(items);
      }),
      subscribePortfolioCreatives((items) => {
        if (items.length > 0) setCreatives(items);
      }),
      subscribeTestimonials((items) => {
        if (items.length > 0) setTestimonials(items);
      }),
      subscribeMindMapNodes((items) => {
        if (items.length > 0) setMindMapNodes(items);
      }),
      subscribeTeamInfo(setTeamInfo),
      subscribeSiteSettings(setSettings),
    ];

    return () => {
      active = false;
      unsubs.forEach((fn) => fn());
    };
  }, []);

  const visibleSections = useMemo(() => {
    const hasResults = campaigns.some(
      (c) =>
        !c.isDemo &&
        Boolean(c.clientName?.trim()) &&
        Boolean(c.projectName?.trim()),
    );
    const hasClients = clients.some(
      (c) => c.visible !== false && Boolean(sanitizeUrl(c.logoUrl)),
    );
    const hasVideos = videos.some(
      (v) => Boolean(sanitizeUrl(v.videoUrl)) && Boolean(v.projectName?.trim()),
    );
    const hasCreatives = creatives.some(
      (c) => Boolean(sanitizeUrl(c.imageUrl)) && Boolean(c.projectName?.trim()),
    );
    const hasTestimonials = testimonials.some(
      (t) =>
        t.visible !== false &&
        Boolean(t.clientName?.trim()) &&
        Boolean(t.message?.trim()),
    );

    return {
      results: hasResults,
      clients: hasClients,
      works: hasVideos || hasCreatives,
      testimonials: hasTestimonials,
    };
  }, [campaigns, clients, videos, creatives, testimonials]);

  function openLightbox(images: LightboxImage[], startIndex: number) {
    setLightboxImages(images);
    setLightboxIndex(startIndex);
  }

  function scrollToBuyerJourneyMethod() {
    const target = document.getElementById('buyer-journey-method');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Hi The Digital GOAT,\n\nI am interested in your Real Estate Marketing Services and would like to discuss my project.',
  );

  return (
    <div className="min-h-screen bg-[#16050B] text-[#F7E8D5] dot-matrix-base">
      <Navbar
        onOpenStrategyCall={() => setActiveModal('strategy_call')}
        visibleSections={visibleSections}
      />

      <main>
        {/* 01. Hero Section */}
        <HeroSection
          settings={settings}
          onOpenStrategyCall={() => setActiveModal('strategy_call')}
          hasResults={visibleSections.results}
        />

        {/* 02. Our Results (shown only when verified campaigns exist) */}
        <ResultsSection
          campaigns={campaigns}
          onOpenStrategyCall={() => setActiveModal('strategy_call')}
        />

        {/* 03. Our Clients (shown only when verified client logos exist) */}
        <ClientsSection clients={clients} />

        {/* 04. Our Creative Works (shown only when verified media exists) */}
        <PortfolioSection
          videos={videos}
          creatives={creatives}
          onPlayVideo={(vid) => setActiveVideo(vid)}
          onOpenCreativeLightbox={openLightbox}
        />

        {/* 05. How We Work — Growth Framework */}
        <HowWeWorkSection nodes={mindMapNodes} />

        {/* 06. Buyer Journey Method Comparison & 07. Special Locked CTA */}
        <ComparisonAndLockedCtaSection
          onNavigateToMethod={scrollToBuyerJourneyMethod}
        />

        {/* 08. Client Testimonials (shown only when verified testimonials exist) */}
        <TestimonialsSection testimonials={testimonials} />

        {/* 09. Meet Our Team */}
        <TeamSection
          teamInfo={teamInfo}
          onTalkWithArunmani={() => setActiveModal('talk_with_arunmani')}
        />

        {/* 10. Exclusive Buyer Journey Method */}
        <BuyerJourneySection
          settings={settings}
          onUnlockMethod={() => setActiveModal('buyer_journey_method')}
        />

        {/* 11. Final CTA & 12. Footer */}
        <FinalCtaAndFooter
          settings={settings}
          onOpenStrategyCall={() => setActiveModal('strategy_call')}
          visibleSections={visibleSections}
        />
      </main>

      {/* Floating WhatsApp Direct Chat Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Digital GOAT on WhatsApp"
        className="fixed bottom-[72px] sm:bottom-6 right-4 sm:right-6 z-30 inline-flex items-center gap-2.5 rounded-full bg-[#800F32] border border-[#C43D63]/80 text-[#F7E8D5] px-3.5 sm:px-5 h-12 sm:h-13 shadow-[0_16px_38px_-10px_rgba(128,15,50,0.85)] hover:bg-[#96133B] hover:border-[#F7E8D5]/70 hover:-translate-y-0.5 transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 text-[#F7E8D5] shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>

      {/* Mobile Sticky Bottom Conversion CTA */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 px-3 pb-3 pt-2 bg-gradient-to-t from-[#16050B] via-[#16050B]/92 to-transparent pointer-events-none">
        <button
          type="button"
          onClick={() => setActiveModal('strategy_call')}
          className="pointer-events-auto btn-cream w-full px-4 py-3 text-xs font-extrabold inline-flex items-center justify-center gap-2 min-h-[44px] shadow-2xl cursor-pointer"
        >
          <span>BOOK FREE STRATEGY CALL</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

      {/* Modals & Lightboxes */}
      <EnquiryModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

      <ImageLightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxImages([])}
      />

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DigitalGoatApp />
    </ErrorBoundary>
  );
}
