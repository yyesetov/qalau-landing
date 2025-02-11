import { getUserLocale } from '@/service/locale';
import {getRequestConfig} from 'next-intl/server';
import { defaultLocale, Locale, locales } from './config';
 
export default getRequestConfig(async () => {
  
  const cookieLocale = await getUserLocale() ;
 
  const locale = locales.includes(cookieLocale as Locale) ? cookieLocale : defaultLocale;
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});