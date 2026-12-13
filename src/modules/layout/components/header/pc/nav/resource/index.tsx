"use client";

import styles from "./index.module.scss";
import { locales } from "@/lib/i18n/config";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { useState } from "react";
export default function Resource({ locale }: { locale: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [currentLocale, setCurrentLocale] = useState(locales?.find((item) => item.code === locale));
  return (
    <div
      className={`${styles.metaItem} ${styles.langItem}`}
      onMouseEnter={() => setOpen(!open)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className={styles.metaText}>{currentLocale?.name.toUpperCase()}</span>
      <span className={`${styles.metaArrow} ${open ? styles.open : ""}`}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </span>
      {
        open && (
          <ul className={styles.langDropdown}>
            {
              locales?.map((local) => (
                <li>
                  <Link
                    href={pathname}
                    locale={local?.code}
                    className={styles.langDropdownItem}
                    onClick={() => setCurrentLocale(local)}
                  >
                    {local?.name}
                  </Link>
                </li>
              ))
            }
          </ul>
        )
      }

    </div >
  );
}
