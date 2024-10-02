'use client';

import React from 'react';
import clsx from 'classnames';
import { BUTTONS } from './data';
import styles from './styles.module.css';


const InformationButtons: React.FC = () => {
  const [selected, setSelected] = React.useState(1);

  return (
    <div className={styles.wrapper}>
      {BUTTONS.map((btn) => (
        <button 
          key={btn.id} 
          onClick={() => setSelected(btn.id)}
          className={clsx(styles.button, {[styles.selected]: selected === btn.id})}> 
          {btn.name} 
        </button>
      ))}
    </div>
  );
};

export default InformationButtons;