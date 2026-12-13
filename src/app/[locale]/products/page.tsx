import requestApi from "@/lib/utils/request";
import { ProductCenterDocument, ProductsDocument } from "@/types/gpl/graphql";
import type { ProductCenter, Product } from "@/types/gpl/graphql";
import Template from "@/modules/products/templates/index";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
export async function generateMetadata(parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: ProductCenterDocument })
  const service = res?.data?.productCenter as ProductCenter
  return {
    title: service?.seo?.title,
    description: service?.seo?.description,
    openGraph: {
      images: [
        {
          url: service?.seo?.social?.url || ""
        }
      ]
    }
  }
}
export default async function Products() {
  const t = await getTranslations();

  const page = await requestApi({ query: ProductCenterDocument });
  const strapi = page?.data?.productCenter as ProductCenter;
  const products = await requestApi({ query: ProductsDocument, variables: { pagination: { limit: 100 } } });
  const productList = products?.data?.products as Product[];
  return (
    <>
      <Template strapi={strapi} productList={productList} />
    </>
  );
}