import Image from 'next/image';

import { INFOS } from './data';
import styles from './styles.module.css';
import ArrowRight from '@/assets/arrow-right.png';
import mobileEq from '@/assets/information-blocks/mobile-eqalau.png';


const InformationBlocks: React.FC = () => {
  return (
    <div className={styles.wrapper}>

      <div className={styles.mainInfo}>
        <div className={styles.title}>
          eQalau — цифровая платформа
          нового поколения для управления
          строительными проектами
          и документооборотом.
        </div>

        <div className={styles.infoList}>
          {INFOS.map(item => (
            <div key={item.id} className={styles.infoItem}>
              <Image src={ArrowRight} alt='arrow'/>
              {item.title}
            </div>
          ))}
        </div>

        <button className={styles.btn}>Зарегистрироваться</button>
      </div>

      <div className={styles.banner}>
        <Image src={mobileEq} alt='banner'  />
      </div>
    </div>
  );
};

export default InformationBlocks;