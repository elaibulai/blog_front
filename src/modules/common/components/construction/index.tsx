import { Link } from "@/lib/i18n/navigation";
import styles from "./index.module.scss";

type Props = {
  code: string;
  title: string;
  desc: string;
  back: string;
};

export default function Construction({ code, title, desc, back }: Props) {
  return (
    <section className={styles.wrap}>
      <div className={styles.inner}>
        <p className={styles.code}>{code}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.desc}>{desc}</p>
        <Link href="/" className={styles.back}>
          {back}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}