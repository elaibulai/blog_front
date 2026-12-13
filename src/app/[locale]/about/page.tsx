import requestApi from "@/lib/utils/request";
import { AboutDocument } from "@/types/gpl/graphql";
import type { About } from "@/types/gpl/graphql";
import Template from "@/modules/about/templates/index";
import { ResolvingMetadata, Metadata } from "next";
export async function generateMetadata(parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: AboutDocument })
  const service = res?.data?.about as About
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
export default async function About() {
  const res = await requestApi({ query: AboutDocument })
  const strapi = res?.data?.about as About
  return (

    <>
      <Template strapi={strapi} />
    </>
  );
}