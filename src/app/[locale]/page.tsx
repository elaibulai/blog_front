import Template from "@/modules/home/templates/index";
import requestApi from "@/lib/utils/request";
import { HomeDocument, Home } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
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

export default async function HomePage() {
  const res = await requestApi({ query: HomeDocument })
  const home = res?.data?.home as Home
  return <Template params={home} />;
}