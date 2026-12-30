import { Link } from "@/lib/i18n/navigation";
import SectionHead from "@/modules/common/components/sectionHead";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import { Maybe, About } from "@/types/gpl/graphql";
type Props = {
  params: Maybe<About>
};
export default async function ProfileTemplate({ params }: Props) {

  return (
    <main className={styles.page}>
      {/* ── 自我介绍 ── */}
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

          <div className={`${styles.actions} rise`} style={{ animationDelay: "230ms" }}>
            <Link href="/contact" className={styles.primary}>
              {params?.actions?.primary || ""}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/projects" className={styles.ghost}>
              {params?.actions?.secondary || ""}
            </Link>
          </div>
        </div>

        {/* <aside className={`${styles.profile} rise`} style={{ animationDelay: "180ms" }}>
          <div className={styles.profileHead}>
            <span className={styles.mono}>{params?.profile.monogram}</span>
            <span className={styles.profileTitle}>{params?.profile.title}</span>
          </div>

          <dl className={styles.rows}>
            {params?.profile.rows.map((row) => (
              <div className={styles.row} key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.profileNote}>{params?.profile.note}</p>
        </aside> */}
      </section>

      {/* ── 学业 ── */}
      <Reveal>
        <section className={styles.section}>
          <SectionHead
            index={params?.study?.index || ""}
            label={params?.study?.label || ""}
            title={params?.study?.title || ""}
            desc={params?.study?.desc || ""}
          />

          <ol className={styles.timeline}>
            {params?.study?.items?.map((item, index) => (
              <li className={styles.milestone} key={index}>
                <span className={styles.mile} aria-hidden />
                <p className={styles.year}>{item?.year || ""}</p>
                <h3 className={styles.mileTitle}>{item?.title || ""}</h3>
                <p className={styles.mileDesc}>{item?.desc || ""}</p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* ── 技术 ── */}
      <Reveal>
        <section className={styles.section}>
          <SectionHead
            index={params?.stack?.index || ""}
            label={params?.stack?.label || ""}
            title={params?.stack?.title || ""}
            desc={params?.stack?.desc || ""}
          />

          <div className={styles.stack}>
            {params?.stack?.groups?.map((group) => (
              <article className={styles.stackCard} key={group?.title || ""}>
                <div className={styles.stackTop}>
                  <h3>{group?.title || ""}</h3>
                  <span className={styles.level}>{group?.level || ""}</span>
                </div>
                <ul className={styles.tools}>
                  {group?.items?.map((item) => (
                    <li key={item?.text}>{item?.text || ""}</li>
                  ))}
                </ul>
                <p className={styles.stackDesc}>{group?.desc || ""}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── 性格 ── */}
      <Reveal>
        <section className={styles.section}>
          <SectionHead
            index={params?.character?.index || ""}
            label={params?.character?.label || ""}
            title={params?.character?.title || ""}
            desc={params?.character?.desc || ""}
          />

          <div className={styles.traits}>
            {params?.character?.items?.map((item, index) => (
              <article className={styles.trait} key={item?.title || ""}>
                <span className={styles.traitIndex}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item?.title || ""}</h3>
                <p>{item?.desc || ""}</p>
              </article>
            ))}
          </div>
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
            {/* <a className={styles.mail} href={`mailto:${params?.email}`}>
              {params?.email}
            </a> */}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
