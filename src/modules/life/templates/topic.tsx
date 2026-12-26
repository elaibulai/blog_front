import { Link } from "@/lib/i18n/navigation";
import Album, { type Gallery } from "@/modules/life/components/album";
import Reveal from "@/modules/common/components/reveal";
import styles from "./topic.module.scss";

const copy = {
  back: "生活",
};

export type LifeTopicKey = "love" | "games" | "anime" | "sport";

export type LifeTopic = {
  key: LifeTopicKey;
  index: string;
  label: string;
  title: string;
  tagline: string;
  chips: string[];
  eyebrow: string;
  heroTitle: string;
  lead: string[];
  facts?: { label: string; value: string }[];
  stats?: { value: string; unit?: string; label: string }[];
  timeline?: { year: string; title: string; desc: string }[];
  cards?: { title: string; meta?: string; note: string }[];
  gallery?: Gallery;
  list?: { title: string; meta?: string; note: string }[];
  bars?: { label: string; value: number; max: number; note: string }[];
  footNote?: string;
};

export const lifeTopics: LifeTopic[] = [
  {
    key: "love",
    index: "01",
    label: "恋爱",
    title: "一个谈了三年多的人",
    tagline: "异地、火车票、很长的语音。",
    chips: ["3 年 8 个月", "800 公里"],
    eyebrow: "生活 01 · 恋爱",
    heroTitle: "一个谈了三年多的人",
    lead: [
      "我们不在同一个城市，日常靠很长的语音和一起看同一部番撑着。见面的时候话反而少，习惯并排走很远的路。",
      "这几年被切成了一叠车票，也切成了很多个普通的晚上：一边吃饭一边打语音，谁先到家先说一声。",
    ],
    facts: [
      { label: "距离", value: "上海 ↔ 武汉 · 约 800 公里" },
      { label: "见面", value: "每两周一次" },
      { label: "一起看完的番", value: "6 部" },
      { label: "攒下的车票", value: "47 张" },
    ],
    timeline: [
      {
        year: "2022",
        title: "在社团招新认识",
        desc: "她站在摊位后面，问我借了一支笔，后来没还。",
      },
      {
        year: "2023",
        title: "开始异地",
        desc: "一个在上海，一个在武汉。两周见一次，火车票攒了一小叠。",
      },
      {
        year: "2025",
        title: "第一次一起看海",
        desc: "风大到说不出话，照片全糊了，还是留着。",
      },
    ],
    gallery: {
      title: "这几年的几张照片",
      range: "2023 — 2025",
      note: "手机和胶片混着拍的，顺序没什么意义。",
      items: [
        {
          src: "/gallery/love-01.jpg",
          alt: "傍晚的浅滩，两个人影并排走向海面",
          place: "第一次一起看海",
          date: "2025.08",
          note: "风太大，说了什么全忘了，只记得走得很慢。",
        },
        {
          src: "/gallery/love-02.jpg",
          alt: "从高铁车窗看出去的田野",
          place: "高铁窗外",
          date: "2024.11",
          note: "四个半小时，同一片田过去三遍。",
        },
        {
          src: "/gallery/love-03.jpg",
          alt: "木桌上并排放着的两张车票和一支笔",
          place: "桌上的票",
          date: "2023 — 2025",
          note: "四十七张，按日期叠在一起，用皮筋捆着。",
        },
        {
          src: "/gallery/love-04.jpg",
          alt: "雨夜的旧街道，路灯倒映在湿路面上",
          place: "雨里的街",
          date: "2024.06",
          note: "撑一把伞走回去，两个人的鞋都湿了。",
        },
        {
          src: "/gallery/love-05.jpg",
          alt: "夜里床头的台灯和亮着的手机",
          place: "十一点半",
          date: "每天",
          note: "三五分钟语音，讲今天最没意义的那件事。",
        },
      ],
    },
    list: [
      { title: "每天一条长语音", note: "不长，三五分钟，讲今天遇到的最没意义的事。" },
      { title: "睡前一起看一集", note: "开视频，各自躺好，同一条进度条。" },
      { title: "谁先到家先说一声", note: "一句「到了」，比很多话说得都清楚。" },
      { title: "吵架不超过一晚", note: "异地没有摔门这个选项，只能把话说完。" },
    ],
    footNote: "她不太喜欢被写进网页，所以只留这几句。",
  },

  {
    key: "games",
    index: "02",
    label: "游戏",
    title: "玩得比说得多的那种",
    tagline: "开放世界和魂类，地图上总留着没去过的地方。",
    chips: ["900 小时", "通关 40+"],
    eyebrow: "生活 02 · 游戏",
    heroTitle: "玩得比说得多的那种",
    lead: [
      "偏爱开放世界和魂类，喜欢地图上还有很多没去过的地方。不太追新，一款能玩很久的比五款玩两小时的划算。",
      "打得不好，但很有耐心。卡住就换个时间去，第二天往往就过了。",
    ],
    stats: [
      { value: "900", unit: "小时", label: "累计时长" },
      { value: "40", unit: "多款", label: "通关" },
      { value: "1", unit: "款", label: "同时在玩" },
    ],
    cards: [
      {
        title: "塞尔达传说 · 王国之泪",
        meta: "开放世界 · 200h",
        note: "玩了两个暑假，一直没舍得推最后那一步。",
      },
      {
        title: "艾尔登法环",
        meta: "动作 · 魂类 · 140h",
        note: "大概死了七百次，学会的是不生气。",
      },
      {
        title: "双人成行",
        meta: "双人合作 · 30h",
        note: "和她一起打完的。中途吵架三次，都为了跳台。",
      },
      {
        title: "蔚蓝 Celeste",
        meta: "平台跳跃 · 60h",
        note: "爬完 B 面就收手了，C 面留着以后再受一次苦。",
      },
    ],
    list: [
      { title: "空洞骑士 · 丝之歌", meta: "等了很多年", note: "愿望单里躺得最久的一款。" },
      { title: "黑神话 · 悟空", meta: "想玩，还没开", note: "等一个能连着玩两个周末的空档。" },
      { title: "极乐迪斯科", meta: "在读", note: "文本量太大，当成一本小说每天读一点。" },
    ],
    footNote: "时长是平台统计的，未通关的也算在里面。",
  },

  {
    key: "anime",
    index: "03",
    label: "动漫",
    title: "看番是另一种读法",
    tagline: "从初中看到现在，偏爱节奏慢的那些。",
    chips: ["120 部", "十年"],
    eyebrow: "生活 03 · 动漫",
    heroTitle: "看番是另一种读法",
    lead: [
      "从初中看到现在，偏爱节奏慢、留白多的作品。打斗好看的会看，但真正记住的往往是几个安静的镜头。",
      "习惯一个人看，一集看完不急着下一集，先去倒杯水。",
    ],
    stats: [
      { value: "120", unit: "部", label: "看完的" },
      { value: "18", unit: "部", label: "今年" },
      { value: "3", unit: "次", label: "重看最多" },
    ],
    list: [
      { title: "进击的巨人", meta: "2013—2023 · 全四季", note: "追了十年，最后一集是在宿舍熄灯后看完的。" },
      { title: "葬送的芙莉莲", meta: "2023 · TV", note: "节奏很轻，正好配深夜和一杯凉掉的茶。" },
      { title: "星际牛仔", meta: "1998 · TV", note: "每两年重看一次，还是最喜欢那个结尾。" },
      { title: "攻壳机动队", meta: "1995 · 剧场版", note: "第一次看睡着，第二次看没睡着，第三次才看懂一点。" },
      { title: "虫师", meta: "2005 · TV", note: "没有主线，也没有高潮，适合下雨天放一集。" },
      { title: "铃芽之旅", meta: "2022 · 剧场版", note: "在电影院看的，散场时外面正好在下雨。" },
    ],
    footNote: "清单只放还愿意重看的，所以看起来不多。",
  },

  {
    key: "sport",
    index: "04",
    label: "运动",
    title: "跑到出汗，脑子才会安静",
    tagline: "跑步、骑行、羽毛球，每周三次。",
    chips: ["1,900 公里", "半马 1 次"],
    eyebrow: "生活 04 · 运动",
    heroTitle: "跑到出汗，脑子才会安静",
    lead: [
      "不是自律，是跑完之后写代码确实顺一点。心率上来的时候脑子里那些乱七八糟的念头会自己排队。",
      "没有训练计划，也不记录配速，只记每个月跑了多少公里。",
    ],
    stats: [
      { value: "3", unit: "次 / 周", label: "出门频率" },
      { value: "21.1", unit: "km", label: "最长一次" },
      { value: "1,900", unit: "km", label: "累计里程" },
    ],
    cards: [
      { title: "跑步", meta: "每周 2 次", note: "沿江跑，五公里起步，配速不快但从不中途停。" },
      { title: "骑行", meta: "周末 40 公里", note: "去的时候顺风，回来靠意志。" },
      { title: "羽毛球", meta: "每周 1 次", note: "和室友打，输多赢少，但每次都打到衣服湿透。" },
    ],
    bars: [
      { label: "九月", value: 62, max: 80, note: "62 km" },
      { label: "十月", value: 78, max: 80, note: "78 km" },
      { label: "十一月", value: 54, max: 80, note: "54 km" },
      { label: "十二月", value: 36, max: 80, note: "36 km · 进行中" },
    ],
    footNote: "十月最高，因为那阵子在准备半马。",
  },
];

