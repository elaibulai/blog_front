import type { Visualizer, Product } from "@/types/gpl/graphql";
import Content from "@/modules/visualizer/components/content";
import { getTranslations } from "next-intl/server";
import Life from "@/modules/visualizer/components/life";

type Props = {
  strapi: Visualizer;
  productList: Product[];
}
export default async function VisualizerTemplate({ strapi, productList }: Props) {
  const t = await getTranslations();
  const dict = {
    place: t("common:place"),
    compare: t("common:compare")
  }
  return (
    <>
      <section>
        <Content param={strapi} productList={productList} dict={dict} />
      </section>
      <section>
        <Life param={strapi?.life} />
      </section>
    </>
  );
}