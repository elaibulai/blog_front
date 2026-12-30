import type { ReactNode } from "react";
import { Link } from "@/lib/i18n/navigation";
import SectionHead from "@/modules/common/components/sectionHead";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import { ComponentHomeLife, Maybe } from "@/types/gpl/graphql";
const icons: Record<string, ReactNode> = {
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M12 20s-7.2-4.4-7.2-9.2A4 4 0 0 1 12 8.3a4 4 0 0 1 7.2 2.5C19.2 15.6 12 20 12 20Z" />
    </svg>
  ),
  game: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <rect x="2.8" y="8" width="18.4" height="9.4" rx="4.7" />
      <path d="M7.6 11v3.4M5.9 12.7h3.4" />
      <circle cx="16.2" cy="12" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="14" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  anime: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <rect x="2.8" y="5.2" width="18.4" height="12.4" rx="2" />
      <path d="M8 21h8M12 17.6V21" />
      <path d="m10.4 9 3.8 2.3-3.8 2.3z" />
    </svg>
  ),
  sport: (
    <svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1968" width="20" height="20">
      <path d="M308.82 552.82h-36.85c0-113.55 108.11-204.16 240.03-204.16s240.03 90.61 240.03 204.16h-36.85c0-91.61-90.32-167.31-203.18-167.31-112.86 0-203.18 75.7-203.18 167.31z m-86.89 155.71l-38-126.03h656.14l-38 126.03C766.4 826.86 647.59 908.96 512 908.96s-254.4-82.1-290.07-200.43z m35.28-10.63C288.03 800.15 392.18 872.11 512 872.11s223.97-71.96 254.79-174.21l23.68-78.55H233.52l23.69 78.55z m70.82-353.67c-8.36 5.81-19.84 3.74-25.64-4.62-5.81-8.36-3.74-19.84 4.62-25.64l13.46-9.35c9.93-6.9 12.39-20.55 5.49-30.49a21.926 21.926 0 0 0-7.68-6.83c-30.89-16.48-42.57-54.88-26.09-85.78a63.298 63.298 0 0 1 14.77-18.37l8.03-6.85c7.74-6.61 19.37-5.69 25.97 2.05 6.61 7.74 5.69 19.37-2.05 25.97l-8.03 6.85a26.668 26.668 0 0 0-6.19 7.7c-6.9 12.94-2.01 29.02 10.93 35.92a58.634 58.634 0 0 1 20.59 18.31c18.52 26.65 11.93 63.26-14.72 81.77l-13.46 9.36z m184.23-36.85c-8.36 5.81-19.84 3.74-25.64-4.62-5.81-8.36-3.74-19.84 4.62-25.64l13.46-9.35c9.93-6.9 12.39-20.55 5.49-30.49a21.926 21.926 0 0 0-7.68-6.83c-30.89-16.48-42.57-54.88-26.09-85.78a63.298 63.298 0 0 1 14.77-18.37l8.03-6.85c7.74-6.61 19.37-5.69 25.97 2.05 6.61 7.74 5.69 19.37-2.05 25.97l-8.03 6.85a26.668 26.668 0 0 0-6.19 7.7c-6.9 12.94-2.01 29.02 10.93 35.92a58.634 58.634 0 0 1 20.59 18.31c18.52 26.65 11.93 63.26-14.72 81.77l-13.46 9.36z m184.23 36.85c-8.36 5.81-19.84 3.74-25.64-4.62-5.81-8.36-3.74-19.84 4.62-25.64l13.46-9.35c9.93-6.9 12.39-20.55 5.49-30.49a21.926 21.926 0 0 0-7.68-6.83c-30.89-16.48-42.57-54.88-26.09-85.78a63.298 63.298 0 0 1 14.77-18.37l8.03-6.85c7.74-6.61 19.37-5.69 25.97 2.05 6.61 7.74 5.69 19.37-2.05 25.97l-8.03 6.85a26.668 26.668 0 0 0-6.19 7.7c-6.9 12.94-2.01 29.02 10.93 35.92a58.634 58.634 0 0 1 20.59 18.31c18.52 26.65 11.93 63.26-14.72 81.77l-13.46 9.36z m-86.53 190.92v-29.48h30.13v29.48h-30.13z m-73.69-73.7v-29.48h30.13v29.48h-30.13z m-73.69 73.7v-29.48h30.13v29.48h-30.13z m-73.69-36.85v-29.48h30.13v29.48h-30.13z" fill="currentColor" p-id="1969">
      </path>
    </svg>
  ),
};
type Props = {
  params?: Maybe<ComponentHomeLife>;
}
export default function Life({ params }: Props) {
  return (
    <section className={styles.section} id="life">
      <div className={styles.inner}>
        <Reveal>
          <SectionHead
            index={params?.index || ""}
            label={params?.label || ""}
            title={params?.title || ""}
            desc={params?.desc || ""}
            link={{ href: "/life", label: params?.all || "" }}
          />
        </Reveal>

        <div className={styles.grid}>
          {params?.entries?.map((item, index) => (
            <Reveal key={item?.icon || ""} delay={index * 80}>
              <Link href={item?.href || ""} className={styles.card}>
                <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.icon}>{icons[item?.icon || ""]}</span>
                <h3 className={styles.title}>{item?.title || ""}</h3>
                <p className={styles.desc}>{item?.desc || ""}</p>
                <span className={styles.arrow} aria-hidden>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <Link href="/life" className={styles.cta}>
            {params?.all}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
