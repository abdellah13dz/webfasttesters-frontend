import { ar } from '../locales/ar';
import { contentPagesAr } from '../locales/content-pages/ar';
import { closedTestingGuideAr } from '../locales/closed-testing-guide/ar';
import { legalPagesAr } from '../locales/legal-pages/ar';
import { legalPagesArSupplement } from '../locales/legal-pages/ar-supplement';
import { patchAr } from '../locales/patches/ar';

const dictionary: Record<string, string> = {
  ...ar,
  ...contentPagesAr,
  ...legalPagesAr,
  ...legalPagesArSupplement,
  ...closedTestingGuideAr,
  ...patchAr,
};

export default dictionary;
