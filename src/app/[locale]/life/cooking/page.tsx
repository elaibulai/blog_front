import CookingTemplate from "@/modules/life/templates/cooking";
import requestApi from "@/lib/utils/request";
import { CookDocument, Cook } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: CookDocument })
  const service = res?.data?.cook as Cook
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

export default async function CookingRoute() {
  const res = await requestApi({ query: CookDocument })
  const params = res?.data?.cook as Cook
  return <CookingTemplate params={params} />;
}
