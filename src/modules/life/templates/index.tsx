import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import { Maybe, Life } from "@/types/gpl/graphql";
type Prpos = {
  params: Maybe<Life>
}
export default function LifeTemplate({ params }: Prpos) {
  return (
    <main className={styles.page}>
      {/* ── 近况 ── */}
      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
            <span className={styles.dot} />
            {params?.eyebrow}
          </p>

          <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
            {params?.title}
          </h1>

          <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
            {params?.lead?.map((paragraph, index) => (
              <p key={index} className={index === 0 ? styles.leadFirst : undefined}>
                {paragraph?.text || ""}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── 四个入口 ── */}
      <Reveal>
        <section className={styles.entries}>
          <p className={styles.entriesTitle}>{params?.entriesTitle}</p>

          <ul className={styles.list}>
            {params?.entries?.map((topic) => (
              <li key={topic?.key || ""}>
                <Link href={`/life/${topic?.key || ""}`} className={styles.entry}>
                  <span className={styles.entryIndex}>{topic?.index || ""}</span>

                  <div className={styles.entryMain}>
                    <div className={styles.entryHead}>
                      <h2>{topic?.title || ""}</h2>
                      <span className={styles.entryLabel}>{topic?.label || ""}</span>
                    </div>
                    <p className={styles.entryDesc}>{topic?.tagline || ""}</p>

                    <ul className={styles.chips}>
                      {topic?.chips?.map((chip, index) => (
                        <li key={index}>{chip?.text || ""}</li>
                      ))}
                    </ul>
                  </div>

                  <span className={styles.arrow} aria-hidden>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* ── 结尾 ── */}
      <Reveal>
        <section className={styles.outro}>
          <div className={styles.outroText}>
            <h2>{params?.outro?.title || ""}</h2>
            <p>{params?.outro?.desc || ""}</p>
          </div>
          <div className={styles.outroActions}>
            <Link href="/contact" className={styles.primary}>
              {params?.outro?.primary || ""}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/projects" className={styles.ghost}>
              {params?.outro?.secondary || ""}
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
