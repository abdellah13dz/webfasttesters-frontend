import { hi } from '../locales/hi';
import { closedTestingGuideHi } from '../locales/closed-testing-guide/hi';

const dictionary: Record<string, string> = {
  ...hi,
  ...closedTestingGuideHi,
};

export default dictionary;
