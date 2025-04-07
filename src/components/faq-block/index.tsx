'use client';

import Image from 'next/image';
import { useState } from 'react';

import clsx from 'classnames';

import { FAQ } from './data';
import styles from './styles.module.css';
import { IS_DEV } from '@/config/constants';

import ArrowDown from '../../../public/assets/arrow-down.png';


const FAQBlock = () => {

  const [activeIndex,setActiveIndex] = useState<number | null>(null);

  const handleClick = (id: number) => {
    if(id === activeIndex) {
      setActiveIndex(null);
      return;
    }
    setActiveIndex(id);
  };

  if(!IS_DEV) {
    return null;
  }

  return (
    <div id='faq' className={styles.wrapper}>
      <div className={styles.title}>Вопрос — Ответ</div>

      <div className={styles.faqContainer}>
        {FAQ.map(item => (
          <div key={item.id} className={styles.faqItem} >
            <div className={styles.faqQuestion}  onClick={() => handleClick(item.id)}>
              <span>{item.question}</span>
              <Image 
                src={ArrowDown} 
                alt='arrow-down' 
                className={clsx(styles.arrow,activeIndex === item.id ? styles.rotateArrow: "")} />
            </div>

            <div className={clsx(styles.faqAnswer,activeIndex === item.id && styles.faqAnswerOpen)}>
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQBlock;