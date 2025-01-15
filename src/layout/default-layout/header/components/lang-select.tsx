import { useState } from 'react';
import styles from '../styles.module.css';
import { defaultLocale, Locale, LOCALE_KEY, LOCALES } from '@/i18n/config';
import { setUserLocale } from '@/service/locale';
import Cookies from 'js-cookie';

export const LanguageSelect = () => {
  const[open,setOpen] = useState(false);

  const toggle = () => setOpen(prev => !prev);

  const onSelectLang = (locale: Locale) => {
    setUserLocale(locale);
    setOpen(false);
  };

  const CURR_LOCALE = Cookies.get(LOCALE_KEY) as Locale || defaultLocale;


  return (
    <div className={styles.langSelectWrapper}>
      <button className={styles.authBtn} onClick={toggle}>{LOCALES[CURR_LOCALE]}</button>
      <div className={open ? styles.langSelect : styles.none}>
        {Object.keys(LOCALES).map((locale) => (
          <div key={locale} onClick={() => onSelectLang(locale as Locale)}>
            {LOCALES[locale as Locale]}
          </div>
        ))}
      </div>
    </div>
  );
};