import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { ActiveModalType } from './components/EnquiryModals';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import type { LightboxImage } from './components/MediaLightboxes';
import { Navbar } from './components/Navbar';
import {
  buildWhatsAppUrl,
  DEFAULT_MIND_MAP_NODES,
  sanitizeUrl,
} from './lib/defaults';
import {
  fetchPublicCms,
  getInitialPublishedContent,
} from './lib/publishedContent';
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

// Code-split below-the-fold sections so initial mobile render only downloads Navbar + Hero
const MotionShell = lazy(() =>
  import('./components/MotionShell').then((m) => ({
    default: m.MotionShell,
  })),
);
const ResultsSection = lazy(() =>
  import('./components/ResultsSection').then((m) => ({
    default: m.ResultsSection,
  })),
);
const ClientsSection = lazy(() =>
  import('./components/ClientsSection').then((m) => ({
    default: m.ClientsSection,
  })),
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({
    default: m.PortfolioSection,
  })),
);
const HowWeWorkSection = lazy(() =>
  import('./components/HowWeWorkSection').then((m) => ({
    default: m.HowWeWorkSection,
  })),
);
const ComparisonAndLockedCtaSection = lazy(() =>
  import('./components/ComparisonAndLockedCtaSection').then((m) => ({
    default: m.ComparisonAndLockedCtaSection,
  })),
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  })),
);
const TeamSection = lazy(() =>
  import('./components/TeamSection').then((m) => ({
    default: m.TeamSection,
  })),
);
const BuyerJourneySection = lazy(() =>
  import('./components/BuyerJourneySection').then((m) => ({
    default: m.BuyerJourneySection,
  })),
);
const FinalCtaAndFooter = lazy(() =>
  import('./components/FinalCtaAndFooter').then((m) => ({
    default: m.FinalCtaAndFooter,
  })),
);

// Interactive modals & lightboxes are loaded strictly on user interaction
const EnquiryModals = lazy(() =>
  import('./components/EnquiryModals').then((m) => ({
    default: m.EnquiryModals,
  })),
);
const ImageLightbox = lazy(() =>
  import('./components/MediaLightboxes').then((m) => ({
    default: m.ImageLightbox,
  })),
);
const VideoPlayerModal = lazy(() =>
  import('./components/MediaLightboxes').then((m) => ({
    default: m.VideoPlayerModal,
  })),
);

function SectionPlaceholder({ height = 'min-h-[320px]' }: { height?: string }) {
  return <div aria-hidden="true" className={height} />;
}

function DigitalGoatApp() {
  const initialContent = useMemo(() => getInitialPublishedContent(), []);

  // Instant hydration from bundled publishedContent.json; live Firestore sync attaches on idle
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
    const unsubs: Array<() => void> = [];

    const startBackgroundSync = async () => {
      try {
        const snap = await fetchPublicCms();
        if (active && snap) {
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
        }
      } catch {
        // Bundled static snapshot remains active
      }

      try {
        // Dynamically import Firebase Firestore only after initial render is idle
        const cms = await import('./lib/cmsService');
        if (!active) return;
        unsubs.push(
          cms.subscribeCampaigns((items) => {
            if (items.length > 0) setCampaigns(items);
          }),
          cms.subscribeClients((items) => {
            if (items.some((c) => c.clientName || c.logoUrl)) setClients(items);
          }),
          cms.subscribePortfolioVideos((items) => {
            if (items.length > 0) setVideos(items);
          }),
          cms.subscribePortfolioCreatives((items) => {
            if (items.length > 0) setCreatives(items);
          }),
          cms.subscribeTestimonials((items) => {
            if (items.length > 0) setTestimonials(items);
          }),
          cms.subscribeMindMapNodes((items) => {
            if (items.length > 0) setMindMapNodes(items);
          }),
          cms.subscribeTeamInfo(setTeamInfo),
          cms.subscribeSiteSettings(setSettings),
        );
      } catch {
        // Static published snapshot remains active
      }
    };

    let idleHandle: number | null = null;
    let timerHandle: ReturnType<typeof setTimeout> | null = null;

    const win =
      typeof window !== 'undefined'
        ? (window as Window & {
            requestIdleCallback?: (
              cb: () => void,
              opts?: { timeout: number },
            ) => number;
            cancelIdleCallback?: (id: number) => void;
          })
        : null;

    if (win?.requestIdleCallback) {
      idleHandle = win.requestIdleCallback(
        () => {
          void startBackgroundSync();
        },
        { timeout: 2200 },
      );
    } else if (win) {
      timerHandle = setTimeout(() => {
        void startBackgroundSync();
      }, 1200);
    }

    return () => {
      active = false;
      if (idleHandle !== null && win?.cancelIdleCallback) {
        win.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        clearTimeout(timerHandle);
      }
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
        {/* 01. Hero Section (Eager for instant mobile LCP) */}
        <HeroSection
          settings={settings}
          onOpenStrategyCall={() => setActiveModal('strategy_call')}
          hasResults={visibleSections.results}
        />

        {/* Below-the-fold code-split sections */}
        <Suspense fallback={<SectionPlaceholder height="min-h-[600px]" />}>
          <MotionShell>
            {/* 02. Our Results */}
            <ResultsSection
              campaigns={campaigns}
              onOpenStrategyCall={() => setActiveModal('strategy_call')}
            />

            {/* 03. Our Clients */}
            <ClientsSection clients={clients} />

            {/* 04. Our Creative Works */}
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

            {/* 08. Client Testimonials */}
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
          </MotionShell>
        </Suspense>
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

      {/* Modals & Lightboxes (strictly mounted & fetched on user interaction) */}
      {activeModal !== null && (
        <Suspense fallback={null}>
          <EnquiryModals
            activeModal={activeModal}
            onClose={() => setActiveModal(null)}
          />
        </Suspense>
      )}

      {lightboxImages.length > 0 && (
        <Suspense fallback={null}>
          <ImageLightbox
            images={lightboxImages}
            currentIndex={lightboxIndex}
            onChangeIndex={setLightboxIndex}
            onClose={() => setLightboxImages([])}
          />
        </Suspense>
      )}

      {activeVideo !== null && (
        <Suspense fallback={null}>
          <VideoPlayerModal
            video={activeVideo}
            onClose={() => setActiveVideo(null)}
          />
        </Suspense>
      )}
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
