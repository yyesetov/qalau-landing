
import React from 'react';
import styles from './styles.module.css';
import { AaboutUsBlock, FactoringBlock, FAQBlock, InformationBlocks,  PartnersBlock,  ProblemSolutionBlock } from '@/components';


const WelcomePage: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <InformationBlocks />
        <ProblemSolutionBlock />
        <FactoringBlock />
        <AaboutUsBlock />
        <FAQBlock /> 
        <PartnersBlock />
      </div>
      
    </div>
  );
};

export default WelcomePage;