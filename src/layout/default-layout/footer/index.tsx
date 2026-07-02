import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import clsx from 'classnames';
import styles from './styles.module.css';
import { PHONE_NUMBER } from '@/config/constants';
import WhatsApp from '../../../../public/assets/contacts/whatsapp.png';
import Telegram from '../../../../public/assets/contacts/telegram.png';

const Footer: React.FC = () => {
  const t = useTranslations('Footer');

  return (
    <footer className={styles.wrapper}>
      <div className={styles.text}>
        {t('copyright')}
      </div>
      <hr className={styles.line}/>
      <div className={styles.linkWrapper}>
        <div className={`${styles.text} ${styles.link}`}>{t('writeUs')}</div>
        <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank">
          <div className={clsx(styles.whatsapp,styles.messanger)} > 
            <Image src={WhatsApp} alt='whatsapp' width={20} height={20}/>
          </div> 
        </Link>
        <Link href={`https://t.me/${PHONE_NUMBER}`} target="_blank">
          <div className={clsx(styles.telegram,styles.messanger)} >
            <Image src={Telegram} alt='telegram' width={20} height={20}/>
          </div>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;