import type { Timestamp } from 'firebase/firestore';

export type EnquirySource =
  | 'strategy_call'
  | 'talk_with_arunmani'
  | 'buyer_journey_method';

export interface Campaign {
  id: string;
  clientName: string;
  city: string;
  projectName: string;
  totalLeads: string;
  totalSpent: string;
  siteVisits: string;
  bookings: string;
  dealValue: string;
  isDemo?: boolean;
  orderIndex: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ClientSlot {
  id: string;
  slotNumber: number;
  clientName: string;
  city: string;
  logoUrl: string;
  websiteUrl: string;
  visible?: boolean;
  orderIndex: number;
  updatedAt?: Timestamp | null;
}

export interface PortfolioVideo {
  id: string;
  clientName: string;
  city: string;
  projectName: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  orderIndex: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface PortfolioCreative {
  id: string;
  clientName: string;
  city: string;
  projectName: string;
  category: string;
  description: string;
  imageUrl: string;
  orderIndex: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface Testimonial {
  id: string;
  clientName: string;
  city: string;
  heading: string;
  message: string;
  photoUrl: string;
  rating: number;
  visible: boolean;
  orderIndex: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface MindMapNode {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  updatedAt?: Timestamp | null;
}

export interface TeamStat {
  id: string;
  value: string;
  label: string;
}

export interface TeamInfo {
  headline: string;
  subheadline: string;
  description: string;
  photoUrl: string;
  disclaimer: string;
  ctaLabel: string;
  stats: TeamStat[];
  updatedAt?: Timestamp | null;
}

export interface SiteSettings {
  heroHeadline: string;
  heroHighlight: string;
  heroTagline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroBelowCta: string;
  buyerJourneyHeadline: string;
  buyerJourneyDescription: string;
  buyerJourneyCta: string;
  buyerJourneyResourceUrl: string;
  buyerJourneyResourceLabel: string;
  finalCtaHeadline: string;
  finalCtaDescription: string;
  finalCtaButton: string;
  finalCtaSubtext: string;
  whatsappNumber: string;
  businessEmail: string;
  instagramUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  footerDescription: string;
  copyrightText: string;
  updatedAt?: Timestamp | null;
}
