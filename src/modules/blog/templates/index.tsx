import type { ComponentSharedBanner, Blogs_ConnectionQuery, BlogCategory } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import type { Blog } from "@/types/gpl/graphql";

import { getTranslations } from "next-intl/server";
import Content from "@/modules/blog/components/content";
type Props = {
  banner?: ComponentSharedBanner;
  detail?: Blog;
  related?: Blog[];
  prev?: Blog;
  next?: Blog;
  breds?: { title: string; href: string }[];
}
export default async function BlogsTemplate({ banner, detail, related, prev, next, breds }: Props) {
  const t = await getTranslations();

  return (
    <>
      <section>
        <Banner param={banner} breds={breds} title={detail?.title || t("nav:blog")} />
      </section>
      <section>
        <Content detail={detail} related={related} prev={prev} next={next} />
      </section>
    </>
  );
}