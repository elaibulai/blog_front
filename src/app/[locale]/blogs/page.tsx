import requestApi from "@/lib/utils/request";
import { Blogs_ConnectionDocument, BlogCenterDocument, BlogCategoriesDocument } from "@/types/gpl/graphql";
import type { BlogCenter, BlogCategory } from "@/types/gpl/graphql";
import Template from "@/modules/blogs/templates/index";
import { ResolvingMetadata, Metadata } from "next";
import { getTranslations } from "next-intl/server";
interface Props {
  params: Promise<{ category: string, pageNum: string }>;
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: BlogCenterDocument })
  const service = res?.data?.blogCenter as BlogCenter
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
  const { category, pageNum } = await params;
  const pageNumber = Number(pageNum) || 1;

  const result = await requestApi({ query: Blogs_ConnectionDocument, variables: { sort: ["publishTime:desc"], pagination: { page: pageNumber, pageSize: 6 } } });
  const blogList = result?.data;

  const page = await requestApi({ query: BlogCenterDocument });
  const pageRes = page?.data?.blogCenter as BlogCenter;

  const cate = await requestApi({ query: BlogCategoriesDocument });
  const categories = cate?.data?.blogCategories as BlogCategory[];
  const breds = [
    {
      title: t("nav:blog"),
      href: "/blogs",
      noJump: true
    }
  ]
  return (
    <>
      <Template breds={breds} blogList={blogList} banner={pageRes?.banner || undefined} categories={categories} category={category} title={t("nav:blog")} />
    </>
  );
}