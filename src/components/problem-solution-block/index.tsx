
import Image from 'next/image';
import { PROBLEMS, SOLUTIONS } from './data';
import styles from './styles.module.css';

const ProblemSolutionBlock = () => {

  return (
    <div id='problem-solution' className={styles.wrapper}>

      <div className={styles.container}>
        <div className={styles.title}>Проблема — Решение</div>

        <div className={styles.content}>
          <div className={styles.contentTop}>
            {PROBLEMS.map(item => (
              <div key={item.id} className={styles.contentItem}>
                <Image src={item.icon} alt={`icon-${item.id}`} width={64} height={64}/>
                <div className={styles.contentTitle}>
                  {item.title}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.line}></div>
          <div className={styles.contentBottom}>
            {SOLUTIONS.map(item => (
              <div key={item.id} className={styles.contentTitle}>
                {item.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolutionBlock;