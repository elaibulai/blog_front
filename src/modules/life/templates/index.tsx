import { Link } from "@/lib/i18n/navigation";
import { lifeTopics } from "./topic";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";

const copy = {
  eyebrow: "生活 · LIFE",
  title: "代码之外，我把时间花在这四件事上",
  lead: [
    "这一页不太像履历，更像一份近况：在谈一段异地的恋爱，玩得比说得多的游戏，追了十年还没停的番，还有每周三次出门跑的那几公里。",
    "每件事都单独开了一页，写得更细一些。它们不产出什么，但把剩下的时间填得很稳。",
  ],
  monogram: "L",
  quickTitle: "这几年",
  /* 这几年攒下的数字，放在右边的近况卡里 */
  quickRows: [
    { label: "在一起", value: "3 年 8 个月" },
    { label: "通关", value: "40 多款" },
    { label: "追番", value: "120 部" },
    { label: "跑步", value: "1,900 公里" },
  ],
  quickNote: "数字是估的，只有火车票是真的。",
  entriesTitle: "四件事，各有一页",
  outro: {
    title: "这些事也想聊？",
    desc: "游戏推荐、番剧安利、或者周末一起跑一段，都可以写信给我。",
    primary: "写信给我",
    secondary: "回去看作品",
  },
};

export default function LifeTemplate() {
  return (
    <main className={styles.page}>
      {/* ── 近况 ── */}
      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
            <span className={styles.dot} />
            {copy.eyebrow}
          </p>

          <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
            {copy.title}
          </h1>

          <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
            {copy.lead.map((paragraph, index) => (
              <p key={index} className={index === 0 ? styles.leadFirst : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside className={`${styles.quick} rise`} style={{ animationDelay: "220ms" }}>
          <div className={styles.quickHead}>
            <span className={styles.mono}>{copy.monogram}</span>
            <span className={styles.quickTitle}>{copy.quickTitle}</span>
          </div>

          <dl className={styles.rows}>
            {copy.quickRows.map((row) => (
              <div className={styles.row} key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.quickNote}>{copy.quickNote}</p>
        </aside>
      </section>

      {/* ── 四个入口 ── */}
      <Reveal>
        <section className={styles.entries}>
          <p className={styles.entriesTitle}>{copy.entriesTitle}</p>

          <ul className={styles.list}>
            {lifeTopics.map((topic) => (
              <li key={topic.key}>
                <Link href={`/life/${topic.key}`} className={styles.entry}>
                  <span className={styles.entryIndex}>{topic.index}</span>

                  <div className={styles.entryMain}>
                    <div className={styles.entryHead}>
                      <h2>{topic.title}</h2>
                      <span className={styles.entryLabel}>{topic.label}</span>
                    </div>
                    <p className={styles.entryDesc}>{topic.tagline}</p>

                    <ul className={styles.chips}>
                      {topic.chips.map((chip) => (
                        <li key={chip}>{chip}</li>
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
            <h2>{copy.outro.title}</h2>
            <p>{copy.outro.desc}</p>
          </div>
          <div className={styles.outroActions}>
            <Link href="/contact" className={styles.primary}>
              {copy.outro.primary}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/projects" className={styles.ghost}>
              {copy.outro.secondary}
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
