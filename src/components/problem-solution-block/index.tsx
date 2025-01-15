'use client';
import Image from 'next/image';
import { PROBLEM_SOLUTION, } from './data';
import styles from './styles.module.css';
import { useDeviceType } from '@/hooks/useDeviceType';
import ProblemSolutionMobileBlock from './mobile';

const ProblemSolutionBlock = () => {

  const {isMobile} = useDeviceType();

  if(isMobile){
    return <ProblemSolutionMobileBlock />;
  }

  return (
    <div id='problem-solution' className={styles.wrapper}>

      <div className={styles.container}>
        <div className={styles.title}>Проблема — Решение</div>

        <div className={styles.content}>
          <div className={styles.contentTop}>
            {PROBLEM_SOLUTION.map(item => (
              <div key={item.id} className={styles.contentItem}>
                <Image src={item.icon} alt={`icon-${item.id}`} width={64} height={64}/>
                <div className={styles.contentTitle}>
                  {item.question}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.line}></div>
          <div className={styles.contentBottom}>
            {PROBLEM_SOLUTION.map(item => (
              <div key={item.id} className={styles.contentTitle}>
                {item.solution}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolutionBlock;