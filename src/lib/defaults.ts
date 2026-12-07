import type {
  ClientSlot,
  MindMapNode,
  SiteSettings,
  TeamInfo,
} from '../types/cms';

export const OFFICIAL_WHATSAPP_NUMBER = '919080632564';

export const INDIAN_MOBILE_REGEX = /^(\+91[-\s]?)?[6-9]\d{9}$/;

export const HERO_PROJECT_TYPES = [
  'Residential Plots',
  'Villas',
  'Apartments',
  'Independent Houses',
  'Commercial Properties',
  'Other',
] as const;

export const BUYER_JOURNEY_PROJECT_TYPES = [
  'Plot Development',
  'Apartment',
  'Villa',
  'Commercial Property',
  'Other',
] as const;

export const PREFERRED_TIMES = [
  'Morning (10:00 AM – 12:30 PM IST)',
  'Afternoon (2:00 PM – 5:00 PM IST)',
  'Evening (5:00 PM – 7:30 PM IST)',
  'Flexible — Call Anytime Today',
] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroHeadline:
    'We Help Real Estate Owners Turn Ad Spend into Confirmed Site Visits & Booking',
  heroHighlight: 'Confirmed Site Visits & Booking',
  heroTagline: '— Powered by Our Proven Buyer Journey Method.',
  heroSubheadline:
    'From scroll-stopping property visuals to qualified buyer funnels—see how we help layout promoters, builders, and realtors sell out inventory faster without wasting ad spend.',
  heroPrimaryCta: 'BOOK YOUR FREE STRATEGY CALL',
  heroSecondaryCta: 'EXPLORE OUR RESULTS',
  heroBelowCta:
    "Let's understand your project and build a smarter buyer acquisition strategy.",
  buyerJourneyHeadline:
    'Unlock Our Exclusive Buyer Journey Method for Getting Real Site Visits',
  buyerJourneyDescription:
    'Discover the strategic approach we use to turn property enquiries into meaningful buyer interactions and real site visit opportunities.',
  buyerJourneyCta: 'UNLOCK THE BUYER JOURNEY METHOD',
  buyerJourneyResourceUrl: '',
  buyerJourneyResourceLabel: 'Download Buyer Journey Method Guide (PDF)',
  finalCtaHeadline: 'Your Next Real Estate Success Story Starts Here.',
  finalCtaDescription:
    "Stop wasting your advertising budget on unqualified enquiries. Let's build a smarter strategy to attract potential property buyers and generate meaningful site visit opportunities.",
  finalCtaButton: 'BOOK A FREE STRATEGY CALL',
  finalCtaSubtext: "Let's talk about your project. Let's plan your growth.",
  whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
  businessEmail: 'hello@thedigitalgoat.in',
  instagramUrl: '',
  facebookUrl: '',
  linkedinUrl: '',
  footerDescription:
    'Premium performance marketing agency built exclusively for real estate builders, layout promoters, developers, and realtors across Tamil Nadu.',
  copyrightText: '© 2026 THE DIGITAL GOAT. All rights reserved.',
};

export const DEFAULT_TEAM_INFO: TeamInfo = {
  headline: 'Meet the Team Behind Your Growth',
  subheadline: 'Your Business Is In Good Hands.',
  description:
    'When you work with us, you get a team that understands your business, manages your campaigns, and works every day to improve your results.',
  photoUrl: '',
  disclaimer:
    'Figures represent agency-reported historical campaign metrics across real estate clients.',
  ctaLabel: 'TALK WITH ARUNMANI',
  stats: [
    { id: 'experience', value: '04+ Years', label: 'Industry Experience' },
    { id: 'brands', value: '100+ Brands', label: 'Worked With' },
    { id: 'ad-spend', value: '₹0.89 Cr+', label: 'Ad Spend Managed' },
    { id: 'leads', value: '10,000+', label: 'Leads Generated' },
    { id: 'bookings', value: '500+', label: 'Property Bookings Generated' },
    { id: 'deal-value', value: '₹45 Cr+', label: 'Deal Value Influenced' },
  ],
};

export const MAX_CLIENT_SLOTS = 12;

export const DEFAULT_CLIENT_SLOTS: ClientSlot[] = Array.from(
  { length: MAX_CLIENT_SLOTS },
  (_, i) => ({
    id: `slot-${i + 1}`,
    slotNumber: i + 1,
    clientName: '',
    city: '',
    logoUrl: '',
    websiteUrl: '',
    visible: true,
    orderIndex: i,
  }),
);

