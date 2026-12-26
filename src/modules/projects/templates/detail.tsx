import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import styles from "./detail.module.scss";
import requestApi from "@/lib/utils/request";
import { ProductDetailDocument, Product } from "@/types/gpl/graphql";
import { getTranslations } from "next-intl/server";

export default async function ProjectDetailTemplate({ slug }: { slug: string }) {
  const t = await getTranslations();
  const product = await requestApi({
    query: ProductDetailDocument,
    variables: {
      filters: {
        slug: {
          eq: slug,
        }
      }
    },
  });
  const project = product?.data?.products?.[0] as Product;
  const prevPro = await requestApi({
    query: ProductDetailDocument,
    variables: {
      filters: {
        publishedAt: {
          lt: project.publishedAt,
        }
      },
      paginating: { limit: 1 }
    },
  });
  const prev = prevPro?.data?.products?.[0] as Product;
  const nextPro = await requestApi({
    query: ProductDetailDocument,
    variables: {
      filters: {
        publishedAt: {
          gt: project.publishedAt,
        }
      },
      paginating: { limit: 1 }
    },
  });
  const next = nextPro?.data?.products?.[0] as Product;
  return (
    <main className={styles.page}>
      <Link href="/projects" className={`${styles.back} riseSoft`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {t("common:back")}
      </Link>

      {/* ── 页首 ── */}
      <header className={styles.hero}>
        <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
          <span className={styles.year}>{project.year}</span>
          {project.kicker}
        </p>

        <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
          {project.title}
        </h1>

        <p className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
          {project.detail?.lead}
        </p>
      </header>

      {/* ── 元信息 ── */}
      <Reveal delay={220}>
        <dl className={styles.meta}>
          <div>
            <dt>{t("common:period")}</dt>
            <dd>{project.period}</dd>
          </div>
          <div>
            <dt>{t("common:role")}</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>{t("common:stack")}</dt>
            <dd>{project?.stack?.map((item) => item?.text).join(" · ") || ""}</dd>
          </div>
          <div>
            <dt>{t("common:status")}</dt>
            <dd>{project?.now}</dd>
          </div>
        </dl>
      </Reveal>

      {/* ── 封面 ── */}
      <Reveal>
        <figure className={styles.cover}>
          <img src={project.cover?.url} />
        </figure>
      </Reveal>

      {/* ── 数字 ── */}
      {project.detail?.stats?.length && (
        <Reveal>
          <ul className={styles.stats}>
            {project.detail?.stats?.map((stat) => (
              <li key={stat?.label}>
                <span className={styles.statValue}>{stat?.value}</span>
                <span className={styles.statLabel}>{stat?.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {/* ── 正文 ── */}
      <div className={styles.sections}>
        {project.detail?.sections?.map((section, index) => (
          <Reveal key={section?.title} delay={index * 80}>
            <section className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionIndex}>{String(index + 1).padStart(2, "0")}</span>
                <h2>{section?.title}</h2>
              </div>
              <div className={styles.sectionBody}>
                {section?.body?.map((paragraph, i) => (
                  <p key={i}>{paragraph?.text}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {project.link && (
        <Reveal>
          <a className={styles.link} href={project.link} target="_blank" rel="noreferrer">
            {t("common:codeLink")}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </Reveal>
      )}

      {/* ── 上下件 ── */}
      <Reveal>
        <nav className={styles.pager}>
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className={styles.pagerLink}>
              <span className={styles.pagerLabel}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
                {prev.year}
              </span>
              <span className={styles.pagerTitle}>{prev.title}</span>
            </Link>
          ) : (
            <Link href="/projects" className={styles.pagerFallback}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {t("common:allWorks")}
            </Link>
          )}

          {next && (
            <Link href={`/projects/${next.slug}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
              <span className={styles.pagerLabel}>
                {next.year}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </Link>
          )}
        </nav>
      </Reveal>
    </main>
  );
}
