import styles from "./index.module.scss";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/border";
import Page from "@/modules/common/components/page";
import { getFormatter } from "next-intl/server";
import type { Cases_ConnectionQuery } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import { getTranslations } from "next-intl/server";


interface Props {
  caseList?: Cases_ConnectionQuery;
  category?: string;
}


// ✅ 将组件改为 async 函数
export default async function CasesList({ caseList, category }: Props) {

  const formats = await getFormatter();
  const t = await getTranslations();
  return (
    <>
      <div className={styles.content}>
        <div className={styles.center}>
          <div className={styles.list}>
            {caseList?.cases_connection?.nodes?.map((item, index) => {

              return (
                <div key={index} className={styles.item}>
                  <div className={styles.img}>
                    <div className={styles.beImg}>
                      <Image image={item?.beImg} />
                    </div>
                    <div className={styles.afImg}>
                      <Image image={item?.afImg} />
                    </div>
                  </div>
                  <div className={styles.title}>
                    {item?.title}
                  </div>
                  <div className={styles.desc}>
                    {item?.desc}
                  </div>
                  <div className={styles.btn}>
                    <Button text={t("common:learnMore")} link={`/case/${item?.slug}`} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.page}>
            <Page url="/cases" param={caseList?.cases_connection?.pageInfo} />
          </div>
        </div>
      </div>
    </>
  );
}