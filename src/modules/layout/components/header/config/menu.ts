import { getTranslations } from "next-intl/server";

export interface MenuItem {
  title: string;
  href: string;
  children?: MenuItem[];
}

export interface Menus {
  contact: MenuItem;
  raq: MenuItem;
  nav: MenuItem[];
}

export async function getMenus(): Promise<Menus> {
  const t = await getTranslations();
 
  
  return {
    contact: {
      title: t("nav:contact"),
      href: "/contact",
    },
    raq: {
      title: t("nav:service"),
      href: "/service",
    },
    nav: [
      {
        title: t("nav:home"),
        href: "/",
      },
      // {
      //   title: t("nav:about"),
      //   href: "/about",
      // },
      {
        title: t("nav:products"),
        href: "/products",
      },
      {
        title: t("nav:visualizer"),
        href: "/visualizer",
      },
      {
        title: t("nav:case"),
        href: "/cases",
      }
    ],
  };
}
