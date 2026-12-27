import { es } from '../locales/es';
import { contentPagesEs } from '../locales/content-pages/es';
import { closedTestingGuideEs } from '../locales/closed-testing-guide/es';
import { legalPagesEs } from '../locales/legal-pages/es';
import { legalPagesEsSupplement } from '../locales/legal-pages/es-supplement';
import { patchEs } from '../locales/patches/es';

const dictionary: Record<string, string> = {
  ...es,
  ...contentPagesEs,
  ...legalPagesEs,
  ...legalPagesEsSupplement,
  ...closedTestingGuideEs,
  ...patchEs,
};

export default dictionary;
