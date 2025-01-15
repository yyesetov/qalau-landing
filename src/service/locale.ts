'use server';

import {cookies} from 'next/headers';
import {LOCALE_KEY, Locale, defaultLocale} from '@/i18n/config';



export async function getUserLocale() {
  return cookies().get(LOCALE_KEY)?.value || defaultLocale;
}

export async function setUserLocale(locale: Locale) {
  cookies().set(LOCALE_KEY, locale);
}