import createMiddleware from "next-intl/middleware";
import {locales,localeCodes,defaultLocale} from "@/i18n/config"

export const i18nMiddleware = createMiddleware({
  locales: localeCodes,
  defaultLocale: defaultLocale,
  localePrefix: "always"
});