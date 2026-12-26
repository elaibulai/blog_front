import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import requestApi from "@/lib/utils/request";
import { ProductListDocument, Product, ProductCenterDocument, ProductCenter } from "@/types/gpl/graphql";
// const copy = {
//   eyebrow: "作品 · WORKS",
//   title: "做过的一些东西",
//   lead: [
//     "这里放我真正做完、并且还愿意再打开的项目：课程作业、自用工具，还有几个没什么用但很好看的实验。",
//     "每个项目都写了起点、做了什么和卡住的地方。代码不一定漂亮，但每一行都是我自己写的。",
//   ],
//   stats: [
//     { value: "04", label: "个项目" },
//     { value: "2023—2026", label: "时间跨度" },
//     { value: "03", label: "还在维护" },
//   ],
//   featuredLabel: "主推",
//   listLabel: "其他项目",
//   detail: "看详情",
//   smallTitle: "还有些小的",
//   smallDesc: "没到能单独开一页的程度，但一直在用。",
//   /* 没到能单独开一页的程度，但一直在用的小东西 */
//   small: [
//     {
//       title: "tickets · 把火车票数字化的脚本",
//       info: "Python · 2024",
//       note: "扫一遍票面，按日期归档成一张表。",
//       href: "https://github.com",
//     },
//     {
//       title: "inkdrop · 给照片加水印的网页工具",
//       info: "Canvas · 2025",
//       note: "拖进来、调透明度、导出，不上传服务器。",
//       href: "https://github.com",
//     },
//     {
//       title: "shader-notes · GLSL 片段收集",
//       info: "GLSL · 2025",
//       note: "每个片段都能单独跑，用来试颜色和噪声。",
//       href: "https://github.com",
//     },
//   ],
//   outro: {
//     title: "想一起做点什么？",
//     desc: "实习、合作，或者只是想知道某个效果是怎么做的，都可以写信给我。",
//     primary: "写信给我",
//     secondary: "关于我",
//   },
// };

export default async function ProjectsTemplate() {
  const Projects = await requestApi({
    query: ProductListDocument
  });
  const projects = Projects?.data?.products as Product[];
  const featured = projects.find((project) => project.slug === "1") ?? projects[0];
  const rest = projects.filter((project) => project !== featured);
  const copyData = await requestApi({
    query: ProductCenterDocument
  });
  const copy = copyData?.data?.productCenter as ProductCenter;
  return (
    <main className={styles.page}>
      {/* ── 页首 ── */}
      <header className={styles.hero}>
        <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
          <span className={styles.dot} />
          {copy.eyebrow}
        </p>

        <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
          {copy.title}
        </h1>

        <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
          {copy.lead?.map((paragraph, index) => (
            <p key={index} className={index === 0 ? styles.leadFirst : undefined}>
              {paragraph?.text || ""}
            </p>
          ))}
        </div>

        <dl className={`${styles.stats} rise`} style={{ animationDelay: "240ms" }}>
          {copy.stats?.map((stat) => (
            <div className={styles.stat} key={stat?.label || ""}>
              <dt>{stat?.value || ""}</dt>
              <dd>{stat?.label || ""}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 主推 ── */}
      <Reveal>
        <section className={styles.featuredSection}>
          <p className={styles.sectionLabel}>{copy.featuredLabel}</p>

          <Link href={`/projects/${featured.slug}`} className={styles.featured}>
            <div className={styles.featuredMedia}>
              <img src={featured.cover?.url || ""} alt={featured.title || ""} />
              <span className={styles.featuredYear}>{featured.year || ""}</span>
            </div>

            <div className={styles.featuredBody}>
              <span className={styles.kicker}>{featured.kicker}</span>
              <h2>{featured.title}</h2>
              <p className={styles.featuredDesc}>{featured.summary}</p>

              <ul className={styles.tags}>
                {featured.stack?.map((tag) => (
                  <li key={tag?.text || ""}>{tag?.text || ""}</li>
                ))}
              </ul>

              <span className={styles.more}>
                {copy.detail}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </section>
      </Reveal>

      {/* ── 其他项目 ── */}
      <Reveal>
        <section className={styles.listSection}>
          <p className={styles.sectionLabel}>{copy.listLabel}</p>

          <ul className={styles.list}>
            {rest.map((project, index) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`} className={styles.row}>
                  <div className={styles.thumb}>
                    <img src={project.cover?.url || ""} alt="" loading="lazy" />
                  </div>

                  <div className={styles.rowIndex}>{String(index + 2).padStart(2, "0")}</div>

                  <div className={styles.rowMain}>
                    <div className={styles.rowHead}>
                      <h2>{project.title}</h2>
                      <span className={styles.rowKicker}>{project.kicker}</span>
                    </div>
                    <p className={styles.rowDesc}>{project.summary}</p>
                    <p className={styles.rowTags}>
                      {project.stack?.map((item) => item?.text).slice?.(0, 3).join(" · ") || ""}
                    </p>
                  </div>

                  <div className={styles.arrow} aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* ── 小的 ── */}
      <Reveal>
        <section className={styles.smallSection}>
          <div className={styles.smallHead}>
            <h2>{copy.smallTitle}</h2>
            <p>{copy.smallDesc}</p>
          </div>

          <ul className={styles.smallList}>
            {copy.small?.map((item) => (
              <li key={item?.title || ""}>
                <a href={item?.href || ""} target="_blank" rel="noreferrer" className={styles.smallItem}>
                  <span className={styles.smallMain}>
                    <span className={styles.smallTitle}>{item?.title || ""}</span>
                    <span className={styles.smallNote}>{item?.note || ""}</span>
                  </span>
                  <span className={styles.smallMeta}>{item?.info}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* ── 结尾 ── */}
      <Reveal>
        <section className={styles.outro}>
          <div className={styles.outroText}>
            <h2>{copy.outro?.title || ""}</h2>
            <p>{copy.outro?.desc || ""}</p>
          </div>
          <div className={styles.outroActions}>
            <Link href="/contact" className={styles.primary}>
              {copy.outro?.primary || ""}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/about" className={styles.ghost}>
              {copy.outro?.secondary || ""}
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
