import requestApi from "@/lib/utils/request";
import { BlogsDocument } from "@/types/gpl/graphql";
import type { Blog } from "@/types/gpl/graphql";
import Template from "@/modules/blog/templates";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
interface Props {
  params: Promise<{ slug: string }>;
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;

  const result = await requestApi({ query: BlogsDocument, variables: { filters: { slug: { eq: slug } } } });
  const service = result?.data?.blogs[0] as Blog;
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

  const result = await requestApi({ query: BlogsDocument, variables: { filters: { slug: { eq: slug } } } });
  const res = result?.data?.blogs[0] as Blog;

  const relatedList = await requestApi({ query: BlogsDocument, variables: { sort: ["publishTime:desc"], pagination: { limit: 4 } } });
  const related = relatedList?.data?.blogs || [];

  const prevRes = await requestApi({ query: BlogsDocument, variables: { sort: ["publishTime:desc"], filters: { publishTime: { lt: res?.publishTime } }, pagination: { limit: 1 } } });
  const prev = prevRes?.data?.blogs?.[0];

  const nextRes = await requestApi({ query: BlogsDocument, variables: { filters: { publishTime: { gt: res?.publishTime } }, pagination: { limit: 1 } } });
  const next = nextRes?.data?.blogs?.[0];

  const breds = [
    {
      title: t("nav:blog"),
      href: `/blogs`,
    }, {
      title: res?.category?.name || "",
      href: `/blogs/${res?.category?.slug}`,
    }
  ]
  return (
    <>
      <Template banner={res?.banner || undefined} detail={res} related={related} prev={prev} next={next} breds={breds} />
    </>
  );
}