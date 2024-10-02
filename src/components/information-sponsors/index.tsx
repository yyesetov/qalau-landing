import React from 'react';
import styles from './styles.module.css';
import { SPONSORS } from './data';
import Image from 'next/image';

const InformationSponsors: React.FC = () => {
    return (
        <div className={styles.wrapper}>
            {SPONSORS.map((sponsor) => (
                <div key={sponsor.id} className={styles.sponsor}>
                    <Image src={sponsor.image} alt={sponsor.title} />
                    <div className={styles.title}> {sponsor.title} </div>
                </div>
            ))}
        </div>
    );
}

export default InformationSponsors;