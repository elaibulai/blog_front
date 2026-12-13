import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import Top from "@/modules/product/components/top";
import type { Product } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/primary";
import { getTranslations } from "next-intl/server";
import Rich from "@/modules/common/components/rich";
import Title from "@/modules/common/components/title";
type Props = {
  detail?: Product;
  related?: Product[];
}

export default async function Content({ detail, related }: Props) {
  const t = await getTranslations();
  const dict = {
    learnMore: t("common:learnMore"),
    contact: t("common:contact"),
  }
  return (
    <div id="content" className={styles.container}>
      <div className={styles.content}>
      </div>
    </div>
  );
}