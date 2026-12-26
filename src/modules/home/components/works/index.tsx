import { Link } from "@/lib/i18n/navigation";
import SectionHead from "@/modules/common/components/sectionHead";
import Reveal from "@/modules/common/components/reveal";
import Tilt from "@/modules/common/components/tilt";
import styles from "./index.module.scss";
import { ComponentHomeWork, Maybe } from "@/types/gpl/graphql";
import requestApi from "@/lib/utils/request";
import { ProductListDocument, Product } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
type Props = {
  params?: Maybe<ComponentHomeWork>;
}
export default async function Works({ params }: Props) {
  const res = await requestApi({
    query: ProductListDocument, variables: {
      pagination: {
        limit: 3
      },
    }
  })
  const works = res?.data?.products as Product[]
  return (
    <section className={styles.section} id="works">
      <div className={styles.inner}>
        <Reveal>
          <SectionHead
            index={params?.index || ""}
            label={params?.label || ""}
            title={params?.title || ""}
            desc={params?.desc || ""}
            link={{ href: "/projects", label: params?.all || "" }}
          />
        </Reveal>

        <div className={styles.grid}>
          {works.map((item, index) => (
            <Reveal key={item.slug} delay={index * 100}>
              <Tilt className={styles.tilt} strength={6}>
                <Link href={`/projects/${item.slug}`} className={styles.card}>
                  <div className={styles.thumb}>
                    <div>
                      <Image image={item.cover} />
                    </div>

                  </div>

                  <div className={styles.info}>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.desc}>{item.summary || ""}</p>

                    <div className={styles.foot}>
                      <ul className={styles.tags}>
                        {item.stack?.map((tag) => (
                          <li key={tag?.text || ""}>{tag?.text || ""}</li>
                        ))}
                      </ul>
                      <span className={styles.arrow} aria-hidden>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
