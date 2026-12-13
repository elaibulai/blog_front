import requestApi from "@/lib/utils/request";
import { CasesDocument } from "@/types/gpl/graphql";
import type { Case } from "@/types/gpl/graphql";
import Template from "@/modules/case/templates";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
interface Props {
  params: Promise<{ slug: string }>;
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;

  const result = await requestApi({ query: CasesDocument, variables: { filters: { slug: { eq: slug } } } });
  const service = result?.data?.cases[0] as Case;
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
export default async function Blogs({ params }: Props) {
  const t = await getTranslations();
  const { slug } = await params;

  const result = await requestApi({ query: CasesDocument, variables: { filters: { slug: { eq: slug } } } });
  const res = result?.data?.cases[0] as Case;

  return (
    <>
      <Template detail={res} />
    </>
  );
}