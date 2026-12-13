import requestApi from "@/lib/utils/request";
import { ContactDocument,GlobalDocument } from "@/types/gpl/graphql";
import type { Contact,ComponentGlobalCompany } from "@/types/gpl/graphql";
import Template from "@/modules/contact/templates/index";
import { ResolvingMetadata, Metadata } from "next";
import { getLocale } from "next-intl/server";
export async function generateMetadata(parent:ResolvingMetadata): Promise<Metadata> {
  const res = await requestApi({ query: ContactDocument })
  const service = res?.data?.contact as Contact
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
export default async function Blogs() {
  const locale = await getLocale();
    const res = await requestApi({ query: ContactDocument })
  const strapi = res?.data?.contact as Contact
  const global = await requestApi({ query: GlobalDocument })
  const company = global?.data?.global?.company as ComponentGlobalCompany
  return (
    <>
      <Template  strapi={strapi} company={company} locale={locale} />
    </>
  );
}