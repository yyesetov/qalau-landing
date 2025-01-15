
import Image from 'next/image';
import { PROBLEM_SOLUTION } from '../data';
import styles from './styles.module.css';

const ProblemSolutionMobileBlock = () => {
  return (
    <div id='problem-solution' className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.title}>Проблема — Решение</div>

        <div className={styles.items}>
          {PROBLEM_SOLUTION.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.problem}>
                <div className={styles.problemTitle}>{item.question}</div>
                <Image src={item.icon} alt='icon' width={36} height={36} />
              </div>
              <div className={styles.solution}>{item.solution}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProblemSolutionMobileBlock;