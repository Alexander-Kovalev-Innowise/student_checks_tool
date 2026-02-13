import enTranslations from './locales/en.json';

export type TranslationKey = keyof typeof enTranslations;
export type NestedTranslationKey<T extends TranslationKey> = keyof (typeof enTranslations)[T];

export interface Translations {
  common: typeof enTranslations.common;
  home: typeof enTranslations.home;
  warning: typeof enTranslations.warning;
  check: typeof enTranslations.check;
  results: typeof enTranslations.results;
}

export type Locale = 'en';

export const defaultLocale: Locale = 'en';

