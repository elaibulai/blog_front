import styles from "./index.module.scss";
import type { Case } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import { getTranslations } from "next-intl/server";
type Props = {
  detail?: Case;
}

export default async function Content({ detail }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.title}>{t("common:specification")}</div>
          <div className={styles.list}>
            {
              detail?.sku?.map((item, index) => (
                <div key={index} className={styles.item}>
                  <div className={styles.tag}>{item?.tag}</div>
                  <div className={styles.attribute}>{item?.attribute}</div>
                </div>
              ))
            }
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.imgs}>
            {
              detail?.imgs?.map((item, index) => (
                <div key={index} className={styles.img}>
                  <Image image={item} />
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}