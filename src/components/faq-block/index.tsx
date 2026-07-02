// components/TariffCards.tsx
"use client";

import styles from "./styles.module.css";
import React from "react";
import { useTranslations } from "next-intl";
import Reveal from "../reveal";

export default function TariffCards() {
  const t = useTranslations("Tariffs");
  const tHeader = useTranslations("Header");

  const tariffs = [
    { title: t("basic"), description: t("basicDescription"), price: "70 000" },
    { title: t("standard"), description: t("standardDescription"), price: "95 000" },
    { title: t("premium"), description: t("premiumDescription"), price: "120 000" },
  ];

  return (
    <section id="faq" className={styles.container}>
      <Reveal>
        <h2 className={styles.sectionTitle}>{tHeader("tariff")}</h2>
      </Reveal>

      <div className={styles.grid}>
        {tariffs.map((tariff, idx) => (
          <Reveal key={idx} delay={idx * 110} className={styles.cell}>
            <div className={styles.card}>
              <div className={styles.titleGroup}>
                <h3>{tariff.title}</h3>
                <p>{tariff.description}</p>
              </div>
              <div className={styles.priceSection}>
                <div className={styles.price}>{tariff.price} <span>{t("perMonth")}</span></div>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={330} className={styles.cell}>
          <div className={`${styles.card} ${styles.individual}`}>
            <div className={styles.titleGroup}>
              <h3>{t("individual")}</h3>
              <p>{t("individualDescription")}</p>
            </div>
            <ul>
              <li>{t("individualFeature1")}</li>
              <li>{t("individualFeature2")}</li>
              <li>{t("individualFeature3")}</li>
            </ul>
            <div className={styles.note}>{t("note")}</div>
            <div className={styles.priceSection}>
              <div className={styles.price}>{t("onRequest")}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
