import styles from "./index.module.scss";
import type { Maybe, ComponentAboutService } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/primary";
import { getTranslations } from "next-intl/server";
import Title from "@/modules/common/components/title";
type Props = {
  param?: Maybe<ComponentAboutService>;
}

export default async function Service({ param }: Props) {
  const t = await getTranslations();
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.img}>
            <Image image={param?.img} />
          </div>
        </div>
        <div className={styles.text}>
          <Title title={param?.title || ""} />
          <div className={styles.desc}>{param?.desc}</div>
          <div className={styles.btn}>
            <Button text={t("common:contactUs")} link='/contact' />
          </div>
        </div>
      </div>
    </div>
  );
}