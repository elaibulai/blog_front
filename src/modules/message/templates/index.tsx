import MessageForm from "../components/form";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import { Maybe, Contact } from "@/types/gpl/graphql";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
// const copy = {
//   eyebrow: "联系 · CONTACT",
//   title: "聊聊你手上的事",
//   desc: "不管是合作、实习机会、作品反馈，还是只想聊聊某个奇怪的念头，都可以在这里留一句话。我通常两天内回信。",
//   /* 左侧的三行联系方式 */
//   rows: [
//     { label: "邮箱", value: "hello@yizhou.design", href: "mailto:hello@yizhou.design" },
//     { label: "位置", value: "上海，中国 · GMT+8" },
//     { label: "状态", value: "开放实习与远程合作" },
//   ],
//   socials: [
//     { label: "GitHub", href: "https://github.com" },
//     { label: "小红书", href: "https://xiaohongshu.com" },
//     { label: "Instagram", href: "https://instagram.com" },
//     { label: "Email", href: "mailto:hello@yizhou.design" },
//   ],
// };

type Props = {
  params: Maybe<Contact>;
};

export default async function ContactTemplate({ params }: Props) {
  const locale = await getLocale();
  const t = await getTranslations();
  const error = t("contact:error");
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={`${styles.eyebrow} rise`} style={{ animationDelay: "0ms" }}>
            <span className={styles.dot} />
            {params?.eyebrow}
          </p>

          <h1 className={`${styles.title} rise`} style={{ animationDelay: "80ms" }}>
            {params?.title}
          </h1>
          <p className={`${styles.desc} rise`} style={{ animationDelay: "150ms" }}>
            {params?.desc}
          </p>

          <dl className={`${styles.rows} rise`} style={{ animationDelay: "220ms" }}>
            {params?.rows?.map((row) => (
              <div className={styles.row} key={row?.label}>
                <dt>{row?.label}</dt>
                <dd>{row?.value}</dd>
              </div>
            ))}
          </dl>

          <ul className={`${styles.socials} rise`} style={{ animationDelay: "290ms" }}>
            {params?.socials?.map((item) => (
              <li key={item?.label}>
                <a
                  href={item?.href || ""}
                  target={item?.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {item?.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={160}>
          <div className={styles.panel}>
            <MessageForm params={params?.form} error={error} locale={locale} />
          </div>
        </Reveal>
      </div>
    </main>
  );
}
