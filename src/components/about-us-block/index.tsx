
import Image from 'next/image';
import styles from './styles.module.css';

import EqAdminImg from "@/assets/about-us/eq-admin.png";

const AboutUsBlock = () => {

  return (
    <div className={styles.wrapper}>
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
      </div>
      <div className={styles.contentRight}>
        <div className={styles.imgWrapper}>
          <Image src={EqAdminImg} alt='eq-admin' fill />
        </div>
      </div>
    </div>
  );
};

export default AboutUsBlock;