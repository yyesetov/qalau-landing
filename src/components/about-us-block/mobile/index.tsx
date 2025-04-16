
import Image from 'next/image';

// import { STATISTICS } from '../data';
import styles from './styles.module.css';
import EqAdmin from '../../../../public/assets/about-us/eq-admin.png';

const AboutUsMobileBlock = () => {


  return (
    <div id='about-us' className={styles.wrapper}>
      <div className={styles.container}>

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
        <div style={{
          width:'100%',
          height:"360px",
          position:"relative",
          right:"-16px"
        }}>
          <Image src={EqAdmin} alt='eq-admin' fill/>
        </div>

        {/* <div className={styles.statistics}>
    
          {STATISTICS.map(item => (
            <div key={item.id} className={styles.statistic}>
              <div className={styles.statTitle}>{item.title}</div>
              <div className={styles.statSubtitle}>{item.subtitle}</div>
            </div>
          ))}
        </div> */}
      </div>
      
    </div>
  );
};

export default AboutUsMobileBlock;