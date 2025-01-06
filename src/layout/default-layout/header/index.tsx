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


const Header: React.FC = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;

  const [toggle, setToggle] = React.useState(false);
  const [isAuth ,setIsAuth] = React.useState(false);

  const onToggle = () => setToggle((prev) => !prev);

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
          <div className={clsx(styles.link, styles.navLink)}> Проблемы – Решения </div>
          <div className={clsx(styles.link, styles.navLink)}> Факторинг </div>
          <div className={clsx(styles.link, styles.navLink)}>О нас</div>
          <div className={clsx(styles.link, styles.navLink)}>Вопрос – Ответ</div>
          <div className={clsx(styles.link, styles.navLink)}>Партнеры</div>  
        </div>
      </div>

      <div className={styles.menuToggle} onClick={onToggle}>
        <div className={styles.hamburger}></div>
        <div className={styles.hamburger}></div>
        <div className={styles.hamburger}></div>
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

        <button className={styles.authBtn}>{isAuth ?  "Личный кабинет" : "Войти"}</button>
      </div>

      {toggle && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileLinkWrapper}>
            <Link  
              href='/' 
              className={clsx(styles.link, styles.navLink)}> 
              О сервисе 
            </Link>
            <Link 
              href='/' 
              className={clsx(styles.link, styles.navLink)}> 
              Связаться с нами 
            </Link>
            <Link 
              target='_blank'
              href={`${BASE_URL}/auth/sign-up`}
              className={clsx(styles.link, styles.navLink)}> 
              Зарегистрироваться 
            </Link>
            <Link 
              target='_blank'
              href={`${BASE_URL}/auth/sign-in`}
              className={clsx(styles.link, styles.navLink)}> 
              Войти 
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;