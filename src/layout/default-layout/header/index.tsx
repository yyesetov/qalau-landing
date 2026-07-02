'use client';

import Image from 'next/image';
import React, { useEffect } from 'react';

import clsx from 'classnames';
import Cookies from 'js-cookie';

import styles from './styles.module.css';
import BrandIcon from '../../../../public/assets/brand-logo-light.svg';
import { isTokenExpired } from '@/utils';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/config/app-keys';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { setUserLocale } from '@/service/locale';
import { LOCALE_KEY } from '@/i18n/config';
import { LanguageSelect } from './components/lang-select';


const Header: React.FC = () => {
  const CURR_LOCALE = Cookies.get(LOCALE_KEY) || 'ru';
  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;

  const router = useRouter();
  const t = useTranslations("Header");
  const [isAuth ,setIsAuth] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);


  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({behavior:"smooth",block:"start"});
  };

  const redirectToApp = () => router.push(`${BASE_URL}/app/project`);

  const onSelectKaz = () => {
    setUserLocale('kk');
  };

  const onSelectRu =() => {
    setUserLocale('ru');
  };

  useEffect(() => {
    const initApp = () => {
      try{
        const accessToken = Cookies.get(ACCESS_TOKEN_KEY);
        const refreshToken = Cookies.get(REFRESH_TOKEN_KEY);
    
        const accessTokenExpired = isTokenExpired(accessToken ?? '');
        const refreshTokenExpired = isTokenExpired(refreshToken ?? '');
  
        setIsAuth(!(accessTokenExpired || refreshTokenExpired));
      }catch(e) {
        console.log(e);
        setIsAuth(false);
      } 
    };

    initApp();

  },[]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <header className={clsx(styles.wrapper, isScrolled && styles.scrolled)}>
      <Image src={BrandIcon} alt='Brand Icon' className={styles.brand} />
      <div className={styles.logoWrapper}>
        <div className={styles.linkWrapper}>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('problem-solution')}> 
            {t("problem-solution")}
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo("about-us")}>
            {t("about-us")} 
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('faq')}>
            {t("tariff")}
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('partners')}>
            {t("partners")}
          </div>  
        </div>
      </div>

      <div className={styles.authWrapper}>
        <React.Fragment> 
          <div 
            onClick={onSelectKaz}
            className={clsx(styles.link, styles.authLink,CURR_LOCALE === 'kk' && styles.activeLink)}>
              Қаз
          </div>
          <div 
            onClick={onSelectRu}
            className={clsx(styles.link, styles.authLink,CURR_LOCALE === 'ru' && styles.activeLink)}> 
              Рус 
          </div>
        </React.Fragment>

        
        <button className={styles.authBtn} onClick={redirectToApp}>{isAuth ?  t("app") : t("login")}</button>
      </div>

      <div className={styles.mobileAuthWrapper}>
        <LanguageSelect />
        <button className={styles.authBtn} onClick={redirectToApp}>{t("login")}</button>
      </div>
    </header>
  );
};

export default Header;