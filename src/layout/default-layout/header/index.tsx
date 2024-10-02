'use client';

import React from 'react';
import styles from './styles.module.css';
import BrandIcon from '@/assets/brand-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'classnames';

const Header: React.FC = () => {
  const [toggle, setToggle] = React.useState(false);

  const onToggle = () => setToggle((prev) => !prev);

  return (
    <header className={styles.wrapper}>
      
      <div className={styles.logoWrapper}>
        <Image src={BrandIcon} alt='Brand Icon' />
        <div className={styles.linkWrapper}>
          <div className={clsx(styles.link, styles.navLink)}> О сервисе </div>
          <div className={clsx(styles.link, styles.navLink)}> Связаться с нами </div>
        </div>
      </div>

      <div className={styles.menuToggle} onClick={onToggle}>
        <div className={styles.hamburger}></div>
        <div className={styles.hamburger}></div>
        <div className={styles.hamburger}></div>
      </div>

      <div className={styles.authWrapper}>
        <Link 
          target='_blank'
          href='https://app.e-qalau.kz/auth/sign-up' 
          className={clsx(styles.link, styles.authLink)}> 
          Зарегистрироваться 
        </Link>
        <Link 
          target='_blank'
          href='https://app.e-qalau.kz/auth/sign-in' 
          className={clsx(styles.link, styles.authLink)}> 
          Войти 
        </Link>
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
              href='https://app.e-qalau.kz/auth/sign-up' 
              className={clsx(styles.link, styles.navLink)}> 
              Зарегистрироваться 
            </Link>
            <Link 
              target='_blank'
              href='https://app.e-qalau.kz/auth/sign-in' 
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