import ContactTemplate from "@/modules/message/templates";
import requestApi from "@/lib/utils/request";
import { ContactDocument, Contact } from "@/types/gpl/graphql";
import { ResolvingMetadata, Metadata } from "next";
type Props = {
  params: {
    locale: string
  }
}
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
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

export default async function ContactPage() {
  const res = await requestApi({
    query: ContactDocument,
  });
  const params = res.data.contact as Contact;
  return <ContactTemplate params={params} />;
}