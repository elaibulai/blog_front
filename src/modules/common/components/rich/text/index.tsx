import styles from "./index.module.scss"
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

import type { Maybe, ComponentSharedRichText } from "@/types/gpl/graphql"

interface Props {
  param?: Maybe<ComponentSharedRichText>
}

export default async function rich({ param }: Props) {

  return (
    <div className={styles.rich}>
      <BlocksRenderer content={param?.Text as any} />
    </div>
  );
}
