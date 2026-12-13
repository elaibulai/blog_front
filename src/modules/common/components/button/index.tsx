import Link from "next/link";
import styles from "./index.module.scss";

type Props = {
    href?: string;
    text?: string;
}
export default async function Button({ href, text }: Props) {
  
  return (
    <div>
      <Link href={href || "#"} className={styles.ctaBtn}>{text}</Link>
    </div>
  );
}