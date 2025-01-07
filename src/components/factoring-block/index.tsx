import Image from 'next/image';
import styles from './styles.module.css';
import FactoringBgImg from '@/assets/factoring/factoring-bg.png';
import BuildindImg from '@/assets/factoring/building.png';

const FactoringBlock = () => {
  return(
    <div 
      className={styles.wrapper} 
      style={{
        backgroundImage: `url(${FactoringBgImg.src})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        width: '100%',
      }}>
      <div className={styles.content}>
        <div className={styles.buildingWrapper}>
          <div className={styles.buildingContent}>
            <Image src={BuildindImg} alt='building'/>
          </div>
        </div>

        <div className={styles.title}>
        Факторинг
        для строительных проектов
        </div>
        <div className={styles.subtitle}>
        Возможность оперативного финансирования подрядчиков и поставщиков 
        на основании актов выполненных работ и контрактов, что обеспечивает бесперебойное выполнение проектов и улучшает финансовую стабильность участников.
        </div>
      </div>
    </div>
  );
};

export default FactoringBlock;