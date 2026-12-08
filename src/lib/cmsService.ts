import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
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
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TEAM_INFO,
  MAX_CLIENT_SLOTS,
  OFFICIAL_WHATSAPP_NUMBER,
} from './defaults';
import { db } from './firebase';
import {
  filterVerifiedCampaigns,
  mergeClientSlots,
} from './publishedContent';

export {
  fetchPublicCms,
  getInitialPublishedContent,
  type PublicCmsSnapshot,
} from './publishedContent';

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
