// components/common/RichImgList/index.tsx
import type { Maybe, ComponentSharedRichMultiImage } from "@/types/gpl/graphql";

import styles from "./index.module.scss";

interface Props {
  param: Maybe<ComponentSharedRichMultiImage> | undefined;
}

export default function RichImgList({ param }: Props) {
  const width = param?.width ? `${param?.width}%` : "100%";
  const maxWidth = param?.maxWidth ? `${param?.maxWidth}px` : "100%";
  const containerMaxWidth = param?.containerMaxWidth
    ? `${param?.containerMaxWidth}px`
    : "100%";

  return (
    <div className={styles.mediaContainer}>
      <div
        className={styles.centerBox}
        style={{ width, maxWidth: containerMaxWidth }}
      >
        <div
          className={styles.imgList}
          style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${maxWidth}, 1fr))` }}
        >
          {param?.list?.map((item, index) => (
            <div className={styles.imgItem} key={index}>
              <div className={styles.imgBox}>
                <img src={item?.img?.url} alt={item?.title ?? ""} />
              </div>
              <div className={styles.title}>{item?.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}