import styles from "./index.module.scss";
import { Maybe, ComponentVisualizerLife } from "@/types/gpl/graphql";
import Button from "@/modules/common/components/button/primary";
import { Link } from "@/lib/i18n/navigation";
import { getTranslations } from "next-intl/server";
type Props = {
  param?: Maybe<ComponentVisualizerLife>;
}

export default async function Life({ param }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.tip}>{param?.tip}</div>
          <div className={styles.title}>{param?.title}</div>
          <div className={styles.desc}>{param?.desc}</div>
        </div>
        <div className={styles.right}>
          <div className={styles.btn}>
            <Link href="/about">
              {t("common:order")}
              <svg className="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4962" width="200" height="200"><path d="M128 480h645.6L530.4 237.6 576 192l274.4 274.4L896 512l-45.6 45.6L576 832l-45.6-45.6L773.6 544H128v-64z" p-id="4963" fill="#ffffff"></path></svg>
            </Link>
          </div>
          <Link href="/contact" className={styles.info}>{t("common:question")}</Link>
        </div>
      </div>
    </div>
  );
}