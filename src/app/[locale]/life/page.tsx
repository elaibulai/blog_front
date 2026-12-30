import LifeTemplate from "@/modules/life/templates";
import requestApi from "@/lib/utils/request";
import { LifeDocument, Life } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: LifeDocument })
  const service = res?.data?.life as Life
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

export default async function LifePage() {
  const res = await requestApi({ query: LifeDocument })
  const params = res?.data?.life as Life
  return <LifeTemplate params={params} />;
}