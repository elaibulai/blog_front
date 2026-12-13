import type { ComponentSharedBanner, Case } from "@/types/gpl/graphql";
// import type { Case } from "@/types/gpl/graphql";
import Top from "@/modules/case/components/top";
import { getTranslations } from "next-intl/server";
import Specification from "@/modules/case/components/specification";
import Content from "@/modules/case/components/content";
import Others from "@/modules/case/components/others";
import Step from "@/modules/common/components/step";
type Props = {
  detail?: Case;
}
export default async function CaseTemplate({ detail }: Props) {
  const t = await getTranslations();
  const dict = {
    learnMore: t("common:learnMore"),
    contact: t("common:contact"),
    nav: t("nav:case"),
  }
  return (
    <>
      <section>
        <Top detail={detail} dict={dict} />
      </section>
      <section>
        <Specification detail={detail} />
      </section>
      <section>
        <Content detail={detail} />
      </section>
      <section>
        <Others detail={detail} />
      </section>
      <section>
        <Step />
      </section>
    </>
  );
}