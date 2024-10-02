import React from 'react';
import styles from './styles.module.css';
import { BLOGS } from './data';

const InformationBlogs: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.contentTitle}> Блог </div>
      <div className={styles.content}>
        {BLOGS.map((blog) => (
            <div key={blog.id} className={styles.blog}>
                <div className={styles.title}> {blog.title} </div>
                <div className={styles.description}> {blog.description} </div> 
            </div>
        ))}
      </div>
    </div>
  );
};

export default InformationBlogs;