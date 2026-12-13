import type { ComponentSharedBanner, Product } from "@/types/gpl/graphql";
import Banner from "@/modules/product/components/banner";
import Step from "@/modules/common/components/step";
import { getTranslations } from "next-intl/server";
import Content from "@/modules/product/components/content";
import Intro from "@/modules/product/components/intro";
import Live from "@/modules/product/components/live";
import System from "@/modules/product/components/system";
type Props = {
  banner?: ComponentSharedBanner;
  detail?: Product;
  related?: Product[];
  breds?: { title: string; href: string }[];
}
export default async function ProductTemplate({ banner, detail, related, breds }: Props) {
  const t = await getTranslations();
  return (
    <>
      <section id="banner">
        <Banner param={detail?.banner || undefined} />
      </section>
      <section>
        <Content detail={detail} related={related} />
      </section>
      <section>
        <Intro detail={detail} />
      </section>
      <section>
        <Live param={detail?.live || undefined} />
      </section>
      <section>
        <System param={detail?.system || undefined} />
      </section>
      <section>
        <Step />
      </section>
    </>
  );
}