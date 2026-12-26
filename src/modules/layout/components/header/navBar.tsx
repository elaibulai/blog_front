"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, usePathname } from "@/lib/i18n/navigation";
import styles from "./index.module.scss";
import { Global, Maybe } from "@/types/gpl/graphql";


type Props = {
  params?: Maybe<Global>;
  dict?: Record<string, string>;
};

export default function NavBar({ params, dict }: Props) {
  const copy = {
    // brand: "林一舟",
    // brandSub: "个人主页",
    // monogram: "L",
    // navLabel: "主导航",
    // menuOpen: "打开菜单",
    // menuClose: "关闭菜单",
    // contact: "联系我",
    // mail: "写邮件给我",
    // email: "hello@yizhou.design",
    nav: [
      { key: "home", href: "/", label: dict?.home },
      { key: "about", href: "/about", label: dict?.about },
      { key: "projects", href: "/projects", label: dict?.projects },
      { key: "life", href: "/life", label: dict?.life },
      { key: "contact", href: "/contact", label: dict?.contact },
    ],
  };
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const overlay = (
    <div className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`} aria-hidden={!open}>
      <div className={styles.overlayTop}>
        <span className={styles.overlayBrand}>{params?.site?.name}</span>
        <button
          type="button"
          className={styles.close}
          onClick={() => setOpen(false)}
          aria-label={dict?.menuClose}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className={styles.overlayNav}>
        {copy.nav.map((item, index) => (
          <Link
            key={item.key}
            href={item.href}
            className={styles.overlayLink}
            style={{ transitionDelay: `${80 + index * 60}ms` }}
          >
            <span className={styles.overlayIndex}>0{index + 1}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className={styles.overlayFoot}>
        <a href={`mailto:${params?.site?.email}`}>{dict?.mail}</a>
      </div>
    </div>
  );

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label={params?.site?.name || ""}>
            <span className={styles.mark}>{params?.site?.monogram}</span>
            <span className={styles.brandText}>
              <strong>{params?.site?.name}</strong>
              <em>{dict?.brandSub}</em>
            </span>
          </Link>

          <nav className={styles.nav} aria-label={dict?.navLabel}>
            {copy.nav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`${styles.link} ${isActive(item.href) ? styles.active : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link className={styles.contact} href="/contact">
              {dict?.contactMe}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>

            <button
              type="button"
              className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
              onClick={() => setOpen(true)}
              aria-label={dict?.menuOpen}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {mounted ? createPortal(overlay, document.body) : null}
    </>
  );
}
