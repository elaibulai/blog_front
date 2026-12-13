import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import type { Product } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import { getTranslations } from "next-intl/server";
type Props = {
  detail?: Product;
}

export default async function Content({ detail }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {
          detail?.intro?.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.img}>
                <Image image={item?.img} />
              </div>
              <div className={styles.info}>
                <h2 className={styles.title}>{item?.title}</h2>
                <p className={styles.desc}>{item?.desc}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}