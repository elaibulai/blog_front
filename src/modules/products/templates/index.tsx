import type { ProductCenter, Product } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import ProductsList from "@/modules/products/components/list";
import { getTranslations } from "next-intl/server";
type Props = {
  strapi?: ProductCenter;
  title?: string;
  productList?: Product[];
}
export default async function ProductsTemplate({ strapi, title, productList }: Props) {
  const t = await getTranslations();

  return (
    <>
      <section>
        <Banner param={strapi?.banner || undefined} title={title || t("nav:product")} />
      </section>
      <section>
        <ProductsList productList={productList} />
      </section>
    </>
  );
}