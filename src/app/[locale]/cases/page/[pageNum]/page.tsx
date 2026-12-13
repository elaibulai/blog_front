import requestApi from "@/lib/utils/request";
import { Cases_ConnectionDocument, CaseCenterDocument } from "@/types/gpl/graphql";
import type { CaseCenter } from "@/types/gpl/graphql";
import Template from "@/modules/cases/templates/index";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
interface Props {
  params: Promise<{ pageNum: string }>;
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: CaseCenterDocument })
  const service = res?.data?.caseCenter as CaseCenter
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
  const { pageNum } = await params;
  const pageNumber = Number(pageNum) || 1;

  const result = await requestApi({ query: Cases_ConnectionDocument, variables: { sort: ["publishedAt:desc"], pagination: { page: pageNumber, pageSize: 4 } } });
  const caseList = result?.data;

  const page = await requestApi({ query: CaseCenterDocument });
  const pageRes = page?.data?.caseCenter as CaseCenter;
  return (
    <>
      <Template caseList={caseList} banner={pageRes?.banner || undefined} />
    </>
  );
}