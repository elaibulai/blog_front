import Hero from "../components/hero";
import Intro from "../components/intro";
import Works from "../components/works";
import Life from "../components/life";
import styles from "./index.module.scss";
import requestApi from "@/lib/utils/request";
import { HomeDocument, Home } from "@/types/gpl/graphql";

export default async function HomeTemplate() {
  const res = await requestApi({ query: HomeDocument })
  const home = res?.data?.home as Home
  return (
    <main className={styles.page}>
      <Hero params={home?.hero} />

      <div className={styles.marquee} aria-hidden>
        <div className={styles.track}>
          {[0, 1].map((group) => (
            <div className={styles.group} key={group}>
              {home?.marquee?.map((word, index) => (
                <span key={`${group}-${index}`}>
                  {word?.text || ""}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Intro params={home?.intro} />
      <Works params={home?.work} />
      <Life params={home?.life} />
    </main>
  );
}
