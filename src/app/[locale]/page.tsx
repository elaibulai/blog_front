import requestApi from "@/lib/utils/request";
import { HomeDocument, ProductsDocument } from "@/types/gpl/graphql";
import type { Home, Product } from "@/types/gpl/graphql";
import Template from "@/modules/home/templates/index";
import { ResolvingMetadata, Metadata } from "next";
export async function generateMetadata(parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: HomeDocument })
  const service = res?.data?.home as Home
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
export default async function Home() {
  const res = await requestApi({ query: HomeDocument })
  const strapi = res?.data?.home as Home
  const products = await requestApi({ query: ProductsDocument, variables: { pagination: { limit: 100 } } });
  const productList = products?.data?.products as Product[];
  return (

    <>
      <Template strapi={strapi} productList={productList} />
    </>
  );
}