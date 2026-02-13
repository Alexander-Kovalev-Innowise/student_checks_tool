import enTranslations from './locales/en.json';
import { Translations, Locale, defaultLocale } from './types';

const translations: Record<Locale, Translations> = {
  en: enTranslations as Translations,
};

export const getTranslations = (locale: Locale = defaultLocale): Translations => {
  return translations[locale] || translations[defaultLocale];
};

export { defaultLocale };
export type { Translations, Locale };

