import React from 'react';
import styles from './styles.module.css';
import { InformationBlocks } from './components';

const IntroSection: React.FC = () => {
  return (
    <div className={styles.wrapper}> 
      <h2 className={styles.title}> 
        Информационная система <br /> 
        по цифровизации строительной отрасли 
      </h2>
      <p className={styles.description}> 
        Наша система позволяет автоматизировать процессы строительства <br />
        для эффективного управления проектами
      </p>
      <InformationBlocks />
    </div>
  );
};


export default IntroSection;