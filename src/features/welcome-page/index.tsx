import React from 'react';
import IntroSection from './intro-section';
import styles from './styles.module.css';


const WelcomePage: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <IntroSection />
    </div>
  );
};

export default WelcomePage;