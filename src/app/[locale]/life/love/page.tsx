import LoveTemplate from "@/modules/life/templates/love";
import requestApi from "@/lib/utils/request";
import { LoveDocument, Love } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: LoveDocument })
  const service = res?.data?.love as Love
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

export default async function LoveRoute() {
  const res = await requestApi({ query: LoveDocument })
  const params = res?.data?.love as Love
  return <LoveTemplate params={params} />;
}
