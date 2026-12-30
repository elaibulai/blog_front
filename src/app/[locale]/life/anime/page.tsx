import AnimeTemplate from "@/modules/life/templates/anime";
import requestApi from "@/lib/utils/request";
import { AnimeDocument, Anime } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: AnimeDocument })
  const service = res?.data?.anime as Anime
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

export default async function AnimeRoute() {
  const res = await requestApi({ query: AnimeDocument })
  const params = res?.data?.anime as Anime
  return <AnimeTemplate params={params} />;
}
