
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import styles from './styles.module.css';
import EqMobile from "../../../public/assets/information-blocks/mobile-eqalau.png";
import { APP_STORE, PLAY_MARKET } from '@/config/constants';
import { BLOCKS } from './data';
import Reveal from '../reveal';

import { PlayMarket, AppleIcon } from './icons';


const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 6.5L4.7 9L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const InformationBlocks: React.FC = () => {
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

  /* the localized title starts with the brand name — render it as a gradient accent */
  const subtitle = t("title").replace(/^\s*eQalau\s*[-–—]*\s*/i, '');

  return (
    <section className={styles.hero}>
      <div className={styles.auroraOne} />
      <div className={styles.auroraTwo} />

      <div className={styles.heroInner}>
        <div className={styles.heroLeft}>
          <Reveal delay={80}>
            <h1 className={styles.title}>
              <span className={styles.titleAccent}>eQalau</span> — {subtitle}
            </h1>
          </Reveal>

          <div className={styles.infoList}>
            {INFOS.map((item, idx) => (
              <Reveal key={item.id} delay={160 + idx * 70} direction="left">
                <div className={styles.infoItem}>
                  <span className={styles.check}><CheckIcon /></span>
                  {item.title}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={650}>
            <div className={styles.actions}>
              <Link href={`${BASE_URL}/auth/sign-up`}>
                <button className={styles.btnPrimary}>
                  {t("register")}
                  <span className={styles.btnArrow}>→</span>
                </button>
              </Link>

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
          </Reveal>
        </div>

        <Reveal className={styles.heroRight} direction="right" delay={200}>
          <div className={styles.phoneGlow} />
          <div className={styles.phoneFloat}>
            <Image src={EqMobile} alt='Приложение eQalau' width={400} height={629} priority className={styles.phoneImg} />
          </div>
        </Reveal>
      </div>

      <div className={styles.stats}>
        {BLOCKS.map((block, idx) => (
          <Reveal key={block.id} delay={idx * 100} className={styles.statCell}>
            <div className={styles.statCard}>
              <Image src={block.image} alt='' width={44} height={44} className={styles.statIcon} />
              <div className={styles.statTitle}>{t(`block${idx + 1}Title`)}</div>
              <div className={styles.statDescription}>{t(`block${idx + 1}Description`)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default InformationBlocks;
