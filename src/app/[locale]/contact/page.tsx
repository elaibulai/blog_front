import ContactTemplate from "@/modules/message/templates";
import requestApi from "@/lib/utils/request";
import { ContactDocument, Contact } from "@/types/gpl/graphql";
export const metadata = { title: "联系" };

export default async function ContactPage() {
  const res = await requestApi({
    query: ContactDocument,
  });
  const params = res.data.contact as Contact;
  return <ContactTemplate params={params} />;
}