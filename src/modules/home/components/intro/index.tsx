import { Link } from "@/lib/i18n/navigation";
import SectionHead from "@/modules/common/components/sectionHead";
import Reveal from "@/modules/common/components/reveal";
import styles from "./index.module.scss";
import { ComponentHomeIntro, Maybe } from "@/types/gpl/graphql";

type Props = {
  params?: Maybe<ComponentHomeIntro>;
}
export default function Intro({ params }: Props) {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <Reveal>
          <SectionHead
            index={params?.index || ""}
            label={params?.label || ""}
            title={params?.title || ""}
            desc={params?.desc || ""}
            link={{ href: "/about", label: params?.more || "" }}
          />
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.leadWrap} delay={80}>
            <p className={styles.lead}>{params?.lead}</p>

            <dl className={styles.facts}>
              {params?.facts?.map((fact) => (
                <div key={fact?.label || ""}>
                  <dt>{fact?.label || ""}</dt>
                  <dd>{fact?.value || ""}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className={styles.side} delay={180}>
            <div className={styles.panel}>
              <p className={styles.panelTitle}>{params?.currentlyTitle}</p>
              <ol className={styles.todo}>
                {params?.currently?.map((item, index) => (
                  <li key={item?.text || ""}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item?.text || ""}
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.skills}>
              <p className={styles.panelTitle}>{params?.skillsTitle}</p>
              <ul className={styles.chips}>
                {params?.skills?.map((skill) => (
                  <li key={skill?.text || ""}>{skill?.text || ""}</li>
                ))}
              </ul>
              <Link href="/about" className={styles.moreLink}>
                {params?.more}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
