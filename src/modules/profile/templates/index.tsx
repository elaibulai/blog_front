import { Link } from "@/lib/i18n/navigation";
import SectionHead from "@/modules/common/components/sectionHead";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import requestApi from "@/lib/utils/request";
import { AboutDocument, About } from "@/types/gpl/graphql";
// const about? = {
//   eyebrow: "关于 · ABOUT",
//   title: "一个学数字媒体、喜欢把东西做安静的人",
//   lead: [
//     "我叫林一舟，在同济大学读数字媒体技术，2023 年入学。这个专业一半是代码，一半是视觉，正好落在我最喜欢的那条线上——既能动手做，也能停下来想它好不好看。",
//     "写前端三年，偏爱安静的界面：留白、稳的字距、一点克制的动效。我不太追求第一眼的冲击力，更在意一段话有没有被读清楚、一个按钮按下去有没有回应。",
//     "不写代码的时候，我在谈一段异地的恋爱、打游戏、追番，也会出门跑几公里。这些事不产出什么，但把剩下的时间填得很稳。",
//   ],
//   actions: { primary: "去联系页", secondary: "看看作品" },
//   profile: {
//     monogram: "L",
//     title: "档案",
//     rows: [
//       { label: "学校", value: "同济大学" },
//       { label: "专业", value: "数字媒体技术 · 本科" },
//       { label: "年级", value: "2023 级 · 2027 届" },
//       { label: "方向", value: "前端开发 · 交互与 3D 视觉" },
//       { label: "所在地", value: "上海，中国" },
//       { label: "状态", value: "开放实习机会" },
//     ],
//     note: "在看 2027 届秋招之前的实习，也接一点点远程的小活。",
//   },
//   study: {
//     index: "01",
//     label: "学业",
//     title: "在学什么，学到哪了",
//     desc: "课程表看起来像拼贴：编程、图形学、交互设计、影像。真正留下来的，是那些逼我把东西做出来的作业。",
//     items: [
//       {
//         year: "2023",
//         title: "入学同济 · 数字媒体技术",
//         desc: "第一学期被 C 语言和设计基础同时按住，第一次意识到「能跑」和「好用」之间隔着很远。",
//       },
//       {
//         year: "2024",
//         title: "第一次把 Three.js 放进作业",
//         desc: "做交互装置课的期末作品，用粒子模拟人群流动。渲染跑在 12 帧，但那种「它真的在动」的兴奋记到现在。",
//       },
//       {
//         year: "2025",
//         title: "校园 3D 导览 · 前端与动效",
//         desc: "和三个同学做的项目，我负责前端和全部转场。第一次体会到：动画的价值是让人少迷路，不是让人夸它酷。",
//       },
//       {
//         year: "2026",
//         title: "开始找实习，重做了这个站",
//         desc: "把三年里散落的东西整理成一个能看的地方：一次重写样式，一次换掉框架，第三次才像自己。",
//       },
//     ],
//   },
//   stack: {
//     index: "02",
//     label: "技术",
//     title: "常用的工具，和用得多熟",
//     desc: "不追新，够用就好。每一组后面是我对它的真实评价，不写「精通」。",
//     groups: [
//       {
//         title: "语言与框架",
//         level: "日常主力",
//         items: ["TypeScript", "React", "Next.js", "Node.js"],
//         desc: "项目默认从这里起步，SSR、路由、状态都熟。写业务比写炫技更顺手。",
//       },
//       {
//         title: "图形与动效",
//         level: "喜欢，还在学",
//         items: ["Three.js", "React Three Fiber", "GLSL", "GSAP"],
//         desc: "能独立做出场景与转场，着色器还停留在「改别人的再理解」的阶段。",
//       },
//       {
//         title: "样式与设计",
//         level: "够用",
//         items: ["SCSS", "CSS 动画", "Figma", "Blender"],
//         desc: "排版、间距、层级能自己定；插画和建模只到「能交作业」的程度。",
//       },
//     ],
//   },
//   character: {
//     index: "03",
//     label: "性格",
//     title: "一些不太像技能的东西",
//     desc: "如果一定要描述自己，大概是这四条。它们解释了为什么我做得慢，也解释了为什么我做得完。",
//     items: [
//       { title: "慢热，但答应的会做完", desc: "开会时话不多，散会后会把没人认领的那部分接过来。" },
//       {
//         title: "对细节有点固执",
//         desc: "会为一个 4px 的对齐折腾半小时，也会因为一行字读起来别扭换掉整个字号体系。",
//       },
//       { title: "用做东西来想事", desc: "想不清楚就先做个能点的原型，比继续讨论快得多。" },
//       { title: "不太会说漂亮话", desc: "更愿意先做出一个版本，再听你说哪里不对。" },
//     ],
//   },
//   outro: {
//     title: "想更详细地聊？",
//     desc: "简历、作品细节，或者只是想认识一下，都可以留一句话。",
//     primary: "去联系页",
//   },
// };

export default async function ProfileTemplate() {
  const res = await requestApi({ query: AboutDocument })
  const about = res?.data?.about as About
  return (
    <main className={styles.page}>
      {/* ── 自我介绍 ── */}
      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
            <span className={styles.dot} />
            {about?.eyebrow}
          </p>

          <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
            {about?.title}
          </h1>

          <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
            {about?.lead?.map((paragraph, index) => (
              <p key={index} className={index === 0 ? styles.leadFirst : undefined}>
                {paragraph?.text || ""}
              </p>
            ))}
          </div>

          <div className={`${styles.actions} rise`} style={{ animationDelay: "230ms" }}>
            <Link href="/contact" className={styles.primary}>
              {about?.actions?.primary || ""}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <Link href="/projects" className={styles.ghost}>
              {about?.actions?.secondary || ""}
            </Link>
          </div>
        </div>

        {/* <aside className={`${styles.profile} rise`} style={{ animationDelay: "180ms" }}>
          <div className={styles.profileHead}>
            <span className={styles.mono}>{about?.profile.monogram}</span>
            <span className={styles.profileTitle}>{about?.profile.title}</span>
          </div>

          <dl className={styles.rows}>
            {about?.profile.rows.map((row) => (
              <div className={styles.row} key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.profileNote}>{about?.profile.note}</p>
        </aside> */}
      </section>

      {/* ── 学业 ── */}
      <Reveal>
        <section className={styles.section}>
          <SectionHead
            index={about?.study?.index || ""}
            label={about?.study?.label || ""}
            title={about?.study?.title || ""}
            desc={about?.study?.desc || ""}
          />

          <ol className={styles.timeline}>
            {about?.study?.items?.map((item) => (
              <li className={styles.milestone} key={item?.year || ""}>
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
            index={about?.stack?.index || ""}
            label={about?.stack?.label || ""}
            title={about?.stack?.title || ""}
            desc={about?.stack?.desc || ""}
          />

          <div className={styles.stack}>
            {about?.stack?.groups?.map((group) => (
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
            index={about?.character?.index || ""}
            label={about?.character?.label || ""}
            title={about?.character?.title || ""}
            desc={about?.character?.desc || ""}
          />

          <div className={styles.traits}>
            {about?.character?.items?.map((item, index) => (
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
            <h2>{about?.outro?.title || ""}</h2>
            <p>{about?.outro?.desc || ""}</p>
          </div>
          <div className={styles.outroActions}>
            <Link href="/contact" className={styles.primary}>
              {about?.outro?.primary || ""}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            {/* <a className={styles.mail} href={`mailto:${about?.email}`}>
              {about?.email}
            </a> */}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
