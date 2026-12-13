import type { Maybe, ComponentSharedBanner, Cases_ConnectionQuery } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import Category from "@/modules/cases/components/category";
import CasesList from "@/modules/cases/components/list";
import { getTranslations } from "next-intl/server";
type Props = {
  caseList: Cases_ConnectionQuery;
  banner?: Maybe<ComponentSharedBanner>;
  title?: string;
  breds?: { title: string, href: string, noJump?: boolean }[];
}
export default async function CasesTemplate({ caseList, banner, title, breds }: Props) {
  const t = await getTranslations();

  return (
    <>
      <section>
        <Banner param={banner} breds={breds} title={title || t("nav:case")} />
      </section>
      <section>
        <CasesList caseList={caseList} />
      </section>
    </>
  );
}