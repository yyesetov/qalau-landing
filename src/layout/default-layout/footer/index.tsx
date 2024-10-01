import React from 'react';
import styles from './styles.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.text}> 
        Информационная система по цифровизации строительной отрасли eQalau.kz 
      </div>
      <div className={styles.linkWrapper}>
        <div className={`${styles.text} ${styles.link}`}> О системе </div>
        <div className={`${styles.text} ${styles.link}`}> Помощь </div>
        <div className={`${styles.text} ${styles.link}`}> Контакты </div>
      </div>
    </footer>
  );
};

export default Footer;