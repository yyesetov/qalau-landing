'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { PROBLEM_SOLUTION } from './data';
import styles from './styles.module.css';
import Reveal from '../reveal';

const ProblemSolutionBlock = () => {
  const t = useTranslations('ProblemSolutionBlock');

  /* the localized title is "Проблема — Решение" / "Мәселе-Шешім" — reuse its halves as card labels */
  const [problemLabel = '', solutionLabel = ''] = t('title').split(/\s*[—–-]\s*/);

  const items = PROBLEM_SOLUTION.map((item, idx) => ({
    id: item.id,
    icon: item.icon,
    problem: t(`problem${idx + 1}`),
    solution: t(`solution${idx + 1}`),
  }));

  return (
    <section id='problem-solution' className={styles.wrapper}>
      <Reveal>
        <div className={styles.head}>
          <h2 className={styles.title}>
            {problemLabel} <span className={styles.titleArrow}>→</span> <span className={styles.titleAccent}>{solutionLabel}</span>
          </h2>
        </div>
      </Reveal>

      <div className={styles.grid}>
        {items.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 110} className={styles.cell}>
            <div className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap}>
                  <Image src={item.icon} alt='' width={40} height={40} />
                </div>
                <span className={styles.problemTag}>{problemLabel}</span>
              </div>

              <div className={styles.problemText}>{item.problem}</div>

              <div className={styles.divider}>
                <span className={styles.dividerArrow}>↓</span>
              </div>

              <span className={styles.solutionTag}>{solutionLabel}</span>
              <div className={styles.solutionText}>{item.solution}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ProblemSolutionBlock;
