import type { Maybe, BlogContentDynamicZone } from "@/types/gpl/graphql";
import Text from "./text";
import SingleImage from "./singleImage"
import Rel from "./rel"
import MultiImage from "./multiImage"
import ImageText from "./imageText"
import Table from "./table"
import FAQ from "./FAQ"

interface Props {
  rich?: Maybe<Maybe<BlogContentDynamicZone>[]>
}

export default async function rich({ rich }: Props) {
  return (
    <div>
      {rich?.map((block, index) => {
        if (block?.__typename === "ComponentSharedRichText") {
          return <Text key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichSingleImage") {
          return <SingleImage key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichRel") {
          return <Rel key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichMultiImage") {
          return <MultiImage key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichImageText") {
          return <ImageText key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichTable") {
          return <Table key={index} param={block} />;
        }

        if (block?.__typename === "ComponentSharedRichFaq") {
          return <FAQ key={index} param={block} />;
        }
      })}
    </div>
  );
}
