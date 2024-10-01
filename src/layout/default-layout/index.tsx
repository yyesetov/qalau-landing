import React from 'react';
import { DefaultLayoutProps } from './types';
import styles from './styles.module.css';
import Header from './header';
import Footer from './footer';

const DefaultLayout: React.FC<DefaultLayoutProps> = (props) => {
  const { children } = props;
  return (
    <div className={styles.wrapper}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default DefaultLayout;