import styles from "./index.module.scss";
import type { Case } from "@/types/gpl/graphql";
import { getTranslations } from "next-intl/server";
type Props = {
  detail?: Case;
}

export default async function Content({ detail }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>{detail?.subtitle}</div>
        <div className={styles.desc}>{detail?.subDesc}</div>
      </div>
    </div>
  );
}