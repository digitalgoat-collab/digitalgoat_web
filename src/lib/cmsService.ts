import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import publishedContent from '../data/publishedContent.json';
import type {
  Campaign,
  ClientSlot,
  MindMapNode,
  PortfolioCreative,
  PortfolioVideo,
  SiteSettings,
  TeamInfo,
  Testimonial,
} from '../types/cms';
import {
  DEFAULT_CLIENT_SLOTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TEAM_INFO,
  MAX_CLIENT_SLOTS,
  OFFICIAL_WHATSAPP_NUMBER,
} from './defaults';
import { db } from './firebase';

export interface PublicCmsSnapshot {
  campaigns: Campaign[];
  clients: ClientSlot[];
  portfolioVideos: PortfolioVideo[];
  portfolioCreatives: PortfolioCreative[];
  testimonials: Testimonial[];
  mindMapNodes: MindMapNode[];
  teamInfo: TeamInfo | null;
  siteSettings: SiteSettings | null;
}

function mergeClientSlots(saved: ClientSlot[]): ClientSlot[] {
  const bySlot = new Map<number, ClientSlot>();
  for (const slot of DEFAULT_CLIENT_SLOTS) {
    bySlot.set(slot.slotNumber, { ...slot });
  }
  for (const item of saved) {
    if (item.slotNumber >= 1 && item.slotNumber <= MAX_CLIENT_SLOTS) {
      bySlot.set(item.slotNumber, {
        ...item,
        visible: item.visible !== false,
      });
    }
  }
  return Array.from(bySlot.values()).sort(
    (a, b) => a.orderIndex - b.orderIndex || a.slotNumber - b.slotNumber,
  );
}

function filterVerifiedCampaigns(items: Campaign[]): Campaign[] {
  return items.filter(
    (c) =>
      !c.isDemo &&
      Boolean(c.clientName?.trim()) &&
      Boolean(c.projectName?.trim()),
  );
}

export function getInitialPublishedContent(): {
  campaigns: Campaign[];
  clients: ClientSlot[];
  videos: PortfolioVideo[];
  creatives: PortfolioCreative[];
  testimonials: Testimonial[];
  teamInfo: TeamInfo;
  settings: SiteSettings;
} {
  const raw = publishedContent as Partial<PublicCmsSnapshot>;
  return {
    campaigns: filterVerifiedCampaigns(
      Array.isArray(raw.campaigns) ? raw.campaigns : [],
    ),
    clients: mergeClientSlots(Array.isArray(raw.clients) ? raw.clients : []),
    videos: Array.isArray(raw.portfolioVideos) ? raw.portfolioVideos : [],
    creatives: Array.isArray(raw.portfolioCreatives)
      ? raw.portfolioCreatives
      : [],
    testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : [],
    teamInfo: raw.teamInfo
      ? { ...DEFAULT_TEAM_INFO, ...raw.teamInfo }
      : DEFAULT_TEAM_INFO,
    settings: raw.siteSettings
      ? {
          ...DEFAULT_SITE_SETTINGS,
          ...raw.siteSettings,
          whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
        }
      : DEFAULT_SITE_SETTINGS,
  };
}

export async function fetchPublicCms(): Promise<PublicCmsSnapshot | null> {
  const res = await fetch('/api/cms');
  if (!res.ok) return null;
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;

  const data = (await res.json()) as Partial<PublicCmsSnapshot>;
  return {
    campaigns: filterVerifiedCampaigns(
      Array.isArray(data.campaigns) ? data.campaigns : [],
    ),
    clients: mergeClientSlots(Array.isArray(data.clients) ? data.clients : []),
    portfolioVideos: Array.isArray(data.portfolioVideos)
      ? data.portfolioVideos
      : [],
    portfolioCreatives: Array.isArray(data.portfolioCreatives)
      ? data.portfolioCreatives
      : [],
    testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
    mindMapNodes: Array.isArray(data.mindMapNodes) ? data.mindMapNodes : [],
    teamInfo: data.teamInfo
      ? { ...DEFAULT_TEAM_INFO, ...data.teamInfo }
      : null,
    siteSettings: data.siteSettings
      ? {
          ...DEFAULT_SITE_SETTINGS,
          ...data.siteSettings,
          whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
        }
      : null,
  };
}

export function subscribeCampaigns(onData: (items: Campaign[]) => void) {
  const q = query(
    collection(db, 'campaigns'),
    where('orderIndex', '>=', 0),
    orderBy('orderIndex', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Campaign, 'id'>),
      }));
      onData(filterVerifiedCampaigns(list));
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribeClients(onData: (items: ClientSlot[]) => void) {
  const q = query(
    collection(db, 'clients'),
    where('slotNumber', '>=', 1),
    where('slotNumber', '<=', MAX_CLIENT_SLOTS),
    orderBy('slotNumber', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ClientSlot, 'id'>),
      }));
      onData(mergeClientSlots(list));
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribePortfolioVideos(
  onData: (items: PortfolioVideo[]) => void,
) {
  const q = query(
    collection(db, 'portfolioVideos'),
    where('orderIndex', '>=', 0),
    orderBy('orderIndex', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PortfolioVideo, 'id'>),
        })),
      );
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribePortfolioCreatives(
  onData: (items: PortfolioCreative[]) => void,
) {
  const q = query(
    collection(db, 'portfolioCreatives'),
    where('orderIndex', '>=', 0),
    orderBy('orderIndex', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PortfolioCreative, 'id'>),
        })),
      );
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribeTestimonials(onData: (items: Testimonial[]) => void) {
  const q = query(
    collection(db, 'testimonials'),
    where('orderIndex', '>=', 0),
    orderBy('orderIndex', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Testimonial, 'id'>),
        })),
      );
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribeMindMapNodes(onData: (items: MindMapNode[]) => void) {
  const q = query(
    collection(db, 'mindMapNodes'),
    where('orderIndex', '>=', 0),
    orderBy('orderIndex', 'asc'),
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MindMapNode, 'id'>),
        })),
      );
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribeTeamInfo(onData: (info: TeamInfo) => void) {
  return onSnapshot(
    doc(db, 'teamInfo', 'main'),
    (snap) => {
      if (snap.exists()) {
        onData({ ...DEFAULT_TEAM_INFO, ...(snap.data() as TeamInfo) });
      }
    },
    () => {
      // Static published snapshot remains active
    },
  );
}

export function subscribeSiteSettings(onData: (settings: SiteSettings) => void) {
  return onSnapshot(
    doc(db, 'siteSettings', 'main'),
    (snap) => {
      if (snap.exists()) {
        onData({
          ...DEFAULT_SITE_SETTINGS,
          ...(snap.data() as SiteSettings),
          whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
        });
      }
    },
    () => {
      // Static published snapshot remains active
    },
  );
}
