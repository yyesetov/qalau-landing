'use client';
import Image from 'next/image';
import styles from './styles.module.css';

import { STATISTICS } from './data';
import AboutUsMobileBlock from './mobile';
import { useDeviceType } from '@/hooks/useDeviceType';
import EqAdminImg from "../../../public/assets/about-us/eq-admin.png";

const AboutUsBlock = () => {
  const isMobile = useDeviceType();

  if(isMobile) {
    return <AboutUsMobileBlock />;
  }
  return (
    <div id='about-us' className={styles.wrapper}>
      <div className={styles.contentLeft}>
        <div className={styles.title}>О нас</div>
        <div className={styles.description}>
          <div>
            eQalau — это инновационная цифровая платформа, предназначенная для управления строительными проектами 
            и документооборотом.
          </div>
          <div>
          Система объединяет передовые инструменты для планирования, мониторинга, контроля качества и аналитики.
          </div>
        </div>

        <div className={styles.statistics}>
    
          {STATISTICS.map(item => (
            <div key={item.id} className={styles.statistic}>
              <div className={styles.statTitle}>{item.title}</div>
              <div className={styles.statSubtitle}>{item.subtitle}</div>
            </div>
          ))}
      
        </div>
      </div>
      <div className={styles.contentRight}>
        <div className={styles.bluredBg}>
          
        </div>
        <Image src={EqAdminImg} alt='eq-admin' className={styles.image} height={600}/>
      </div>
    </div>
  );
};

export default AboutUsBlock;