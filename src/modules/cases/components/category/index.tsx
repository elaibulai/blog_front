import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import type { CaseCategory } from "@/types/gpl/graphql";
import { getTranslations } from "next-intl/server";

type Props = {
  categories: CaseCategory[];
  category: string;
}

export default async function Category({ categories, category }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.list}>
          <Link href={`/cases`} className={`${styles.item} ${!category ? styles.active : ""}`}>
            {t("common:all")}
          </Link>
          {
            categories.map((item, index) => (
              <Link key={index} href={`/cases/${item?.slug}`} className={`${styles.item} ${category === item?.slug ? styles.active : ""}`}>
                {item.name}
              </Link>
            ))
          }
        </div>
      </div>
    </div>
  );
}