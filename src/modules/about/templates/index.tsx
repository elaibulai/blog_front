import type { About } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import Content from "@/modules/about/components/content";
import { getTranslations } from "next-intl/server";
import Step from "@/modules/common/components/step";
type Props = {
  strapi: About;
}
export default async function AboutTemplate({ strapi }: Props) {
  const t = await getTranslations();
  return (
    <>
      <section>
        <Banner title={t("nav:about")} param={strapi?.banner} />
      </section>
      <section>
        <Content param={strapi?.content} />
      </section>
      <section>
        <Step />
      </section>
    </>
  );
}