export  const LOCALE_KEY = 'NEXT_LOCALE';
export type Locale = (typeof locales)[number];

export const locales = ['ru', 'kk'] as const;
export const defaultLocale: Locale = 'ru';