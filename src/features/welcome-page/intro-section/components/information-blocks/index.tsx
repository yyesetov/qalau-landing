import styles from './styles.module.css';
import { BLOCKS } from "./data";
import Image from 'next/image';

const InformationBlocks: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      {BLOCKS.map(({ id, image, title, description }) => (
        <div key={id} className={styles.blockWrapper}>
          <img src={image} alt={title} className={styles.image}/>
          <div>
            <div> {title} </div>
            <div> {description} </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InformationBlocks;