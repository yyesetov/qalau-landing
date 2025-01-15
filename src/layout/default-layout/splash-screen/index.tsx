import Image from 'next/image';

import styles from './styles.module.css';
import Logo from '@/assets/brand-logo.svg';

const SplashScreen = () => {
  return (
    <div className={styles.screen}>
      <Image src={Logo} alt='logo' />
    </div>
  );
};

export default SplashScreen;