import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import FeaturedAnime from "@/modules/life/components/featured";
import styles from "./anime.module.scss";
import { Maybe, Anime } from "@/types/gpl/graphql";
// const copy = {
//   back: "生活",
//   index: "03",
//   eyebrow: "生活 03 · 动漫",
//   title: "看番是另一种读法",
//   lead: [
//     "从初中看到现在，偏爱节奏慢、留白多的作品。打斗好看的会看，但真正记住的往往是几个安静的镜头。",
//     "习惯一个人看，一集看完不急着下一集，先去倒杯水。",
//   ],
//   featured: {
//     title: "葬送的芙莉莲",
//     meta: "2023 · TV · 28 集",
//     note: "这两年最想推的一部。节奏很轻，几乎没有高潮，一集看完像在窗边坐了一会儿。配乐值得单独听，所以放了三首在这里。",
//     image: "/life/anime-01.jpg",
//     alt: "深夜沙发上亮着的屏幕，周围铺着毛毯",
//     tracks: [
//       { title: "远行的风", caption: "片尾感 · 钢琴与弦乐 · 2:04", src: "/life/bgm-01.m4a" },
//       { title: "深夜的片尾曲", caption: "夜行感 · 钢琴与氛围 · 2:08", src: "/life/bgm-02.m4a" },
//       { title: "朝雾的旅途", caption: "片头感 · 钢琴与竖琴 · 2:00", src: "/life/bgm-03.m4a" },
//     ],
//   },
//   listTitle: "主推之外，还愿意重看的",
//   listNote: "只放还会点开第二次的，所以看起来不多。",
//   footNote: "排名没有意义，随手排的。",
//   pager: {
//     prev: { index: "02", title: "玩得比说得多的那种", href: "/life/games" },
//     next: { index: "04", title: "一个人也认真做一顿", href: "/life/cooking" },
//   },
// };

// const entries = [
//   {
//     index: "01",
//     title: "进击的巨人",
//     meta: "2013 — 2023 · 全四季",
//     note: "追了十年，最后一集是在宿舍熄灯后看完的。",
//   },
//   {
//     index: "02",
//     title: "虫师",
//     meta: "2005 · TV",
//     note: "没有主线，也没有高潮，适合下雨天放一集。",
//   },
//   {
//     index: "03",
//     title: "星际牛仔",
//     meta: "1998 · TV",
//     note: "每两年重看一次，还是最喜欢那个结尾。",
//   },
//   {
//     index: "04",
//     title: "攻壳机动队",
//     meta: "1995 · 剧场版",
//     note: "第一次看睡着，第二次看没睡着，第三次才看懂一点。",
//   },
//   {
//     index: "05",
//     title: "铃芽之旅",
//     meta: "2022 · 剧场版",
//     note: "在电影院看的，散场时外面正好在下雨。",
//   },
//   {
//     index: "06",
//     title: "紫罗兰永恒花园",
//     meta: "2018 · TV",
//     note: "画面好到可以停在任何一帧，故事反而要慢慢才进去。",
//   },
// ];
type Props = {
  params: Maybe<Anime>
}
export const metadata = { title: "动漫" };
export default function AnimePage({ params }: Props) {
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

      {/* ── 主推动漫 · 三首 BGM ── */}
      <Reveal>
        <FeaturedAnime
          title={params?.featured?.title || ""}
          note={params?.featured?.note || ""}
          image={params?.featured?.image?.url || ""}
          tracks={params?.featured?.tracks || []}
          copy={params?.featured}
        />
      </Reveal>

      <Reveal>
        <p className={styles.listHead}>
          {params?.listTitle}
          <span>{params?.listNote}</span>
        </p>
      </Reveal>

      <div className={styles.items}>
        {params?.entries?.map((item, index) => (
          <Reveal className={styles.cell} delay={(index % 3) * 70} key={item?.index}>
            <article className={styles.text}>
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
          <Link href={params?.pager?.prev?.href || ""} className={styles.pagerLink}>
            <span className={styles.pagerLabel}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {params?.pager?.prev?.index}
            </span>
            <span className={styles.pagerTitle}>{params?.pager?.prev?.title}</span>
          </Link>

          <Link href={params?.pager?.next?.href || ""} className={`${styles.pagerLink} ${styles.pagerRight}`}>
            <span className={styles.pagerLabel}>
              {params?.pager?.next?.index}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className={styles.pagerTitle}>{params?.pager?.next?.title}</span>
          </Link>
        </nav>
      </Reveal>
    </main>
  );
}
