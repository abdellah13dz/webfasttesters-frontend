export const LANGUAGES = [
  { code: 'en', label: 'English', shortLabel: 'EN', ogLocale: 'en_US' },
  { code: 'es', label: 'Español', shortLabel: 'ES', ogLocale: 'es_ES' },
  { code: 'tr', label: 'Türkçe', shortLabel: 'TR', ogLocale: 'tr_TR' },
  { code: 'ar', label: 'العربية', shortLabel: 'AR', ogLocale: 'ar_SA' },
  { code: 'hi', label: 'हिन्दी', shortLabel: 'HI', ogLocale: 'hi_IN' },
  { code: 'pl', label: 'Polski', shortLabel: 'PL', ogLocale: 'pl_PL' },
] as const;

export type Language = (typeof LANGUAGES)[number]['code'];

/** Languages with a page of their own, such as /es. English is the home page. */
export const LOCALE_PAGES = LANGUAGES.filter((language) => language.code !== 'en');

export function isLanguage(value: string | null | undefined): value is Language {
  return LANGUAGES.some((language) => language.code === value);
}

/** The language of a path such as /es, or null. */
export function localeFromPath(path: string): Language | null {
  const segment = path.split('/')[1];
  return LOCALE_PAGES.some((language) => language.code === segment) ? (segment as Language) : null;
}

/** hreflang map shared by the home page and the language pages. */
export function languageAlternates(siteUrl: string): Record<string, string> {
  return {
    en: siteUrl,
    ...Object.fromEntries(LOCALE_PAGES.map(({ code }) => [code, `${siteUrl}/${code}`])),
    'x-default': siteUrl,
  };
}
