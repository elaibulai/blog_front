"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./index.module.scss";
import { Maybe, ComponentLoveTimeline } from "@/types/gpl/graphql";
const copy = {
  hint: "每一颗亮点都是一件事，连起来就是这几年",
  hintSub: "鼠标移上去看，手机上点一下",
};

const HEART_PATH =
  "M50 86C34 72 8 55 8 32C8 17 20 6 33 6C41 6 47 10 50 16C53 10 59 6 67 6C80 6 92 17 92 32C92 55 66 72 50 86Z";

const VIEW_W = 100;
const VIEW_H = 92;

type Point = { x: number; y: number };

type Props = {
  moments: Maybe<ComponentLoveTimeline>[];
  hint: string;
  hintSub: string;
};

export default function LoveOrbit({ moments, hint, hintSub }: Props) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const total = path.getTotalLength();
    const count = Math.max(moments?.length || 0, 1);

    // 每件事占一个顶点，顶点之间用直线相连
    setPoints(
      Array.from({ length: count }).map((_, index) => {
        const point = path.getPointAtLength((index / count) * total);
        return { x: (point.x / VIEW_W) * 100, y: (point.y / VIEW_H) * 100 };
      }),
    );
  }, [moments.length]);

  const current = moments[active];

  const polyline = (() => {
    if (points.length < 2) return "";
    const list = [...points, points[0]];
    return list.map((point) => `${(point.x / 100) * VIEW_W},${(point.y / 100) * VIEW_H}`).join(" ");
  })();

  return (
    <section className={styles.wrap}>
      <p className={styles.hint}>
        {copy.hint}
        <span>{copy.hintSub}</span>
      </p>

      <div className={styles.stage}>
        <div className={styles.board}>
          <svg className={styles.heart} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden>
            <defs>
              <linearGradient id="heartLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e6dcff" />
                <stop offset="45%" stopColor="#ad8dff" />
                <stop offset="100%" stopColor="#7a4bf7" />
              </linearGradient>
            </defs>

            {/* 只用来取点，不参与绘制 */}
            <path ref={pathRef} d={HEART_PATH} fill="none" stroke="none" />

            {points.length > 1 ? (
              <>
                <polyline className={styles.edgeGlow} points={polyline} />
                <polyline className={styles.edge} points={polyline} />
              </>
            ) : null}
          </svg>

          {moments.map((moment, index) => {
            const point = points[index];
            if (!point) return null;

            const on = index === active;
            const side = point.x < 38 ? styles.tipRight : point.x > 62 ? styles.tipLeft : "";
            const vertical = side ? "" : point.y > 55 ? styles.tipUp : styles.tipDown;

            return (
              <button
                key={`${moment?.year || ""}-${index}`}
                type="button"
                className={`${styles.node} ${on ? styles.nodeOn : ""}`}
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-label={`${moment?.year || ""} ${moment?.title || ""}`}
              >
                <span className={styles.spark} aria-hidden>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1.6c.5 3.9 1.6 6.5 3.6 8.5s4.6 3.1 8.8 3.6c-4.2.5-6.8 1.6-8.8 3.6s-3.1 4.6-3.6 8.7c-.5-4.1-1.6-6.7-3.6-8.7S3.8 14.3 0 13.8c4.1-.5 6.7-1.6 8.7-3.6s3.1-4.6 3.3-8.6Z" />
                  </svg>
                </span>

                {on && current ? (
                  <span
                    className={`${styles.tip} ${side || vertical}`}
                    role="tooltip"
                  >
                    <span className={styles.tipYear}>{current.year}</span>
                    <strong>{current.title}</strong>
                    <span className={styles.tipDesc}>{current.desc}</span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
