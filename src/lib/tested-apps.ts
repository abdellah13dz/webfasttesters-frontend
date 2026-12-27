export type AppGroup = 'games' | 'business' | 'health' | 'learning' | 'tools' | 'life';
export const APP_GROUPS: AppGroup[] = ['games', 'business', 'health', 'learning', 'tools', 'life'];

/** One app from its public Google Play page. */
export type TestedApp = {
  packageName: string;
  name: string;
  icon: string;
  summary: string;
  category: string;
};

const GROUP_BY_CATEGORY: Record<string, AppGroup> = {
  BUSINESS: 'business',
  FINANCE: 'business',
  PRODUCTIVITY: 'business',
  HEALTH_AND_FITNESS: 'health',
  MEDICAL: 'health',
  SPORTS: 'health',
  EDUCATION: 'learning',
  BOOKS_AND_REFERENCE: 'learning',
  TOOLS: 'tools',
  COMMUNICATION: 'tools',
  VIDEO_PLAYERS: 'tools',
  PHOTOGRAPHY: 'tools',
  MUSIC_AND_AUDIO: 'tools',
  PERSONALIZATION: 'tools',
};

export function appGroup(app: TestedApp): AppGroup {
  if (app.category.startsWith('GAME')) return 'games';
  return GROUP_BY_CATEGORY[app.category] ?? 'life';
}

export const playStoreUrl = (packageName: string) =>
  `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageName)}`;

/** Google serves any size of an icon from the same address. */
export const appIconUrl = (icon: string, size: number) => `${icon.replace(/=[^/=]*$/, '')}=s${size}-rw`;
