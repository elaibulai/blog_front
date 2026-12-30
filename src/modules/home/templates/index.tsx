import Hero from "../components/hero";
import Intro from "../components/intro";
import Works from "../components/works";
import Life from "../components/life";
import styles from "./index.module.scss";
import { Maybe, Home } from "@/types/gpl/graphql";
type Props = {
  params: Maybe<Home>
};
export default async function HomeTemplate({ params }: Props) {
  return (
    <main className={styles.page}>
      <Hero params={params?.hero} />

      <div className={styles.marquee} aria-hidden>
        <div className={styles.track}>
          {[0, 1].map((group) => (
            <div className={styles.group} key={group}>
              {params?.marquee?.map((word, index) => (
                <span key={`${group}-${index}`}>
                  {word?.text || ""}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Intro params={params?.intro} />
      <Works params={params?.work} />
      <Life params={params?.life} />
    </main>
  );
}
