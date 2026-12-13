import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import type { ComponentProductLive } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import { getTranslations } from "next-intl/server";
type Props = {
  param?: ComponentProductLive;
}

export default async function Content({ param }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>{param?.title}</div>
        <div className={styles.desc}>{param?.desc}</div>
        <div className={styles.imgs}>
          {
            param?.imgs?.map((item, index) => (
              <div key={index} className={styles.img}>
                <Image image={item} />
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}