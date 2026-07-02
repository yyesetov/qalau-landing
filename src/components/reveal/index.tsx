'use client';
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'classnames';
import styles from './styles.module.css';

interface RevealProps {
  children: React.ReactNode;
  /* transition delay in ms, for staggered lists */
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  className?: string;
}

const Reveal: React.FC<RevealProps> = ({ children, delay = 0, direction = 'up', className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx(styles.reveal, styles[direction], visible && styles.visible, className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

export default Reveal;
