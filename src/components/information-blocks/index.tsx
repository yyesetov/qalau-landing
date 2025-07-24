
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import styles from './styles.module.css';
import ArrowRight from '../../../public/assets/arrow-right.png';
import EqMobile from "../../../public/assets/information-blocks/mobile-eqalau.png";
import { useDeviceType } from '@/hooks/useDeviceType';
import InformationBlocksMobile from './mobile';
import { APP_STORE, PLAY_MARKET } from '@/config/constants';

import { PlayMarket,AppleIcon } from './icons';


const InformationBlocks: React.FC = () => {
  const isMobile = useDeviceType();

  
  const t = useTranslations("InformationBlocks");

  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;
  const INFOS = [
    {id: 1, title: t("item1")},
    {id: 2, title: t("item2")},
    {id: 3, title: t("item3")},
    {id: 4, title: t("item4")},
    {id: 5, title: t("item5")},
    {id: 6, title: t("item6")},
  ];

  if(isMobile) {
    return <InformationBlocksMobile infos={INFOS} />;
  }

  return (
    <div className={styles.wrapper}>

      <div className={styles.mainInfo}>
        <div className={styles.container}>
          <div className={styles.title}>
            {t("title")}
          </div>

          <div className={styles.infoList}>
            {INFOS.map(item => (
              <div key={item.id} className={styles.infoItem}>
                <Image src={ArrowRight} alt='arrow'/>
                {item.title}
              </div>
            ))}
          </div>
          <Link href={`${BASE_URL}/auth/sign-up`}>
            <button className={styles.btn} >{t("register")}</button>
          </Link>

        
        </div>

       
      </div>

      <div className={styles.banner}>
        <Image src={EqMobile} alt='banner' width={445} height={700}  />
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
  );
};

export default InformationBlocks;