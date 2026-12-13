export const locales = [
  {
    code: "zh",
    name: "中文",
    nativeName: "简体中文",
    icon: "CHN",
    enabled: true,
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    icon: "USA",
    enabled: true,
  },
] as const;


export const defaultLocale = "zh";

export const localeCodes = locales.map(
  item => item.code
);