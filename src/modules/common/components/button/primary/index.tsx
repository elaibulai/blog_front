import styles from "./index.module.scss";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import clx from "clsx"
import { Maybe } from "@/types/gpl/graphql";

interface Props {
  isCor?: Boolean;
  text?: Maybe<String>;
  link?: Maybe<String>;
}

export default function buttonDownload({ isCor = false, text, link }: Props) {
  return (
    <Link className={clx(styles.content, { 'cor': isCor })} href={link || ""}  >
      <span>{text}</span>
    </Link>
  );
}
