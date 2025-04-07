'use client';
import Image from 'next/image';

import styles from './styles.module.css';
import FactoringMobileBlock from './mobile';
import { useDeviceType } from '@/hooks/useDeviceType';
import CheckImg from '../../../public/assets/factoring/check.png';
import ShieldImg from '../../../public/assets/factoring/shield.png';
import BuildindImg from '../../../public/assets/factoring/building.png';
import FactoringBgImg from '../../../public/assets/factoring/factoring-bg.png';

const FactoringBlock = () => {

  const isMobile = useDeviceType();

  if(isMobile) return <FactoringMobileBlock />;
  
  return(
    <div 
      id='factoring'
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
            <div className={styles.buildingImg}>
              <Image src={BuildindImg} alt='building'/>
              <div style={{position:"absolute",bottom:'-20%',left:"50%",transform:"translate(-50%)",zIndex:1000}}>
                <div style={{width:'64px',height:"64px",position:"relative"}}>
                  <Image src={ShieldImg} alt='shield' fill priority />
                  <Image src={CheckImg} alt='check' style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}/>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.title}>
          Факторинг<br/>для строительных проектов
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