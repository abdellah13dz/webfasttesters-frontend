'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { ArrowRight, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useAnalytics } from '@/lib/analytics';
import { APP_DASHBOARD_URL, APP_LOGIN_URL } from '@/lib/app-urls';
import { useAppLoggedIn } from '@/lib/hooks/use-app-logged-in';
import { useLanguage } from '@/lib/i18n/context';
import { LANGUAGES, localeFromPath, type Language } from '@/lib/i18n/languages';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';
import { GUIDES_MENU, LINKS, SERVICE_MENU, TOP_LINKS, type MenuGroup, type MenuLink } from '@/lib/site-menu';
import { cn } from '@/lib/utils';

type Panel = 'service' | 'guides';

const FOCUS = 'outline-none focus-visible:ring-2 focus-visible:ring-blue-600';

function MenuAnchor({
  link,
  className,
  onNavigate,
  children,
}: {
  link: MenuLink;
  className: string;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  if (link.path.startsWith('http')) {
    return (
      <a href={link.path} target="_blank" rel="noopener" onClick={onNavigate} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={link.path} prefetch={false} onClick={onNavigate} className={className}>
      {children}
    </Link>
  );
}

export function Header() {
  const { currentPath, navigate } = useRouter();
  const { trackCta } = useAnalytics();
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage, t, isRtl } = useLanguage();
  const isLoggedIn = useAppLoggedIn();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [mounted, setMounted] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<Panel, HTMLButtonElement | null>>({ service: null, guides: null });

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setPanel(null);
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.classList.add('mobile-nav-open');
    return () => document.body.classList.remove('mobile-nav-open');
  }, [mobileOpen]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      triggers.current[panel]?.focus();
      setPanel(null);
    };
    const onOutside = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [panel]);

  const close = () => {
    setPanel(null);
    setMobileOpen(false);
  };
  const start = () => {
    trackCta('signup', undefined, 'signup_click');
    close();
    goToGetStartedPricing(currentPath, navigate);
  };
  const login = () => {
    trackCta('login', undefined, 'login_click');
    close();
    navigate(APP_LOGIN_URL);
  };
  const dashboard = () => {
    trackCta('dashboard');
    close();
    navigate(APP_DASHBOARD_URL);
  };
  const chooseLanguage = (code: Language) => {
    setLanguage(code);
    if (localeFromPath(currentPath)) navigate(code === 'en' ? '/' : `/${code}`);
  };

  const currentLang = LANGUAGES.find((lang) => lang.code === language) || LANGUAGES[0];
  const inGroup = (groups: MenuGroup[]) => groups.some((group) => group.links.some((link) => link.path === currentPath));
  const barItem = (active: boolean) =>
    cn(
      'flex h-10 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[15px] font-medium transition-colors',
      FOCUS,
      active ? 'text-blue-700 dark:text-blue-300' : 'text-foreground/80 hover:bg-muted hover:text-foreground',
    );

  const themeButton = mounted ? (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t(resolvedTheme === 'dark' ? 'nav.light' : 'nav.dark')}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="size-10 text-muted-foreground hover:text-foreground"
    >
      {resolvedTheme === 'dark' ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
    </Button>
  ) : (
    <span className="size-10" aria-hidden />
  );

  const trigger = (name: Panel, groups: MenuGroup[]) => (
    <button
      type="button"
      ref={(element) => {
        triggers.current[name] = element;
      }}
      aria-expanded={panel === name}
      aria-controls={`menu-${name}`}
      onClick={() => setPanel(panel === name ? null : name)}
      className={cn(barItem(inGroup(groups)), 'cursor-pointer', panel === name && 'bg-muted text-foreground')}
    >
      {t(`nav.${name}Menu`)}
      <ChevronDown className={cn('size-4 shrink-0 transition-transform', panel === name && 'rotate-180')} aria-hidden />
    </button>
  );

  // The panels stay in the HTML while closed, so search engines can follow the links on every page.
  const panelClass = (name: Panel) =>
    cn('absolute inset-x-0 top-full border-b border-border bg-background shadow-xl shadow-black/10', panel !== name && 'hidden');

  const group = ({ key, links }: MenuGroup, detailed: boolean) => (
    <div key={key}>
      <p className="px-3 text-sm font-semibold text-muted-foreground">{t(`nav.${key}`)}</p>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.key}>
            <MenuAnchor
              link={link}
              onNavigate={close}
              className={cn('block rounded-lg px-3 py-2.5 hover:bg-muted', FOCUS, link.path === currentPath && 'bg-muted')}
            >
              <span className="block font-semibold text-foreground">{t(`nav.${link.key}`)}</span>
              {detailed ? (
                <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{t(`nav.${link.key}D`)}</span>
              ) : null}
            </MenuAnchor>
          </li>
        ))}
      </ul>
    </div>
  );

  const mobileGroup = (name: Panel, groups: MenuGroup[]) => (
    <details className="group border-b border-border">
      <summary
        className={cn(
          'flex min-h-13 cursor-pointer list-none items-center justify-between rounded text-lg font-semibold [&::-webkit-details-marker]:hidden',
          FOCUS,
        )}
      >
        {t(`nav.${name}Menu`)}
        <ChevronDown className="size-5 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="space-y-4 pb-4">
        {groups.map(({ key, links }) => (
          <div key={key}>
            <p className="text-sm font-semibold text-muted-foreground">{t(`nav.${key}`)}</p>
            <ul>
              {links.map((link) => (
                <li key={link.key}>
                  <MenuAnchor
                    link={link}
                    onNavigate={close}
                    className={cn('flex min-h-11 items-center rounded', FOCUS, link.path === currentPath && 'font-semibold text-blue-700 dark:text-blue-300')}
                  >
                    {t(`nav.${link.key}`)}
                  </MenuAnchor>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );

  return (
    <header
      ref={headerRef}
      className="safe-area-top safe-area-x relative w-full min-w-0 max-w-full border-b border-border bg-background"
    >
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={(event) => {
            if (currentPath === '/') {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            close();
          }}
          className={cn('flex min-w-0 shrink items-center gap-2 rounded', FOCUS)}
        >
          <BrandLogo size="lg" priority />
          <span className="truncate text-lg font-bold tracking-tight text-foreground">{t('header.brandName')}</span>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Primary">
          {trigger('service', SERVICE_MENU)}
          {TOP_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.path}
              aria-current={currentPath === link.path ? 'page' : undefined}
              onClick={() => setPanel(null)}
              className={barItem(currentPath === link.path)}
            >
              {t(`nav.${link.key}`)}
            </Link>
          ))}
          {trigger('guides', GUIDES_MENU)}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 xl:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                suppressHydrationWarning
                aria-label={t('header.language')}
                className={cn('flex h-10 cursor-pointer items-center gap-1 rounded-md px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground', FOCUS)}
              >
                <Globe className="size-4.5" aria-hidden />
                {currentLang.shortLabel}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {LANGUAGES.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => chooseLanguage(lang.code)}
                  className={cn('min-h-9 cursor-pointer', language === lang.code && 'font-semibold text-blue-700 dark:text-blue-300')}
                >
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {themeButton}
          {isLoggedIn ? (
            <Button onClick={dashboard} className="h-10 bg-blue-600 px-4 font-semibold text-white hover:bg-blue-700">
              {t('header.dashboard')}
            </Button>
          ) : (
            <>
              <Button variant="ghost" onClick={login} className="h-10 px-3 text-[15px]">
                {t('header.login')}
              </Button>
              <Button onClick={start} className="h-10 bg-blue-600 px-4 font-semibold text-white hover:bg-blue-700">
                {t('mk.price.cta')}
              </Button>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1 xl:hidden">
          {themeButton}
          <Button
            onClick={isLoggedIn ? dashboard : start}
            className="hidden h-10 bg-blue-600 px-4 font-semibold text-white hover:bg-blue-700 sm:inline-flex"
          >
            {t(isLoggedIn ? 'header.dashboard' : 'mk.price.cta')}
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t('header.menu')} className="size-11">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={isRtl ? 'left' : 'right'}
              className="safe-area-top safe-area-bottom w-full max-w-none gap-0 border-border bg-background p-0 sm:max-w-sm [&>button]:hidden"
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
                <SheetTitle className="flex items-center gap-2 text-lg font-bold">
                  <BrandLogo size="sm" />
                  {t('header.brandName')}
                </SheetTitle>
                <Button variant="ghost" size="icon" aria-label={t('nav.close')} className="size-11" onClick={() => setMobileOpen(false)}>
                  <X className="size-6" />
                </Button>
              </div>

              <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6" aria-label={t('header.menu')}>
                {mobileGroup('service', SERVICE_MENU)}
                {TOP_LINKS.map((link) => (
                  <Link
                    key={link.key}
                    href={link.path}
                    onClick={close}
                    className={cn(
                      'flex min-h-13 items-center rounded border-b border-border text-lg font-semibold',
                      FOCUS,
                      currentPath === link.path && 'text-blue-700 dark:text-blue-300',
                    )}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                ))}
                {mobileGroup('guides', GUIDES_MENU)}
                {[LINKS.blog, LINKS.contact].map((link) => (
                  <Link
                    key={link.key}
                    href={link.path}
                    onClick={close}
                    className={cn('flex min-h-13 items-center rounded border-b border-border text-lg font-semibold', FOCUS)}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                ))}
                <p className="mt-6 text-sm font-semibold text-muted-foreground">{t('header.language')}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      type="button"
                      key={lang.code}
                      lang={lang.code}
                      aria-pressed={language === lang.code}
                      onClick={() => {
                        chooseLanguage(lang.code);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        'min-h-11 cursor-pointer rounded-lg border text-sm font-medium',
                        FOCUS,
                        language === lang.code ? 'border-blue-600 text-blue-700 dark:text-blue-300' : 'border-border',
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </nav>

              <div className="flex shrink-0 gap-2 border-t border-border p-4">
                {isLoggedIn ? (
                  <Button onClick={dashboard} className="h-12 flex-1 bg-blue-600 text-base font-bold text-white hover:bg-blue-700">
                    {t('header.dashboard')}
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" onClick={login} className="h-12 flex-1 text-base font-semibold">
                      {t('header.login')}
                    </Button>
                    <Button onClick={start} className="h-12 flex-1 bg-blue-600 text-base font-bold text-white hover:bg-blue-700">
                      {t('mk.price.cta')}
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div id="menu-service" className={panelClass('service')}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[1fr_1fr_18rem]">
          {SERVICE_MENU.map((item) => group(item, true))}
          <div className="flex flex-col rounded-2xl bg-[#0a1c42] p-6 text-white">
            <p className="text-5xl font-bold tracking-tight">$15</p>
            <p className="mt-3 leading-relaxed text-[#d5e0f7]">{t('mk.close.text')}</p>
            <Button onClick={start} className="mt-auto h-12 bg-white text-base font-bold text-blue-800 hover:bg-blue-50">
              {t('mk.price.cta')}
            </Button>
          </div>
        </div>
      </div>

      <div id="menu-guides" className={panelClass('guides')}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-6 pt-8 lg:grid-cols-3">{GUIDES_MENU.map((item) => group(item, false))}</div>
        <div className="mx-auto max-w-7xl px-8 pb-7">
          <Link
            href="/blog"
            prefetch={false}
            onClick={close}
            className={cn('inline-flex items-center gap-2 rounded font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-300', FOCUS)}
          >
            {t('nav.allArticles')}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
