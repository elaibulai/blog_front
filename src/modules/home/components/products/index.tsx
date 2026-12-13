import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import Image from "@/modules/common/components/image";
import { Product, Maybe, ComponentHomeProducts } from "@/types/gpl/graphql";
type Props = {
  strapi?: Maybe<ComponentHomeProducts>;
  productList: Product[];
}
export default async function ProductOne({ strapi, productList }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>
          {strapi?.title || ""}
        </div>
        <div className={styles.desc}>
          {strapi?.desc}
        </div>
        <div className={styles.list}>
          {productList?.map((item, i) => (
            <Link href={`/product/${item?.slug}`} key={i} className={styles.item}>
              <div className={styles.trans}>
                <div className={styles.img}>
                  <Image image={item?.cover}></Image>
                </div>
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{item?.name || ""}</div>
                <div className={styles.highlight}>{item?.highlight || ""}</div>
              </div>

            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
