import { Link } from "@/lib/i18n/navigation";
import styles from "./index.module.scss";
import Menu from "./menu";
import ScrollWatcher from "./scrollWatcher";
import Locale from "@/modules/common/components/locale"
import { getMenus } from "../../config/menu";
import ImageAs from "@/modules/common/components/image";
import requestApi from "@/lib/utils/request";
import { GlobalDocument, ResourcesDocument } from "@/types/gpl/graphql";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
export default async function Header() {
  const menus = await getMenus();
  const resGlobal = await requestApi({ query: GlobalDocument });
  const locale = await getLocale();
  const t = await getTranslations();
  const resourceList = await requestApi({ query: ResourcesDocument, variables: { pagination: { limit: 100 } } });
  const resources = resourceList?.data?.resources
  return (
    <>
      <ScrollWatcher
        targetSelector={`.${styles.header}`}
        threshold={480}
        className="solid"
      />
      <div className={styles.top}>
        {/* <Resource></Resource> */}
        <Link href="/about">{t("nav:about")}</Link>
        {/* <Locale locale={locale} /> */}
      </div>
      <header className={styles.header}>
        <div className={styles.container}>

          <nav className={styles.nav}>
            {menus?.nav?.slice(0, 2).map((item) => (
              <Menu key={item.title} item={item} />
            ))}
          </nav>
          <Link href="/" className={styles.logo}>
            <ImageAs image={resGlobal?.data?.global?.logo} />
          </Link>
          <nav className={styles.nav}>
            {menus?.nav?.slice(2, menus?.nav?.length).map((item) => (
              <Menu key={item.title} item={item} />
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
