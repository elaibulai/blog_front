import type { ComponentSharedBanner, Blogs_ConnectionQuery, BlogCategory } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import Category from "@/modules/blogs/components/category";
import BlogsList from "@/modules/blogs/components/list";
import { getTranslations } from "next-intl/server";
type Props = {
  blogList: Blogs_ConnectionQuery;
  banner?: ComponentSharedBanner;
  categories: BlogCategory[];
  category: string;
  title?: string;
  breds?: { title: string, href: string, noJump?: boolean }[];
}
export default async function BlogsTemplate({ blogList, banner, categories, category, title, breds }: Props) {
  const t = await getTranslations();

  return (
    <>
      <section>
        <Banner param={banner} breds={breds} title={title || t("nav:blog")} />
      </section>
      <section>
        <Category categories={categories} category={category} />
      </section>
      <section>
        <BlogsList blogList={blogList} category={category} />
      </section>
    </>
  );
}