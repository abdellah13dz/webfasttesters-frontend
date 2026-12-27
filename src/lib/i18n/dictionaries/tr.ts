import { tr } from '../locales/tr';
import { contentPagesTr } from '../locales/content-pages/tr';
import { closedTestingGuideTr } from '../locales/closed-testing-guide/tr';
import { legalPagesTr } from '../locales/legal-pages/tr';
import { legalPagesTrSupplement } from '../locales/legal-pages/tr-supplement';
import { patchTr } from '../locales/patches/tr';

const dictionary: Record<string, string> = {
  ...tr,
  ...contentPagesTr,
  ...legalPagesTr,
  ...legalPagesTrSupplement,
  ...closedTestingGuideTr,
  ...patchTr,
};

export default dictionary;
