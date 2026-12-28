import type { Language } from './languages';

type Dictionary = Record<string, string>;

/** English is always loaded. The others are fetched only by people who read them. */
const loaders: Record<Exclude<Language, 'en'>, () => Promise<{ default: Dictionary }>> = {
  es: () => import('./dictionaries/es'),
  tr: () => import('./dictionaries/tr'),
  ar: () => import('./dictionaries/ar'),
  hi: () => import('./dictionaries/hi'),
  pl: () => import('./dictionaries/pl'),
};

export async function loadDictionary(language: Exclude<Language, 'en'>): Promise<Dictionary> {
  return (await loaders[language]()).default;
}

/** Text used on the language pages, so they are complete in the server HTML. */
const PAGE_NAMESPACES = new Set([
  'banner', 'header', 'footer', 'legal', 'croHero', 'howItWorks', 'pricing', 'seoLanding', 'proof',
  'cookies', 'chat', 'breadcrumbs', 'mobileCta', 'homeTrust', 'trustpilot', 'newsletter', 'common', 'blogArticle',
  'nav', 'mk', 'heroScene',
]);

export async function loadPageMessages(language: Exclude<Language, 'en'>): Promise<Dictionary> {
  const dictionary = await loadDictionary(language);
  return Object.fromEntries(
    Object.entries(dictionary).filter(([key]) => PAGE_NAMESPACES.has(key.split('.')[0])),
  );
}
