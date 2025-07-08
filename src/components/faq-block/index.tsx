// components/TariffCards.tsx
"use client";

import styles from "./styles.module.css";
import React from "react";

const tariffs = [
  {
    title: "Базовый",
    description: "Сметная стоимость до 1 млрд ₸",
    price: "70 000",
    icon: "📄",
    isIndividual: false,
  },
  {
    title: "Стандарт",
    description: "Сметная стоимость от 1 до 5 млрд ₸",
    price: "95 000",
    icon: "📈",
    isIndividual: false,
  },
  {
    title: "Премиум",
    description: "Сметная стоимость от 5 до 10 млрд ₸",
    price: "120 000",
    icon: "🏆",
    isIndividual: false,
  },
];

export default function TariffCards() {
  return (
    <div id="faq" className={styles.container}>
      <div className={styles.promoBanner}>
                🎁 3 месяца БЕСПЛАТНО!
      </div>

      <div className={styles.grid}>
        {tariffs.map((tariff, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.ribbon}>3 месяца<br />БЕСПЛАТНО</div>
            <div className={styles.header}>
              <div className={styles.icon}>{tariff.icon}</div>
              <div className={styles.titleGroup}>
                <h2>{tariff.title}</h2>
                <p>{tariff.description}</p>
              </div>
            </div>
            <ul></ul>
            <div className={styles.priceSection}>
              <div className={styles.price}>{tariff.price} <span>тг. / мес.</span></div>
            </div>
          </div>
        ))}

        <div className={`${styles.card} ${styles.individual}`}>
          <div className={styles.ribbon}>3 месяца<br />БЕСПЛАТНО</div>
          <div className={styles.header}>
            <div className={styles.icon}>💎</div>
            <div className={styles.titleGroup}>
              <h2>Индивидуальный</h2>
              <p>Для крупных проектов и особых требований.</p>
            </div>
          </div>
          <ul>
            <li>Сметная стоимость объекта строительства свыше 30 млрд.</li>
            <li>Эксклюзивные решения и персонализация</li>
            <li>Приоритетный сервис 24/7</li>
          </ul>
          <div className={styles.note}>Обсудим ваши потребности и предложим идеальный тариф.</div>
          <div className={styles.priceSection}>
            <div className={styles.price}>По запросу</div>
          </div>
        </div>
      </div>
    </div>
  );
}
