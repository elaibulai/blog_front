import styles from "./index.module.scss";
import { Maybe, GlobalDocument } from "@/types/gpl/graphql";
import { getTranslations } from "next-intl/server";
import requestApi from "@/lib/utils/request";
import { getLocale } from "next-intl/server";
import Form from "@/modules/common/components/contact/form";
export default async function Contact() {
  const t = await getTranslations();
  const res = await requestApi({
    query: GlobalDocument,
  });
  const param = res?.data?.global?.contact
  const dict = {
    name: t("form:name"),
    phone: t("form:phone"),
    email: t("form:email"),
    message: t("form:message"),
    submit: t("common:submit"),
  }
  const locale = await getLocale();
  return (
<section className={styles.container} style={{background:`url(${param?.back?.url}) no-repeat center center / cover`}}>
      <div className={styles.content}>
          <div className={styles.left}>
            <div className={styles.head}>
              <span className={styles.subTitle}>{param?.topTitle}</span>
              <h2 className={styles.mainTitle}>
                {param?.leftTitle}
              </h2>
            </div>
            <ul className={styles.list}>
              {param?.list?.map((item, index) => (
                <li key={index} className={styles.item}>
                    <p>{item?.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.right}>
            <div className={styles.rightTitle}>{param?.rightTitle}</div>
          <div className={styles.rightdesc}>{param?.desc}</div>
          <Form dict={dict} locale={locale} />
          </div>
      </div>
    </section>
  );
}