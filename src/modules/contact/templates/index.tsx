import type { ComponentSharedBanner, Blogs_ConnectionQuery, BlogCategory } from "@/types/gpl/graphql";
import Banner from "@/modules/common/components/banner";
import type { Contact, ComponentGlobalCompany } from "@/types/gpl/graphql";

import { getTranslations } from "next-intl/server";
import Content from "@/modules/contact/components/content";
type Props = {
  strapi?: Contact;
  company?: ComponentGlobalCompany;
  locale?: string;
}
export default async function BlogsTemplate({ strapi, company, locale }: Props) {
  const t = await getTranslations();
  const dict = {
    name: t("common:name"),
    phone: t("common:phone"),
    email: t("common:email"),
    subject: t("common:subject"),
    message: t("common:message"),
    contactFormName: t("contact:form:name"),
    contactFormPhone: t("contact:form:phone"),
    contactFormEmail: t("contact:form:email"),
    contactFormSubject: t("contact:form:subject"),
    contactFormMessage: t("contact:form:message"),
    contactFormSubmit: t("contact:form:submit"),
    empty: t("contact:form:empty"),
    error: t("contact:form:error"),
    success: t("contact:form:success"),
  };
  return (
    <>
      <section>
        <Banner param={strapi?.banner} title={t("nav:contact")} />
      </section>
      <section>
        <Content strapi={strapi} company={company} dict={dict} locale={locale} />
      </section>
    </>
  );
}