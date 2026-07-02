'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import styles from './styles.module.css';

import EqAdminImg from "../../../public/assets/about-us/eq-admin.png";
import Reveal from '../reveal';

const AboutUsBlock = () => {
  const t = useTranslations('AboutUs');

  return (
    <section id='about-us' className={styles.wrapper}>
      <div className={styles.glow} />

      <div className={styles.contentLeft}>
        <Reveal>
          <h2 className={styles.title}>{t('title')}</h2>
        </Reveal>

        <div className={styles.description}>
          <Reveal delay={100}>
            <p className={styles.lead}>{t('lead')}</p>
          </Reveal>
          <Reveal delay={200}>
            <p className={styles.text}>{t('text')}</p>
          </Reveal>
        </div>
      </div>

      <Reveal direction="right" delay={150} className={styles.contentRight}>
        <div className={styles.imageFrame}>
          <Image src={EqAdminImg} alt='Панель управления eQalau' className={styles.image} height={600} />
        </div>
      </Reveal>
    </section>
  );
};

export default AboutUsBlock;
