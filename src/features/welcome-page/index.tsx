import React from 'react';
import styles from './styles.module.css';
import { InformationBlocks, InformationBlogs, InformationButtons, InformationSponsors } from '@/components';


const WelcomePage: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}> 
        Информационная система<br className={styles.br} /> 
        по цифровизации строительной отрасли 
      </h2>
      <p className={styles.description}> 
        Наша система позволяет автоматизировать процессы строительства <br className={styles.br} />
        для эффективного управления проектами
      </p>

      <div className={styles.content}>
        <InformationBlocks />
        <InformationButtons />
        <InformationBlogs />
        <InformationSponsors />
      </div>
      
    </div>
  );
};

export default WelcomePage;