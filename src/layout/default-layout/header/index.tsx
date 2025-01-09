'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect } from 'react';

import clsx from 'classnames';
import Cookies from 'js-cookie';

import styles from './styles.module.css';
import BrandIcon from '@/assets/brand-logo.svg';
import { isTokenExpired } from '@/utils';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/config/app-keys';
import { useRouter } from 'next/navigation';


const Header: React.FC = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;

  const router = useRouter();
  const [isAuth ,setIsAuth] = React.useState(false);


  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({behavior:"smooth",block:"start"});
  };

  const redirectToApp = () => router.push(`${BASE_URL}/a`);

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


  return (
    <header className={styles.wrapper}>
      <Image src={BrandIcon} alt='Brand Icon' />
      <div className={styles.logoWrapper}>
        <div className={styles.linkWrapper}>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('problem-solution')}> 
            Проблемы – Решения 
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo("factoring")}> 
            Факторинг 
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo("about-us")}>
            О нас
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('faq')}>
            Вопрос – Ответ
          </div>
          <div className={clsx(styles.link, styles.navLink)} onClick={() => scrollTo('partners')}>
            Партнеры
          </div>  
        </div>
      </div>

   

      <div className={styles.authWrapper}>

       
        <React.Fragment> 
          <Link 
            href={`${BASE_URL}`}
            className={clsx(styles.link, styles.authLink)}> 
                Каз
          </Link>
          <Link 
            href={`${BASE_URL}`}
            className={clsx(styles.link, styles.authLink,styles.activeLink)}> 
              Рус 
          </Link>
        </React.Fragment>

        
        <button className={styles.authBtn} onClick={redirectToApp}>{isAuth ?  "Личный кабинет" : "Войти"}</button>
      </div>

      
    </header>
  );
};

export default Header;