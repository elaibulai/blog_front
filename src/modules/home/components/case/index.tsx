import styles from "./index.module.scss";
import type { Maybe, ComponentHomeCase } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import Image from "@/modules/common/components/image";
type Props = {
  param?: Maybe<ComponentHomeCase>;
}

export default async function Case({ param }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>{param?.title}</div>
        <div className={styles.desc}>{param?.desc}</div>
        <div className={styles.list}>
          {
            param?.cases?.map((item, index) => (
              <Link href={`/case/${item?.slug}`} key={index} className={styles.item}>
                <div className={styles.img}>
                  <Image image={item?.afImg}></Image>
                </div>
                <div className={styles.title}>{item?.title}</div>
              </Link>
            ))
          }
        </div>
      </div>
    </div>
  );
}