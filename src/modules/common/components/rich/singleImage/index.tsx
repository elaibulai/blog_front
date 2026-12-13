// components/common/Image/index.tsx
import type { Maybe, ComponentSharedRichSingleImage } from "@/types/gpl/graphql";

import styles from "./index.module.scss";

interface Props {
  param: Maybe<ComponentSharedRichSingleImage> | undefined;
}

export default function RelImage({ param }: Props) {
  const width = param?.width ? `${param?.width}%` : "100%";
  const maxWidth = param?.maxWidth ? `${param?.maxWidth}px` : "100%";

  return (
    <div className={styles.mediaContainer}>
      <div
        className={styles.imageBox}
        style={{ width, maxWidth }}
      >
        <img
          src={param?.image?.url}
          alt={param?.image?.alternativeText ?? ""}
        />
      </div>
    </div>
  );
}