export const lifeTopicByKey = (key: string) => lifeTopics.find((topic) => topic.key === key);

type Props = { topic: LifeTopic };

export default function LifeTopicTemplate({ topic }: Props) {
  const position = lifeTopics.findIndex((item) => item.key === topic.key);
  const prev = position > 0 ? lifeTopics[position - 1] : null;
  const next = position < lifeTopics.length - 1 ? lifeTopics[position + 1] : null;

  return (
    <main className={styles.page}>
      <Link href="/life" className={`${styles.back} riseSoft`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {copy.back}
      </Link>

      {/* ── 页首 ── */}
      <header className={styles.hero}>
        <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
          <span className={styles.index}>{topic.index}</span>
          {topic.eyebrow}
        </p>

        <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
          {topic.heroTitle}
        </h1>

        <div className={`${styles.lead} rise`} style={{ animationDelay: "160ms" }}>
          {topic.lead.map((paragraph, i) => (
            <p key={i} className={i === 0 ? styles.leadFirst : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <ul className={`${styles.chips} rise`} style={{ animationDelay: "230ms" }}>
          {topic.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      </header>

      {/* ── 关键信息 ── */}
      {topic.facts && (
        <Reveal>
          <section className={styles.facts}>
            {topic.facts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factValue}>{fact.value}</span>
              </div>
            ))}
          </section>
        </Reveal>
      )}

      {/* ── 数字 ── */}
      {topic.stats && (
        <Reveal>
          <section className={styles.stats}>
            {topic.stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <p className={styles.statValue}>
                  {stat.value}
                  {stat.unit && <span>{stat.unit}</span>}
                </p>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </section>
        </Reveal>
      )}

      {/* ── 时间线 ── */}
      {topic.timeline && (
        <Reveal>
          <section className={styles.block}>
            <ol className={styles.timeline}>
              {topic.timeline.map((item) => (
                <li className={styles.milestone} key={item.year}>
                  <span className={styles.year}>{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>
      )}

      {/* ── 相册 ── */}
      {topic.gallery && (
        <Reveal>
          <Album gallery={topic.gallery} />
        </Reveal>
      )}

      {/* ── 卡片 ── */}
      {topic.cards && (
        <Reveal>
          <section className={`${styles.cards} ${topic.cards.length === 3 ? styles.cardsThree : ""}`}>
            {topic.cards.map((card) => (
              <article className={styles.card} key={card.title}>
                <div className={styles.cardHead}>
                  <h3>{card.title}</h3>
                  {card.meta && <span className={styles.cardMeta}>{card.meta}</span>}
                </div>
                <p>{card.note}</p>
              </article>
            ))}
          </section>
        </Reveal>
      )}

      {/* ── 清单 ── */}
      {topic.list && (
        <Reveal>
          <section className={styles.block}>
            <ul className={styles.shows}>
              {topic.list.map((item) => (
                <li className={styles.show} key={item.title}>
                  <div className={styles.showMain}>
                    <h3>{item.title}</h3>
                    {item.meta && <span className={styles.showMeta}>{item.meta}</span>}
                  </div>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      )}

      {/* ── 跑量 ── */}
      {topic.bars && (
        <Reveal>
          <section className={styles.block}>
            <ul className={styles.bars}>
              {topic.bars.map((bar) => (
                <li className={styles.bar} key={bar.label}>
                  <div className={styles.barHead}>
                    <span>{bar.label}</span>
                    <span className={styles.barNote}>{bar.note}</span>
                  </div>
                  <div className={styles.track}>
                    <span style={{ width: `${Math.round((bar.value / bar.max) * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      )}

      {topic.footNote && (
        <Reveal>
          <p className={styles.footNote}>{topic.footNote}</p>
        </Reveal>
      )}

      {/* ── 上下页 ── */}
      <Reveal>
        <nav className={styles.pager}>
          {prev ? (
            <Link href={`/life/${prev.key}`} className={styles.pagerLink}>
              <span className={styles.pagerLabel}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
                {prev.index}
              </span>
              <span className={styles.pagerTitle}>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next && (
            <Link href={`/life/${next.key}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
              <span className={styles.pagerLabel}>
                {next.index}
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
