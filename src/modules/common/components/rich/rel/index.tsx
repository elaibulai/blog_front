// components/common/Quote/index.tsx
import type { Maybe, ComponentSharedRichRel } from "@/types/gpl/graphql";
// import BookIcon from "@components/icon/book.svg";

import styles from "./index.module.scss";

interface Props {
  param: Maybe<ComponentSharedRichRel> | undefined;
}

export default function Quote({ param }: Props) {
  return (
    <div className={styles.quoteContainer}>
      <div className={styles.body}>
        <blockquote cite="https://example.com/source">
          <div className={styles.titleBox}>
            <div className={styles.title}>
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
                <path d="M12 5v16" />
                <path d="M16 13h2" />
                <path d="M16 9h2" />
                <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                <path d="M6 13h2" />
                <path d="M6 9h2" />
              </svg>
            </div>
          </div>
          <p className={styles.text}>" {param?.body} "</p>
          <div className={styles.source}>{param?.author}</div>
          {/* <div className={styles.author}>
           Author
          </div> */}
        </blockquote>
      </div>
    </div>
  );
}
