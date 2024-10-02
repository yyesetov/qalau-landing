import styles from './styles.module.css';
import { BLOCKS } from "./data";
import Image from 'next/image';

const InformationBlocks: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      {BLOCKS.map(({ id, image, title, description }) => (
        <div key={id} className={styles.blockWrapper}>
          <Image src={image} alt={title} className={styles.image}/>
          <div className={styles.footerWrapper}>
            <div className={styles.title}> {title} </div>
            <div className={styles.description}> {description} </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InformationBlocks;