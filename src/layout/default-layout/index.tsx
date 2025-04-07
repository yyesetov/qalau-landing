'use client';

import React, { useEffect } from 'react';
import { DefaultLayoutProps } from './types';
import styles from './styles.module.css';
import Footer from './footer';

import * as amplitude from '@amplitude/analytics-browser';
import dynamic from 'next/dynamic';

const Header = dynamic(() => import("./header"), { ssr: false });


const DefaultLayout: React.FC<DefaultLayoutProps> = (props) => {
  const { children } = props;
  
  const initAmplitude = () => {
    if (process.env.NODE_ENV !== 'production'){
      return ;
    }
    amplitude.init(
      process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY as string,
      undefined,
      {
        defaultTracking:{
          pageViews: true,
          sessions: true
        }
      });
  };

  useEffect(() => {
    initAmplitude();
  },[]);

  return (
    <div className={styles.wrapper}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default DefaultLayout;