import { notFound } from "next/navigation";
import ProjectDetailTemplate from "@/modules/projects/templates/detail";
import requestApi from "@/lib/utils/request";
import { ProductDetailDocument, Product } from "@/types/gpl/graphql";
interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await requestApi({
    query: ProductDetailDocument,
    variables: {
      filters: {
        slug: {
          eq: slug,
        }
      }
    },
  });
  const project = product?.data?.products?.[0] as Product;
  return {
    title: project?.seo?.title,
    description: project?.seo?.description,
    openGraph: {
      images: [
        {
          url: project?.seo?.social?.url || ""
        }
      ]
    }
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  return <ProjectDetailTemplate slug={slug} />;
}
