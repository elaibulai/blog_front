"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./index.module.scss";

type Props = {
  children: ReactNode;
  className?: string;
  /** 最大倾斜角度 */
  strength?: number;
};

export default function Tilt({ children, className = "", strength = 7 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (event.pointerType === "touch") return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    el.style.setProperty("--ry", `${(px - 0.5) * strength * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * strength * 2}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      ref={ref}
      className={`${styles.tilt} ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className={styles.glare} aria-hidden />
      {children}
    </div>
  );
}