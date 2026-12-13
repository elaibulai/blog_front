import styles from "./index.module.scss";
import type { Maybe, ComponentSharedRichImageText } from "@/types/gpl/graphql";
import SingleImage from "../singleImage";
import Text from "../text";

interface Props {
  param: Maybe<ComponentSharedRichImageText> | undefined;
}

export default function ImageText({ param }: Props) {
  const width = param?.image?.width ? `${param?.image?.width}%` : "100%";
  const maxWidth = param?.image?.maxWidth
    ? `${param?.image?.maxWidth}px`
    : "100%";
  return (
    <div className={styles.content}>
      <div className={styles.image} style={{ width, maxWidth }}>
        <img
          src={param?.image?.image?.url}
          alt={param?.image?.image?.alternativeText ?? ""}
        />
      </div>
      <div className={styles.text}>
        <Text param={param?.text} />
      </div>
    </div>
  );
}
