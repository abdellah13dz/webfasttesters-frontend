'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { BusinessLegalNotice } from '@/components/business-legal-notice';
import { NewsletterSection } from '@/components/newsletter-section';
import { SubmitAppTestingCta } from '@/components/submit-app-testing-cta';
import { TrustpilotWidget } from '@/components/trustpilot/trustpilot-widget';
import { LEGAL_ENTITY_NAME } from '@/lib/business';
import { FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL } from '@/lib/contact';
import { useSiteNavigation } from '@/lib/hooks/use-site-navigation';
import { useLanguage } from '@/lib/i18n/context';
import { LANGUAGES } from '@/lib/i18n/languages';
import { FALLBACK_NAVIGATION, resolveNavLabel } from '@/lib/navigation';
import { shouldShowFooterSubmitCta } from '@/lib/page-has-dashboard-cta';
import { useRouter } from '@/lib/router';
import { FOOTER_MENU, MENU_PATHS } from '@/lib/site-menu';
import type { NavLink } from '@/lib/site-settings';

const SOCIAL = [
  { name: 'Facebook', url: FACEBOOK_URL, Icon: Facebook },
  { name: 'Instagram', url: INSTAGRAM_URL, Icon: Instagram },
  { name: 'YouTube', url: YOUTUBE_URL, Icon: Youtube },
];

const LINK = 'flex min-h-10 items-center rounded text-[15px] text-[#c6d4f1] outline-none hover:text-white hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-white';

const byPath = (links: NavLink[]) => [...new Map(links.map((link) => [link.path, link])).values()];

/** Always navy, in both themes: `dark` gives the shared parts inside their dark colours. */
export function Footer() {
  const { currentPath } = useRouter();
  const { t, setLanguage } = useLanguage();
  const navigation = useSiteNavigation();
  const legal = byPath([...FALLBACK_NAVIGATION.footerLegal, ...(navigation.footerLegal ?? [])]);
  // Links an editor added in the CMS that the menu does not already have.
  const extra = byPath((navigation.footerSections ?? []).flatMap((section) => section.links)).filter(
    (link) => !MENU_PATHS.has(link.path),
  );

  return (
    <footer className="dark safe-area-x relative mt-auto bg-[#0a1c42] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-2 rounded outline-none focus-visible:ring-2 focus-visible:ring-white">
              <BrandLogo size="md" />
              <span className="text-xl font-bold">{t('footer.brandName')}</span>
            </Link>
            <p className="mt-3 leading-relaxed text-[#c6d4f1]">
              {t('footer.helpingDevelopers')} {t('footer.appsPublished')}
            </p>
          </div>
          <div className="w-full lg:max-w-sm">
            <TrustpilotWidget className="w-full" variant="compact" align="start" />
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 py-12 md:grid-cols-3 lg:grid-cols-5">
          {FOOTER_MENU.map(({ key, links }) => (
            <div key={key}>
              <p className="mb-2 font-semibold">{t(`nav.${key}`)}</p>
              <ul>
                {links.map((link) => (
                  <li key={link.key}>
                    <Link href={link.path} prefetch={false} className={LINK}>
                      {t(`nav.${link.key}`)}
                    </Link>
                  </li>
                ))}
                {key === 'gGuides'
                  ? extra.map((link) => (
                      <li key={link.path}>
                        <Link href={link.path} prefetch={false} className={LINK}>
                          {resolveNavLabel(link, t)}
                        </Link>
                      </li>
                    ))
                  : null}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-6 border-t border-white/15 py-8">
          {shouldShowFooterSubmitCta(currentPath) ? <SubmitAppTestingCta variant="banner" /> : null}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <NewsletterSection variant="inline" title={t('footer.newsletterTitle')} />
            <div className="flex gap-1">
              {SOCIAL.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex size-11 items-center justify-center rounded-lg text-[#c6d4f1] outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-8 [&_*]:text-[#c6d4f1]">
          <BusinessLegalNotice />
        </div>

        <nav aria-label={t('header.language')} className="flex flex-wrap gap-x-6 border-t border-white/15 py-4">
          {LANGUAGES.map(({ code, label }) => (
            <Link
              key={code}
              href={code === 'en' ? '/' : `/${code}`}
              hrefLang={code}
              lang={code}
              prefetch={false}
              onClick={() => setLanguage(code)}
              className={LINK}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="safe-area-bottom flex flex-col gap-4 border-t border-white/15 pb-24 pt-6 text-sm text-[#c6d4f1] md:pb-8 lg:flex-row lg:justify-between">
          <p>
            © {new Date().getFullYear()} {LEGAL_ENTITY_NAME}. {t('footer.allRightsReserved')}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {legal.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                prefetch={false}
                className="flex min-h-8 items-center rounded outline-none hover:text-white hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-white"
              >
                {resolveNavLabel(link, t)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
