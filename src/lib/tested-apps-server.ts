import snapshot from '@/data/tested-apps.json';
import type { TestedApp } from '@/lib/tested-apps';

const API_URL = 'https://api.fasttesters.com/api/public-apps';

/**
 * Not shown on the site. Add a package name when an owner asks to be removed,
 * or when an app does not fit next to our name (betting, "earn money" typing
 * tasks, webcam dating, video downloaders).
 */
const HIDDEN = new Set([
  'com.vyntra.video.allvideo.downloader',
  'com.chatligue.chatligue_app',
  'com.totobul.sportotobul',
  'com.playgames.teenpattimasters',
  'com.pampremium.app',
  'com.shristy.typingjob',
  'com.prithvi.typingjob',
  'com.prithvi.earnmoney',
  'com.prithvi.quiz',
]);

const isApp = (app: TestedApp) =>
  Boolean(app?.packageName && app.name) && /^https:\/\/play-lh\.googleusercontent\.com\//.test(app.icon ?? '');

/** Finished apps that the app API found on Google Play. The saved list covers a restart of the API. */
export async function getTestedApps(): Promise<TestedApp[]> {
  let apps: TestedApp[] = [];
  try {
    const res = await fetch(API_URL, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    const body = res.ok ? await res.json() : null;
    if (body?.data?.checkedAt && Array.isArray(body.data.apps)) apps = body.data.apps.filter(isApp);
  } catch {
    // Use the saved list below.
  }
  if (apps.length === 0) apps = snapshot as TestedApp[];
  return apps.filter((app) => !HIDDEN.has(app.packageName));
}
