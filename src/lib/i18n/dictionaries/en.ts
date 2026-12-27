import { en } from '../locales/en';
import { contentPagesEn } from '../locales/content-pages/en';
import { closedTestingGuideEn } from '../locales/closed-testing-guide/en';
import { legalPagesEn } from '../locales/legal-pages/en';
import { patchEn } from '../locales/patches/en';

const dictionary: Record<string, string> = {
  ...en,
  ...contentPagesEn,
  ...legalPagesEn,
  ...closedTestingGuideEn,
  ...patchEn,
};

export default dictionary;
