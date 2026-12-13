import styles from "./index.module.scss";
import Button from "@/modules/common/components/button/primary";
import type { Product } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import ProductItem from "@/modules/products/components/productItem";
import { getTranslations } from "next-intl/server";

interface Props {
  productList?: Product[];
}

export default async function ProductsList({ productList }: Props) {
  const t = await getTranslations();
  return (
    <>
      <div className={styles.container}>
        <div className={styles.center}>
          {
            productList?.map((item, index) => (
              <div className={styles.item} key={index}>
                <div className={styles.left}>
                  <ProductItem param={item} />
                </div>
                <div className={styles.right}>
                  <div className={styles.title}>{item?.name}</div>
                  <div className={styles.desc}>{item?.desc}</div>
                  <div className={styles.btn}>
                    <div className={styles.btnItem}><Button text={t("common:ShowDetail")} link="/visualizer" /></div>
                    <div className={styles.btnItem}><Button isCor={true} text={t("common:BuyNow")} link="/visualizer" /></div>
                  </div>
                </div>

              </div>
            ))
          }
        </div>
      </div>
    </>
  );
}