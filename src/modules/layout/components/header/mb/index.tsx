
import Link from "next/link";
import styles from "./index.module.scss";
import { getMenus } from "../config/menu";
import Button from "./button";
import { getTranslations } from "next-intl/server";
import requestApi from "@/lib/utils/request";
import { GlobalDocument } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image"

export default async function Header() {
  const t = await getTranslations()
  const menus = await getMenus()
  const resGlobal = await requestApi({ query: GlobalDocument });
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image image={resGlobal?.data?.global?.logo} />
        </Link>
        <div className={styles.menu}>
          <Button menus={menus} />
        </div>
      </div>
    </header>
  );
}
