import type { LucideIcon } from 'lucide-react';
import {
  Users,
  Clock,
  CreditCard,
  UserCheck,
  Calendar,
  Shield,
  Globe,
  Scale,
  RefreshCw,
  Layers,
  HeartHandshake,
  Smartphone,
  CheckCircle2,
  Lock,
  HelpCircle,
} from 'lucide-react';

export const HOME_FAQ_COUNT = 16;
/** Questions on the home page. The chapters above them already cover the rule, price and refunds. */
export const HOME_FAQ_PREVIEW = [12, 14, 13, 5, 9, 10, 15, 16, 7, 8];

/** Questions on the page about the testers. */
export const HIRE_TESTERS_FAQ = [13, 9, 7, 5, 15, 14];

/** [question key, answer key] on the pricing page, visible and in the structured data. */
export const PRICING_FAQ: [string, string][] = [
  ['pricing.faq1Q', 'pricing.faq1A'],
  ['homeFaq.fallback16Q', 'homeFaq.fallback16A'],
  ['faq.q6', 'faq.a6'],
  ['homeFaq.fallback10Q', 'homeFaq.fallback10A'],
  ['pricing.faq2Q', 'pricing.faq2A'],
  ['homeFaq.fallback14Q', 'homeFaq.fallback14A'],
  ['pricing.faq3Q', 'pricing.faq3A'],
  ['homeFaq.fallback9Q', 'homeFaq.fallback9A'],
];

export type FaqI18nItemDef = {
  id: string;
  questionKey: string;
  answerKey: string;
  icon: LucideIcon;
};

const homeFaqIcons: LucideIcon[] = [
  Users,
  Clock,
  CreditCard,
  UserCheck,
  Calendar,
  Shield,
  Globe,
  Scale,
  RefreshCw,
  Layers,
  HeartHandshake,
  CheckCircle2,
  UserCheck,
  Shield,
  Smartphone,
  CreditCard,
];

export function getHomeFaqI18nItems(): FaqI18nItemDef[] {
  return Array.from({ length: HOME_FAQ_COUNT }, (_, index) => {
    const i = index + 1;
    return {
      id: `home-faq-${i}`,
      questionKey: `homeFaq.fallback${i}Q`,
      answerKey: `homeFaq.fallback${i}A`,
      icon: homeFaqIcons[index] ?? HelpCircle,
    };
  });
}

/** Extra topics on the full FAQ page (beyond the home section list). */
export const supplementalFaqI18nItems: FaqI18nItemDef[] = [
  {
    id: 'faq-policy',
    questionKey: 'faq.q1',
    answerKey: 'faq.a1',
    icon: Smartphone,
  },
  {
    id: 'faq-how-it-works',
    questionKey: 'faq.q2',
    answerKey: 'faq.a2',
    icon: Users,
  },
  {
    id: 'faq-multiple-apps',
    questionKey: 'faq.q6',
    answerKey: 'faq.a6',
    icon: CheckCircle2,
  },
  {
    id: 'faq-data-security',
    questionKey: 'faq.q8',
    answerKey: 'faq.a8',
    icon: Lock,
  },
];

export function getFullFaqI18nItems(): FaqI18nItemDef[] {
  return [...getHomeFaqI18nItems(), ...supplementalFaqI18nItems];
}
