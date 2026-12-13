'use client'
import styles from "./index.module.scss"

import type { Maybe, ComponentSharedRichFaq } from "@/types/gpl/graphql"

interface Props {
  param?: Maybe<ComponentSharedRichFaq>
}
import { useState } from "react";
export default function FAQ({ param }: Props) {
  const [activeSet, setActiveSet] = useState<Set<number>>(new Set([]));

  const toggleItem = (index: number) => {

    setActiveSet(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  }
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <div className={styles.faqContainer}>
          {param?.list?.map((item, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.questionBtn}
                onClick={() => toggleItem(index)}
              >
                <span className={`${styles.questionText} ${activeSet.has(index) ? styles.active : ''}`}>{item?.title}</span>
                <span className={`${styles.arrowIcon} ${activeSet.has(index) ? styles.arrowUp : ''}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </button>
              <div className={`${styles.answerPanel} ${activeSet.has(index) ? styles.open : ''}`}>
                <p>{item?.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
