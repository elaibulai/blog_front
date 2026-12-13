import type { Product, ProductCategory } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import Category from "@/modules/products/components/category";
import ProductsList from "@/modules/products/components/productList";
import { getTranslations } from "next-intl/server";
type Props = {
  strapi?: ProductCategory;
  products: Product[];
  title?: string;
  breds?: { title: string, href: string }[];
  url?: string;
}
export default async function ProductsTemplate({ strapi, products, title, breds, url }: Props) {
  const t = await getTranslations();
  const dict = {
    relatedProduct: t("common:relatedProduct"),
  }
  return (
    <>
      <section>
        <Banner param={strapi?.banner || undefined} breds={breds} title={title || t("nav:product")} />
      </section>
      <section>
        <ProductsList products={products} strapi={strapi} url={url} />
      </section>
    </>
  );
}