import Image from 'next/image';

import { useTranslations } from 'next-intl';

import styles from './styles.module.css';
import EqMobile from '../../../../public/assets/information-blocks/mobile-eqalau.png';
import ArrowRight from '../../../../public/assets/right.png';
import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { APP_STORE, PLAY_MARKET } from '@/config/constants';
import { AppleIcon, PlayMarket } from '../icons';

interface InformationBlocksMobileProps {
  infos: {id:number,title:string}[]
}

const InformationBlocksMobile:React.FC<InformationBlocksMobileProps> = ({infos}) => {
  const router = useRouter();
  const t = useTranslations('InformationBlocks');

  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;

  return (
    <div>
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <div className={styles.title}>{t("title")}</div>
          <Image src={EqMobile} alt='eqmobile' width={320} height={553}/>
          <div className={styles.appLinks}>
            <Link className={styles.appLink} href={PLAY_MARKET} target="_blank">
              <PlayMarket />
              <b>Google Play</b>
            </Link>

            <Link className={styles.appLink} href={APP_STORE} target="_blank">
              <AppleIcon />
              <b>App Store</b>
            
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.infosContainer}>
        {infos.map(item => (
          <div key={item.id} className={styles.infoItem}>
            <Image src={ArrowRight} width={12} height={12} alt='arrow' />
            <div>{item.title}</div>
          </div>
        ))}

        
        <button className={styles.btn} onClick={() => router.push(`${BASE_URL}/auth/sign-up`)}>Зарегистрироваться</button>

       
      </div>
    </div>
  );
};

export default InformationBlocksMobile;