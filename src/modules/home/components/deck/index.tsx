import styles from "./index.module.scss";
import type { Maybe, ComponentHomeDeck } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import { getTranslations } from "next-intl/server";
import Image from "@/modules/common/components/image";
type Props = {
  param?: Maybe<ComponentHomeDeck>;
}

export default async function Deck({ param }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.tip}>{param?.tip}</div>
          <div className={styles.title}>{param?.title}</div>
          <div className={styles.info}>{param?.info}</div>
          <div className={styles.desc}>{param?.desc}</div>
          <div className={styles.list}>
            {param?.list?.map((item, index) => (
              <div key={index} className={styles.item}>
                <div className={styles.title}>{item?.title}</div>
                <div className={styles.desc}>{item?.desc}</div>
              </div>
            ))}
          </div>
          <div className={styles.bottomInfo}>{param?.bottomInfo}</div>
          <div className={styles.bottomDesc}>{param?.bottomDesc}</div>
        </div>
        <div className={styles.right}>
          <div className={styles.imgs}>
            {param?.imgs?.map((item, index) => (
              <div key={index} className={styles.img}>
                <Image image={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}