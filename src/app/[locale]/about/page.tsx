import ProfileTemplate from "@/modules/profile/templates";
import requestApi from "@/lib/utils/request";
import { AboutDocument, About } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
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

export default async function AboutPage() {
  const res = await requestApi({ query: AboutDocument })
  const params = res?.data?.about as About
  return <ProfileTemplate params={params} />;
}