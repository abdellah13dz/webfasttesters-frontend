'use client';

import { Linkedin } from 'lucide-react';
import { ClosingBand } from '@/components/marketing/closing-band';
import { useAnalytics } from '@/lib/analytics';
import { LEGAL_ENTITY_NAME, SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL, formatBusinessAddress } from '@/lib/business';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';

const teamMembers = [
  {
    nameKey: 'aboutUs.teamAlex',
    roleKey: 'aboutUs.teamAlexRole',
    bioKey: 'aboutUs.teamAlexBio',
    initials: 'AB',
    color: 'bg-blue-500',
    linkedin: 'https://www.linkedin.com/in/abdellah-benahmed-03a1601a2/',
  },
  {
    nameKey: 'aboutUs.teamSarah',
    roleKey: 'aboutUs.teamSarahRole',
    bioKey: 'aboutUs.teamSarahBio',
    initials: 'SM',
    color: 'bg-cyan-500',
  },
  {
    nameKey: 'aboutUs.teamDavid',
    roleKey: 'aboutUs.teamDavidRole',
    bioKey: 'aboutUs.teamDavidBio',
    initials: 'DP',
    color: 'bg-blue-500',
  },
  {
    nameKey: 'aboutUs.teamEmma',
    roleKey: 'aboutUs.teamEmmaRole',
    bioKey: 'aboutUs.teamEmmaBio',
    initials: 'EW',
    color: 'bg-cyan-500',
  },
];

export default function AboutUs() {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();
  const facts: [string, React.ReactNode][] = [
    [t('mk.about.company'), LEGAL_ENTITY_NAME],
    [t('mk.about.address'), <span key="a" dir="ltr" className="whitespace-pre-line">{formatBusinessAddress()}</span>],
    [t('mk.about.email'), <a key="e" href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4 hover:no-underline">{SUPPORT_EMAIL}</a>],
    [t('mk.about.phone'), <a key="p" dir="ltr" href={`tel:${SUPPORT_PHONE_TEL}`} className="underline underline-offset-4 hover:no-underline">{SUPPORT_PHONE_DISPLAY}</a>],
    [t('mk.about.reply'), t('aboutUs.supportStat')],
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="bg-[#0a1c42] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:px-8">
          <div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{t('aboutUs.title')}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d5e0f7]">{t('mk.about.lead')}</p>
          </div>
          <dl className="self-end border-t border-white/20">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-6 border-b border-white/20 py-3">
                <dt className="text-[#c6d4f1]">{name}</dt>
                <dd className="text-end font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('aboutUs.fromFrustrationToSolution')}</h2>
          <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>{t('aboutUs.storyP1')}</p>
            <p>{t('aboutUs.storyP2')}</p>
            <p>{t('aboutUs.storyP3')}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('aboutUs.whatWeStandFor')}</h2>
          <dl className="mt-10 grid gap-x-12 border-t border-border lg:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border-b border-border py-6">
                <dt className="text-xl font-bold">{t(`aboutUs.value${i}Title`)}</dt>
                <dd className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">{t(`aboutUs.value${i}Desc`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('aboutUs.ourTeam')}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <li key={member.nameKey}>
                <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-[#0a1c42] text-lg font-bold text-white">
                  {member.initials}
                </span>
                <p className="mt-4 text-lg font-bold">{t(member.nameKey)}</p>
                <p className="font-medium text-blue-700 dark:text-blue-300">{t(member.roleKey)}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t(member.bioKey)}</p>
                {'linkedin' in member && member.linkedin ? (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-10 items-center gap-2 font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
                  >
                    <Linkedin className="size-4" aria-hidden />
                    LinkedIn
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand
        onStart={() => {
          trackCta('about_cta');
          goToGetStartedPricing(currentPath, navigate, 'about');
        }}
      />
    </div>
  );
}
