"use client";

import { useEffect, useRef } from "react";
import { Link } from "@/lib/i18n/navigation";
import Counter from "@/modules/common/components/counter";
import styles from "./index.module.scss";
import { ComponentHomeHero, Maybe } from "@/types/gpl/graphql";

type Props = {
  params?: Maybe<ComponentHomeHero>;
};
export default function Hero({ params }: Props) {
  const stageRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      card.style.setProperty("--ry", `${currentX * 7}deg`);
      card.style.setProperty("--rx", `${-currentY * 5}deg`);
      card.style.setProperty("--mx", `${50 + currentX * 22}%`);
      card.style.setProperty("--my", `${50 + currentY * 22}%`);
      frame = requestAnimationFrame(loop);
    };

    stage.addEventListener("pointermove", handleMove);
    frame = requestAnimationFrame(loop);

    return () => {
      stage.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.hero} id="top" ref={stageRef}>
      <div className={styles.inner}>
        <div className={styles.params}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} />
            {params?.eyebrow}
          </p>

          <h1 className={styles.title}>
            <span className={styles.greeting}>{params?.greeting}</span>
            <span className={styles.name}>{params?.name}</span>
          </h1>

          <p className={styles.role}>{params?.role}</p>

          <p className={styles.desc}>{params?.desc}</p>

          <div className={styles.actions}>
            <Link href="/projects" className={styles.primary}>
              {params?.primary}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/contact" className={styles.ghost}>
              {params?.secondary}
              {/* 我 */}
            </Link>
          </div>

          <ul className={styles.stats}>
            {params?.stats?.map((item) => (
              <li key={item?.label}>
                <b>
                  <Counter value={Number(item?.value) || 0} />
                </b>
                <span>{item?.label || ""}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.stage}>
          <div className={styles.card} ref={cardRef}>
            <div className={styles.cardHead}>
              <span className={styles.mono}>{params?.card?.monogram}</span>
            </div>

            <p className={styles.cardName}>{params?.card?.name}</p>
            <p className={styles.cardNameEn}>{params?.card?.nameEn}</p>
            <p className={styles.cardRole}>{params?.card?.role}</p>

            <ul className={styles.cardTags}>
              {params?.card?.tags?.map((tag) => (
                <li key={tag?.text || ""}>{tag?.text || ""}</li>
              ))}
            </ul>

            <div className={styles.cardFoot}>
              <span>{params?.card?.location}</span>
              <span>{params?.card?.period}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scroll}>
        <span className={styles.line} />
        {params?.scroll}
      </div>
    </section>
  );
}
