import type { Home, Product } from "@/types/gpl/graphql";
import Banner from "@/modules/home/components/banner";
import { getTranslations } from "next-intl/server";
import Step from "@/modules/common/components/step";
import About from "@/modules/home/components/about";
import Products from "@/modules/home/components/products";
import Deck from "@/modules/home/components/deck";
import Case from "@/modules/home/components/case";
type Props = {
  strapi: Home;
  productList: Product[];
}
export default async function HomeTemplate({ strapi, productList }: Props) {
  const t = await getTranslations();
  const discover = t("common:discover");
  return (
    <>
      <section>
        <Banner param={strapi?.banner} />
      </section>
      <section>
        <Deck param={strapi?.deck} />
      </section>
      <section>
        <Products strapi={strapi?.products} productList={productList} />
      </section>
      <section>
        <About param={strapi?.about} discover={discover} />
      </section>
      <section>
        <Case param={strapi?.case} />
      </section>
      <section>
        <Step />
      </section>
    </>
  );
}