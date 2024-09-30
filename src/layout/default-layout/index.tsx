import React from 'react';
import { DefaultLayoutProps } from './types';

const DefaultLayout: React.FC<DefaultLayoutProps> = (props) => {
  const { children } = props;
  return (
    <div>
      {children}
    </div>
  );
};

export default DefaultLayout;