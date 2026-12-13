import styles from "./index.module.scss";
import type { Maybe, ComponentAboutContent } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/primary";
import { getTranslations } from "next-intl/server";
import Title from "@/modules/common/components/title";
type Props = {
  param?: Maybe<ComponentAboutContent>;
}

export default async function Content({ param }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>{param?.title || ""}</h1>
        <div className={styles.desc}>{param?.desc || ""}</div>
        <div className={styles.subTitle}>{t("common:ourStory")}</div>
        <div className={styles.list}>
          {
            param?.list?.map((item, index) => (
              <div key={index} className={styles.item}>
                <div className={styles.left}>
                  <div className={styles.img}>
                    <Image image={item?.img} />
                  </div>
                </div>
                <div className={styles.right}>
                  <div className={styles.title}>{item?.title || ""}</div>
                  <div className={styles.desc}>{item?.desc || ""}</div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}