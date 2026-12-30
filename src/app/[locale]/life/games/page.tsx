import GamesTemplate from "@/modules/life/templates/games";
import requestApi from "@/lib/utils/request";
import { GameDocument, Game } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: GameDocument })
  const service = res?.data?.game as Game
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

export default async function GamesRoute() {
  const res = await requestApi({ query: GameDocument })
  const params = res?.data?.game as Game
  return <GamesTemplate params={params} />;
}
