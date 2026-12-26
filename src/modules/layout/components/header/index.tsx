import NavBar from "./navBar";
import { GlobalDocument, Global } from "@/types/gpl/graphql";
import requestApi from "@/lib/utils/request";
import { getTranslations } from "next-intl/server"
export default async function Header() {
  const res = await requestApi({ query: GlobalDocument });
  const global = res.data?.global as Global;
  const t = await getTranslations();
  const dict = {
    brandSub: t("common:brandSub"),
    navLabel: t("common:navLabel"),
    menuOpen: t("common:menuOpen"),
    menuClose: t("common:menuClose"),
    contactMe: t("common:contact"),
    mail: t("common:mail"),
    home: t("nav:home"),
    about: t("nav:about"),
    projects: t("nav:projects"),
    life: t("nav:life"),
    contact: t("nav:contact"),
  }
  return <NavBar params={global} dict={dict} />;
}
