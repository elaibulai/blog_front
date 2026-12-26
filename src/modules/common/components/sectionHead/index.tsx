import { Link } from "@/lib/i18n/navigation";
import styles from "./index.module.scss";

type Props = {
  index: string;
  label: string;
  title: string;
  desc?: string;
  link?: { href: string; label: string };
};

export default function SectionHead({ index, label, title, desc, link }: Props) {
  return (
    <div className={styles.head}>
      <p className={styles.index}>
        <span>{index}</span>
        <i />
        {label}
      </p>
      <div className={styles.row}>
        <h2 className={styles.title}>{title}</h2>
        {link ? (
          <Link href={link.href} className={styles.link}>
            {link.label}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </Link>
        ) : null}
      </div>
      {desc ? <p className={styles.desc}>{desc}</p> : null}
    </div>
  );
}