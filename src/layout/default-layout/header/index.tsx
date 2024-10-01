import React from 'react';
import styles from './styles.module.css';
import BrandIcon from '@/assets/brand-logo.svg';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className={styles.wrapper}>
      
      <div className={styles.logoWrapper}>
        <Image src={BrandIcon} alt='Brand Icon' />
        <div className={styles.linkWrapper}>
          <div className={`${styles.link} ${styles.navLink}`}> О сервисе </div>
          <div className={`${styles.link} ${styles.navLink}`}> Связаться с нами </div>
        </div>
      </div>

      <div className={styles.authWrapper}>
        <div className={`${styles.link} ${styles.authLink}`}> Зарегистрироваться </div>
        <div className={`${styles.link} ${styles.authLink}`}> Войти </div>
      </div>
    </header>
  );
};

export default Header;