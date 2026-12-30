import { Link } from "@/lib/i18n/navigation";
import Album from "@/modules/life/components/album";
import LoveOrbit from "@/modules/life/components/loveOrbit";
import Melody from "@/modules/life/components/melody";
import Reveal from "@/modules/common/components/reveal";
import styles from "./love.module.scss";
import { Maybe, Love } from "@/types/gpl/graphql";
import { getTranslations } from "next-intl/server";
type Props = {
  params: Maybe<Love>
}
export default async function LovePage({ params }: Props) {
  const t = await getTranslations();
  const copy = {
    kicker: t("common:album"),
    open: t("common:openAlbum"),
    count: t("common:count"),
    close: t("common:closeAlbum"),
    prev: t("common:prevAlbum"),
    next: t("common:nextAlbum"),
  };
  return (
    <main className={styles.page}>
      <Link href="/life" className={`${styles.back} riseSoft`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {params?.back}
      </Link>

      {/* ── 页首 ── */}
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



        <div className="rise" style={{ animationDelay: "300ms" }}>
          <Melody song={params?.song} />
        </div>
      </header>

      {/* ── 环绕爱心的事件星 ── */}
      <Reveal>
        <LoveOrbit moments={params?.timeline} hint={t("common:hint")} hintSub={t("common:hintSub")} />
      </Reveal>

      {/* ── 相册 ── */}
      <Reveal>
        <Album gallery={params?.gallery} copy={copy} />
      </Reveal>

      {/* ── 上下页 ── */}
      <Reveal>
        <nav className={styles.pager}>
          <span />
          <Link href={params?.next?.href || ""} className={`${styles.pagerLink} ${styles.pagerRight}`}>
            <span className={styles.pagerLabel}>
              {params?.next?.index}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className={styles.pagerTitle}>{params?.next?.title}</span>
          </Link>
        </nav>
      </Reveal>
    </main>
  );
}
