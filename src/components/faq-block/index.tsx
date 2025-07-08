// components/Tariffs.js
import React from 'react';
import styles from './styles.module.css'; 

const Tariffs = () => {
  return (
  // The main container for the tariffs section
    <div id='faq' className={styles.container}>
      {/* Promotional banner */}
      <div className={styles.promoBanner}>
                🎁 3 месяца БЕСПЛАТНО!
      </div>

      {/* Grid for main tariff cards */}
      <div className={styles.mainTariffGrid}>
        {/* Basic Tariff Card */}
        <div className={styles.tariffCard}>
          <h2>Базовый</h2>
          <div className={styles.price}>
                        70 000 <span>тг.</span>
          </div>
          <ul>
            <li>До 1 млрд. оборота</li>
          </ul>
        </div>

        {/* Standard Tariff Card */}
        <div className={styles.tariffCard}>
          <h2>Стандарт</h2>
          <div className={styles.price}>
                        95 000 <span>тг.</span>
          </div>
          <ul>
            <li>От 1 млрд. до 5 млрд. оборота</li>
          </ul>
        </div>

        {/* Premium Tariff Card */}
        <div className={styles.tariffCard}>
          <h2>Премиум</h2>
          <div className={styles.price}>
                        120 000 <span>тг.</span>
          </div>
          <ul>
            <li>От 5 млрд. до 10 млрд. оборота</li>
          </ul>
        </div>
      </div>

      {/* Individual Tariff Block */}
      <div className={styles.individualTariffBlock}>
        {/* Individual Tariff Card */}
        <div className={`${styles.tariffCard} ${styles.individual}`}>
          <h2>Индивидуальный</h2>
          <div className={styles.price}>По запросу</div>
          <ul>
            <li>Для оборотов свыше 30 млрд.</li>
            <li>Эксклюзивные решения</li>
            <li>Персонализированный подход</li>
            <li>Приоритетный сервис 24/7</li>
          </ul>
          <div className={styles.note}>
                        Обсудим ваши потребности и предложим идеальный тариф.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tariffs;