import { APP_DEMO_URL } from '@/lib/app-urls';

/** Labels are `nav.<key>`; service links also have a line of explanation in `nav.<key>D`. */
export type MenuLink = { key: string; path: string };
export type MenuGroup = { key: string; links: MenuLink[] };

const L = (key: string, path: string): MenuLink => ({ key, path });

export const LINKS = {
  service: L('service', '/google-play-testing-service'),
  hire: L('hire', '/android-app-testers'),
  agency: L('agency', '/guides/enterprise-onboarding'),
  demo: L('demo', APP_DEMO_URL),
  compare: L('compare', '/compare'),
  free: L('free', '/free-testers'),
  cases: L('cases', '/case-studies'),
  faq: L('faq', '/faq'),
  pricing: L('pricing', '/pricing'),
  how: L('how', '/how-it-works'),
  apps: L('apps', '/tested-apps'),
  reviews: L('reviews', '/reviews'),
  twelve: L('twelve', '/google-play-12-testers'),
  fourteen: L('fourteen', '/google-play-14-day-testing'),
  personal: L('personal', '/google-play-personal-developer-account'),
  tracks: L('tracks', '/android-closed-testing'),
  setup: L('setup', '/google-play-setup-guide'),
  closed: L('closed', '/blog/google-play-closed-testing'),
  checklist: L('checklist', '/resources/google-play-checklist'),
  publish: L('publish', '/blog/publish-app-google-play'),
  production: L('production', '/google-play-production-access-12-testers'),
  questions: L('questions', '/google-play-production-access-questions'),
  rejected: L('rejected', '/blog/app-rejected-google-play'),
  times: L('times', '/blog/google-play-approval-time'),
  blog: L('blog', '/blog'),
  about: L('about', '/about-us'),
  partners: L('partners', '/partners'),
  referral: L('referral', '/app-testing-referral-program'),
  changelog: L('changelog', '/changelog'),
  support: L('support', '/support'),
  contact: L('contact', '/contact-us'),
  custom: L('custom', '/submit-app'),
  feedback: L('feedback', '/feedback'),
  status: L('status', '/status'),
};

const K = LINKS;

export const SERVICE_MENU: MenuGroup[] = [
  { key: 'gService', links: [K.service, K.hire, K.agency, K.demo] },
  { key: 'gDecide', links: [K.compare, K.cases, K.faq, K.free] },
];

export const GUIDES_MENU: MenuGroup[] = [
  { key: 'gRule', links: [K.twelve, K.fourteen, K.personal, K.tracks] },
  { key: 'gSetup', links: [K.setup, K.closed, K.checklist, K.publish] },
  { key: 'gAfter', links: [K.production, K.questions, K.rejected, K.times] },
];

export const TOP_LINKS: MenuLink[] = [K.pricing, K.how, K.apps, K.reviews];

export const FOOTER_MENU: MenuGroup[] = [
  { key: 'gService', links: [K.service, K.hire, K.pricing, K.how, K.agency, K.compare, K.free] },
  { key: 'gRule', links: [K.twelve, K.fourteen, K.personal, K.tracks, K.production, K.questions] },
  { key: 'gGuides', links: [K.setup, K.closed, K.checklist, K.publish, K.rejected, K.times, K.blog] },
  { key: 'gCompany', links: [K.about, K.apps, K.reviews, K.cases, K.partners, K.referral, K.changelog] },
  { key: 'gHelp', links: [K.faq, K.support, K.contact, K.custom, K.feedback, K.status] },
];

export const MENU_PATHS = new Set(Object.values(LINKS).map((link) => link.path));
