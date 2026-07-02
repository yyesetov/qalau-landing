import Image from 'next/image';

import styles from './styles.module.css';
import Logo from '../../../../public/assets/brand-logo-light.svg';

const SplashScreen = () => {
  return (
    <div className={styles.screen}>
      <Image src={Logo} alt='logo' />
    </div>
  );
};

export default SplashScreen;