export const DEFAULT_MIND_MAP_NODES: MindMapNode[] = [
  {
    id: 'mm-01',
    title: 'Business Understanding',
    description:
      'We align on your project inventory, pricing slabs, DTCP/RERA approvals, and monthly sales targets before a single rupee is spent.',
    orderIndex: 0,
  },
  {
    id: 'mm-02',
    title: 'Market Research',
    description:
      'Micro-market demand mapping across Tamil Nadu corridors, competing launches, and local buyer price sensitivity.',
    orderIndex: 1,
  },
  {
    id: 'mm-03',
    title: 'Ideal Buyer Profiling',
    description:
      'Defining genuine end-users, NRI families, and land investors by budget band, location preference, and buying readiness.',
    orderIndex: 2,
  },
  {
    id: 'mm-04',
    title: 'Marketing Strategy',
    description:
      'Structuring a complete Buyer Journey funnel built to attract serious property buyers rather than random enquiry volume.',
    orderIndex: 3,
  },
  {
    id: 'mm-05',
    title: 'Ad Creative Development',
    description:
      'Producing scroll-stopping vertical walkthrough reels, layout explainers, and clear static ads tailored to real estate buyers.',
    orderIndex: 4,
  },
  {
    id: 'mm-06',
    title: 'Meta Ads Campaigns',
    description:
      'Precision geo-targeted Meta campaigns engineered for high buyer intent, disciplined cost control, and strong local reach.',
    orderIndex: 5,
  },
  {
    id: 'mm-07',
    title: 'Lead Generation',
    description:
      'Capturing consistent, project-specific property enquiries with structured intent details instead of cold, unverified contacts.',
    orderIndex: 6,
  },
  {
    id: 'mm-08',
    title: 'Buyer Qualification',
    description:
      'Filtering enquiries by budget fit, preferred configuration, and site-visit readiness so your sales team speaks with real prospects.',
    orderIndex: 7,
  },
  {
    id: 'mm-09',
    title: 'Lead Follow-up System',
    description:
      'Structured WhatsApp touchpoints, call sequences, and retargeting reminders that keep interested buyers warm and responsive.',
    orderIndex: 8,
  },
  {
    id: 'mm-10',
    title: 'Site Visit Coordination',
    description:
      'Converting qualified conversations into confirmed weekday and weekend site visits aligned with your on-ground sales calendar.',
    orderIndex: 9,
  },
  {
    id: 'mm-11',
    title: 'Campaign Optimisation',
    description:
      'Continuous performance reviews shifting budget toward the ads, audiences, and angles producing real site visits.',
    orderIndex: 10,
  },
  {
    id: 'mm-12',
    title: 'Booking & Sales Tracking',
    description:
      'Closed-loop reporting connecting ad spend to qualified enquiries, site visits, and confirmed bookings for predictable scaling.',
    orderIndex: 11,
  },
];

export const BUYER_JOURNEY_STEPS = [
  {
    number: '01',
    title: 'YOU ARE HERE – BUSINESS OWNER',
    description:
      'Understand your project, inventory, business goals and sales objectives.',
  },
  {
    number: '02',
    title: 'DISCOVERY & ONBOARDING',
    description:
      'We understand your project, pricing, location and target buyers.',
  },
  {
    number: '03',
    title: 'BUYER JOURNEY STRATEGY',
    description:
      'We plan the right funnel, audience and advertising approach.',
  },
  {
    number: '04',
    title: 'CREATIVE & CAMPAIGN LAUNCH',
    description: 'We develop creatives and launch targeted campaigns.',
  },
  {
    number: '05',
    title: 'LEAD QUALIFICATION',
    description: 'We help organise and identify potential buyers.',
  },
  {
    number: '06',
    title: 'SITE VISIT GENERATION',
    description:
      'Your sales team connects with interested buyers and coordinates visits.',
  },
  {
    number: '07',
    title: 'BOOKING & BUSINESS GROWTH',
    description:
      'Track bookings and campaign performance with continuous optimisation.',
  },
] as const;

export function sanitizeUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed;
  }
  return '';
}

export function sanitizeSocialProfileUrl(url: string): string {
  const safe = sanitizeUrl(url);
  if (!safe || safe.startsWith('/')) return '';
  try {
    const parsed = new URL(safe);
    const pathname = parsed.pathname.replace(/\/+$/, '');
    if (!pathname) return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

export function buildWhatsAppUrl(text: string): string {
  const params = new URLSearchParams({ text: text.trim() });
  return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?${params.toString()}`;
}
