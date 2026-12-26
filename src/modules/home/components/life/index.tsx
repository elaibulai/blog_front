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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M6.6 8.4v7.2M17.4 8.4v7.2M4 10.6v2.8M20 10.6v2.8M6.6 12h10.8" />
      <rect x="3" y="10.4" width="2" height="3.2" rx="0.8" />
      <rect x="19" y="10.4" width="2" height="3.2" rx="0.8" />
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
