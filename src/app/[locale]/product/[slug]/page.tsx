import requestApi from "@/lib/utils/request";
import { ProductsDocument } from "@/types/gpl/graphql";
import type { Product } from "@/types/gpl/graphql";
import Template from "@/modules/product/templates";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
interface Props {
  params: Promise<{ slug: string }>;
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;

  const result = await requestApi({ query: ProductsDocument, variables: { filters: { slug: { eq: slug } } } });
  const service = result?.data?.products[0] as Product;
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
export default async function Blogs({ params }: Props) {
  const t = await getTranslations();
  const { slug } = await params;

  const result = await requestApi({ query: ProductsDocument, variables: { filters: { slug: { eq: slug } } } });
  const res = result?.data?.products[0] as Product;

  return (
    <>
      <Template detail={res} />
    </>
  );
}