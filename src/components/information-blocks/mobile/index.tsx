import Image from 'next/image';

import { useTranslations } from 'next-intl';

import styles from './styles.module.css';
import EqMobile from '@/assets/information-blocks/mobile-eqalau.png';

const InformationBlocksMobile = () => {
  const t = useTranslations('InformationBlocks');

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.title}>{t("title")}</div>
        <Image src={EqMobile} alt='eqmobile' width={320} height={553}/>
      </div>
    </div>
  );
};

export default InformationBlocksMobile;