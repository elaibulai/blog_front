import { Link } from "@/lib/i18n/navigation";
import Reveal from "@/modules/common/components/reveal";
import styles from "./games.module.scss";
import { Maybe, Game } from "@/types/gpl/graphql";
// const copy = {
//   back: "生活",
//   index: "02",
//   eyebrow: "生活 02 · 游戏",
//   title: "玩得比说得多的那种",
//   lead: [
//     "偏爱开放世界和魂类，喜欢地图上还有很多没去过的地方。不太追新，一款能玩很久的比五款玩两小时的划算。",
//     "打得不好，但很有耐心。卡住就换个时间去，第二天往往就过了。",
//   ],
//   listTitle: "在玩的，和想玩的",
//   listNote: "有截图的配一张，没截图的就写两句。",
//   footNote: "时长是平台统计的，未通关的也算在里面。",
//   pager: {
//     prev: { index: "01", title: "一个谈了三年多的人", href: "/life/love" },
//     next: { index: "03", title: "看番是另一种读法", href: "/life/anime" },
//   },
// };

// type Entry = {
//   index: string;
//   title: string;
//   meta: string;
//   note: string;
//   image?: string;
//   alt?: string;
// };

// const entries: Entry[] = [
//   {
//     index: "01",
//     title: "塞尔达传说 · 王国之泪",
//     meta: "开放世界 · 200 小时",
//     note: "玩了两个暑假，一直没舍得推最后那一步。地图上的问号比剧情线让我安心。",
//     image: "/life/games-01.jpg",
//     alt: "夜里的电脑桌一角，屏幕的冷光落在桌面和玻璃杯上",
//   },
//   {
//     index: "02",
//     title: "艾尔登法环",
//     meta: "动作 · 魂类 · 140 小时",
//     note: "大概死了七百次，学会的是不生气。手柄的握把被磨得有点亮。",
//     image: "/life/games-02.jpg",
//     alt: "台灯下的旧手柄，握把处有明显磨损",
//   },
//   {
//     index: "03",
//     title: "双人成行",
//     meta: "双人合作 · 30 小时",
//     note: "和她一起打完的。中途吵架三次，都为了跳台，谁也不肯承认是自己先掉下去。",
//     image: "/life/games-03.jpg",
//     alt: "两张手柄并排放在地毯上，旁边是沙发和搭着的毛毯",
//   },
//   {
//     index: "04",
//     title: "蔚蓝 Celeste",
//     meta: "平台跳跃 · 60 小时",
//     note: "爬完 B 面就收手了，C 面留着以后再受一次苦。",
//   },
//   {
//     index: "05",
//     title: "空洞骑士 · 丝之歌",
//     meta: "等了很多年",
//     note: "愿望单里躺得最久的一款。每次看到新消息都会重新点开一次商店页。",
//   },
//   {
//     index: "06",
//     title: "极乐迪斯科",
//     meta: "在读",
//     note: "文本量太大，当成一本小说每天读一点，读完一段要缓一会儿。",
//   },
// ];
type Props = {
  params: Maybe<Game>
}
export default function GamesPage({ params }: Props) {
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
          <Reveal className={styles.cell} delay={(index % 3) * 70} key={item?.title}>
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
                  <span className={styles.meta}>{item?.info}</span>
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
