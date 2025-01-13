import Link from 'next/link';
import Image from 'next/image';

import { INFOS } from './data';
import styles from './styles.module.css';
import ArrowRight from '@/assets/arrow-right.png';
import EqMobile from '@/assets/information-blocks/mobile-eqalau.png';

const InformationBlocks: React.FC = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_APP_LINK;
  return (
    <div className={styles.wrapper}>

      <div className={styles.mainInfo}>
        <div className={styles.container}>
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
          <Link href={`${BASE_URL}/auth/sign-up`}>
            <button className={styles.btn} >Зарегистрироваться</button>
          </Link>
        </div>
      </div>

      <div className={styles.banner}>
        <Image src={EqMobile} alt='banner' width={445} height={700}  />
      </div>
    </div>
  );
};

export default InformationBlocks;