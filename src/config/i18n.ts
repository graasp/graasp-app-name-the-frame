import { initReactI18next, useTranslation } from 'react-i18next';

import i18n from 'i18next';

import en from '../langs/en.json';
import fr from '../langs/fr.json';

export const DEFAULT_LANG = 'en';

export const APP_NAMESPACE = 'name_the_frame';

i18n.use(initReactI18next).init({
  resources: {
    en: { [APP_NAMESPACE]: en },
    fr: { [APP_NAMESPACE]: fr },
  },
  lng: DEFAULT_LANG,
  fallbackLng: DEFAULT_LANG,
  // debug only when not in production
  debug: import.meta.env.DEV,
  ns: [APP_NAMESPACE],
  defaultNS: APP_NAMESPACE,
  keySeparator: false,
  interpolation: {
    escapeValue: false,
    formatSeparator: ',',
  },
});

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export const useAppTranslation = () => useTranslation(APP_NAMESPACE);

export default i18n;
