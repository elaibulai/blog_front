"use client";
import { MenuItem, Menus } from "../../config/menu";
import styles from "./index.module.scss";
import { createPortal } from "react-dom";
import Menu from "./menu";
import Link from "next/link";

interface OverlayProps {
  open: () => void;
  menus: Menus;
}

export default function Overlay({ open, menus }: OverlayProps) {
  return createPortal(
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.close} onClick={open}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </div>
        </div>
        <div className={styles.nav}>
          <nav className={styles.nav}>
            {menus?.nav?.map((item) => (
              <Menu key={item.title} item={item} />
            ))}
          </nav>
        </div>
        <div className={styles.raq}>
          <Link href={menus?.raq?.href}>{menus?.raq?.title}</Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
