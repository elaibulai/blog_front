import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import { getTranslations } from "next-intl/server";
import type { Blog } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Rich from "@/modules/common/components/rich";
type Props = {
  detail?: Blog;
  related?: Blog[];
  prev?: Blog;
  next?: Blog;
}

export default async function Content({ detail, related, prev, next }: Props) {
  const t = await getTranslations();
  const getMonthEn = (monthNum: number) => {
    return new Intl.DateTimeFormat("en-US", { month: "short" }).format(monthNum);
  }
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.img}>
            <div className={styles.time}>
              <span className={styles.day}>{detail?.publishTime?.substring(8, 10) || ""}</span>
              <span className={styles.month}>{getMonthEn(Number(detail?.publishTime?.substring(5, 7))) || ""}</span>
            </div>
            <Image image={detail?.img} />
          </div>
          <div className={styles.title}>
            {detail?.title}
          </div>
          <div className={styles.content}>
            <Rich rich={detail?.content} />
          </div>
          <div className={styles.bottom}>
            <Link href={prev?.title ? `/blog/${prev?.slug}` : ``} className={styles.prev}>
              {t("common:prev")} {prev?.title || t("common:noMore")}
            </Link>
            <Link href={next?.title ? `/blog/${next?.slug}` : ``} className={styles.next}>
              {t("common:next")} {next?.title || t("common:noMore")}
            </Link>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.related}>
            <div className={styles.relatedTitle}>
              {t("common:latest")}
            </div>
            <div className={styles.list}>
              {
                related?.map((item, index) => (
                  <div key={index} className={styles.item}>
                    <Link href={`/blog/${item?.slug}`}>
                      <div className={styles.time}>
                        {item?.publishTime?.substring(0, 10) || ""}
                      </div>
                      <div className={styles.title}>
                        {item?.title}
                      </div>
                    </Link>
                  </div>
                ))
              }
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}