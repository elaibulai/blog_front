import { Link } from "@/lib/i18n/navigation";
import styles from "./index.module.scss";
import { GlobalDocument } from "@/types/gpl/graphql";
import requestApi from "@/lib/utils/request";
import { getTranslations } from "next-intl/server"
export default async function Footer() {
  const res = await requestApi({ query: GlobalDocument });
  const copy = res?.data?.global?.footer;
  const site = res?.data?.global?.site;
  const t = await getTranslations();
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.inner}>
        <div className={styles.cta}>
          <div className={styles.ctaText}>
            <p className={styles.eyebrow}>{copy?.ctaEyebrow}</p>
            <Link className={styles.bigLink} href="/contact">
              <span>{copy?.cta}</span>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <p className={styles.ctaDesc}>{copy?.ctaDesc}</p>
          </div>
          <a className={styles.mail} href={`mailto:${site?.email}`}>
            {site?.email}
          </a>
        </div>

        <div className={styles.cols}>
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              <span className={styles.mark}>{site?.monogram}</span>
              <span className={styles.brandName}>{site?.name}</span>
            </div>
            <p className={styles.desc}>{copy?.desc}</p>
            <ul className={styles.socials}>
              {copy?.socials?.map((item) => (
                <li key={item?.label}>
                  <a href={item?.href || ""} target={item?.href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {item?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {copy?.links?.map((col) => (
            <div className={styles.col} key={col?.title || ""}>
              <p className={styles.colTitle}>{col?.title || ""}</p>
              <ul>
                {col?.items?.map((item) => (
                  <li key={item?.label || ""}>
                    {item?.href?.startsWith("http") || item?.href?.startsWith("mailto") ? (
                      <a href={item?.href || ""} target={item?.href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                        {item?.label || ""}
                      </a>
                    ) : (
                      <Link href={item?.href || ""}>{item?.label || ""}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p>
            © 2026 {site?.name || ""} · {copy?.rights || ""}
          </p>
          <p className={styles.built}>{copy?.built || ""}</p>
          <a href="#top" className={styles.top}>
            {t("common:backTop")}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
