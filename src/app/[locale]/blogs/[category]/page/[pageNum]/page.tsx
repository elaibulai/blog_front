import requestApi from "@/lib/utils/request";
import { Blogs_ConnectionDocument, BlogCenterDocument, BlogCategoriesDocument } from "@/types/gpl/graphql";
import type { BlogCenter, BlogCategory } from "@/types/gpl/graphql";
import Template from "@/modules/blogs/templates/index";
import { ResolvingMetadata, Metadata } from "next";
interface Props {
  params: Promise<{ category: string, pageNum: string }>;
}
import { getTranslations } from "next-intl/server";
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { category, pageNum } = await params;
  const res = await requestApi({ query: BlogCategoriesDocument, variables: { filters: { slug: { eq: category } } } });
  const service = res?.data?.blogCategories?.[0];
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

  const result = await requestApi({ query: Blogs_ConnectionDocument, variables: { sort: ["publishTime:desc"], filters: { category: { slug: { eq: category } } }, pagination: { page: pageNumber, pageSize: 6 } } });
  const blogList = result?.data;

  const page = await requestApi({ query: BlogCenterDocument });
  const pageRes = page?.data?.blogCenter as BlogCenter;

  const cate = await requestApi({ query: BlogCategoriesDocument });
  const categories = cate?.data?.blogCategories as BlogCategory[];

  const currentCategoryRes = await requestApi({ query: BlogCategoriesDocument, variables: { filters: { slug: { eq: category } } } });
  const currentCategory = currentCategoryRes?.data?.blogCategories?.[0];

  const breds = [{
    title: currentCategory?.name || "",
    noJump: true
  }
  ]
  return (
    <>
      <Template blogList={blogList} banner={currentCategory?.banner || undefined} categories={categories} category={category} breds={breds} />
    </>
  );
}