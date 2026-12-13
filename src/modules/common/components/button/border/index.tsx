import styles from "./index.module.scss";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";

interface Props {
  isCor?: Boolean;
  text: string;
  link: string;
}

export default function buttonDownload({ isCor = false, text, link }: Props) {
  return (
    <Link className={`${styles.content} ${isCor ? styles.cor : ""}`} href={link}>
      <span>{text}</span>
    </Link>
  );
}
