"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./index.module.scss";

type MenuItem = {
  title: string;
  href: string;
  children?: MenuItem[];
};

export default function Menu({ item }: { item: MenuItem }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!item.children?.length;

  // 有子菜单：整行可点展开，但文字单独跳转
  // 没子菜单：整行就是链接
  if (!hasChildren) {
    return (
      <div className={styles.item}>
        <div className={styles.link}>
          <Link href={item.href} className={styles.text}>
            {item.title}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.item}>
      <div
        className={styles.link}
        onClick={() => setExpanded((v) => !v)}
        role="button"
        aria-expanded={expanded}
      >
        <Link
          href={item.href}
          className={styles.text}
          onClick={(e) => e.stopPropagation()}  // ← 防止冒泡触发展开
        >
          {item.title}
        </Link>
        <span className={`${styles.arrow} ${expanded ? styles.arrowOpen : ""}`}>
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
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>

      <div className={`${styles.dropdown} ${expanded ? styles.open : ""}`}>
        <div className={styles.inner}>
          {item.children!.map((child) => (
            <Menu key={child.href} item={child} />
          ))}
        </div>
      </div>
    </div>
  );
}