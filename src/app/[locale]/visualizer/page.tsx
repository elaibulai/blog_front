import requestApi from "@/lib/utils/request";
import { VisualizerDocument, ProductsDocument } from "@/types/gpl/graphql";
import type { Visualizer, Product } from "@/types/gpl/graphql";
import Template from "@/modules/visualizer/templates/index";
import { ResolvingMetadata, Metadata } from "next";
export async function generateMetadata(parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: VisualizerDocument })
  const service = res?.data?.visualizer as Visualizer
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
export default async function Visualizer() {
  const res = await requestApi({ query: VisualizerDocument })
  const strapi = res?.data?.visualizer as Visualizer
  const products = await requestApi({ query: ProductsDocument, variables: { pagination: { limit: 100 } } });
  const productList = products?.data?.products as Product[];
  return (

    <>
      <Template strapi={strapi} productList={productList} />
    </>
  );
}