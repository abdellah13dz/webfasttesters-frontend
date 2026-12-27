'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/lib/i18n/context';
import { useRouter } from '@/lib/router';
import { grantAnalyticsConsent, trackPageView as trackGooglePageView } from '@/lib/google-tracking';
import { trackPageView } from '@/lib/analytics';
import { activateMetaPixelAfterConsent } from '@/components/meta-pixel';
import { COOKIE_STORAGE_KEY } from '@/lib/analytics-consent';

const STORAGE_KEY = COOKIE_STORAGE_KEY;

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const { t } = useLanguage();
  const { navigate } = useRouter();

  useEffect(() => {
    try {
      const preference = localStorage.getItem(STORAGE_KEY);
      if (!preference) {
        const timer = setTimeout(() => {
          setVisible(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      /* storage can throw in private mode — show the banner */
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // On phones the price bar and chat button wait until this notice is answered (see globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute('data-cookie-notice', visible);
    return () => document.documentElement.removeAttribute('data-cookie-notice');
  }, [visible]);

  // On mobile, push the cookie bar above the footer when footer is visible
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      /* ignore */
    }
    try {
      grantAnalyticsConsent();
      trackGooglePageView(window.location.pathname);
      trackPageView(window.location.pathname);
      activateMetaPixelAfterConsent(undefined, window.location.pathname);
      window.dispatchEvent(new Event('ft-meta-consent'));
    } catch {
      /* analytics must never crash the site */
    }
    setVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'declined');
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  const handleLearnMore = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate('/cookie-policy');
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-x-0 z-[46] p-2 sm:p-6 transition-all duration-300 ${
        footerVisible
          ? 'bottom-16 md:bottom-6'
          : 'bottom-0'
      }`}
    >      <Card className="mx-auto max-w-3xl gap-0 py-0 border-border/60 bg-card/95 backdrop-blur-md shadow-xl">
        <div className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
          {/* Text content */}
          <div className="flex-1 space-y-1">
            <p className="text-[13px] leading-snug text-foreground sm:text-sm sm:leading-relaxed">
              {t('cookies.message')}{' '}
              <button
                type="button"
                onClick={handleLearnMore}
                className="text-blue-500 underline underline-offset-2 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {t('cookies.learnMore')}
              </button>
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecline}
              className="min-h-11 flex-1 cursor-pointer text-sm sm:flex-none"
            >
              {t('cookies.decline')}
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
              className="min-h-11 flex-1 cursor-pointer bg-blue-600 text-sm text-white hover:bg-blue-700 sm:flex-none"
            >
              {t('cookies.acceptAll')}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
