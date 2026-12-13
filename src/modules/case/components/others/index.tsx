import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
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
        <div className={styles.title}>{t("common:OtherForYou")}</div>
        <div className={styles.list}>
          {
            detail?.others?.map((item, index) => {
              return (
                <Link href={`/case/${item?.slug}`} className={styles.item} key={index}>
                  <div className={styles.trans}>
                    <div className={styles.img}>
                      <div className={styles.beImg}>
                        <Image image={item?.beImg} />
                      </div>
                      <div className={styles.afImg}>
                        <Image image={item?.afImg} />
                      </div>
                    </div>
                  </div>

                  <div className={styles.info}>
                    <div className={styles.title}>
                      {item?.title}
                    </div>
                    <div className={styles.desc}>
                      {item?.desc}
                    </div>
                  </div>

                </Link>
              );
            })
          }
        </div>
      </div>
    </div>
  );
}