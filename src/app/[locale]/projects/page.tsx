import ProjectsTemplate from "@/modules/projects/templates";
import requestApi from "@/lib/utils/request";
import { ProductCenterDocument, ProductCenter } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: ProductCenterDocument })
  const service = res?.data?.productCenter as ProductCenter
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

export default async function ProjectsPage() {
  return <ProjectsTemplate />;
}