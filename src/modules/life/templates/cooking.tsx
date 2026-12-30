import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import styles from "./cooking.module.scss";
import { Maybe, Cook } from "@/types/gpl/graphql";
type Props = {
  params: Maybe<Cook>
}
export default function CookingPage({ params }: Props) {
  return (
    <main className={styles.page}>
      <Link href="/life" className={`${styles.back} riseSoft`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {params?.back}
      </Link>

      <header className={styles.hero}>
        <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
          <span className={styles.index}>{params?.index}</span>
          {params?.eyebrow}
        </p>

        <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
          {params?.title}
        </h1>

        <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
          {params?.lead?.map((paragraph, i) => (
            <p key={i} className={i === 0 ? styles.leadFirst : undefined}>
              {paragraph?.text}
            </p>
          ))}
        </div>
      </header>

      <Reveal>
        <p className={styles.listHead}>
          {params?.listTitle}
          <span>{params?.listNote}</span>
        </p>
      </Reveal>

      <div className={styles.items}>
        {params?.entries?.map((item, index) => (
          <Reveal className={styles.cell} delay={(index % 3) * 70} key={index}>
            <article className={item?.image ? styles.media : styles.text}>
              {item?.image ? (
                <figure className={styles.frame}>
                  <img src={item?.image?.url} loading="lazy" />
                </figure>
              ) : null}

              <div className={styles.body}>
                <span className={styles.num}>{item?.index}</span>
                <div className={styles.head}>
                  <h3>{item?.title}</h3>
                </div>
                <p>{item?.note}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className={styles.footNote}>{params?.footNote}</p>
      </Reveal>

      <Reveal>
        <nav className={styles.pager}>
          <Link href={params?.prev?.href || ""} className={styles.pagerLink}>
            <span className={styles.pagerLabel}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {params?.prev?.index}
            </span>
            <span className={styles.pagerTitle}>{params?.prev?.title}</span>
          </Link>
        </nav>
      </Reveal>
    </main>
  );
}
