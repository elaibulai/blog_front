import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import type { ComponentProductSystem } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import { getTranslations } from "next-intl/server";
type Props = {
  param?: ComponentProductSystem;
}

export default async function System({ param }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.left}>
            <div className={styles.tip}>{param?.tip}</div>
            <div className={styles.title}>{param?.title}</div>
            <div className={styles.desc}>{param?.desc}</div>
            <div className={styles.list}>
              {
                param?.list?.map((item, index) => (
                  <div key={index} className={styles.item}>
                    <div className={styles.icon}>
                      <Image image={item?.img} />
                    </div>
                    <div className={styles.text}>{item?.text}</div>
                  </div>
                ))
              }
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.mainImg}>
              <Image image={param?.mainImg} />
            </div>
            <div className={styles.info}>
              <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="16" height="16"><path fill="#143726" transform="matrix(1 0 0 1 8 2)" d="M0.7 0L0.7 12Q0.7084 12.2934 0.495 12.495Q0.2934 12.7084 0 12.7Q-0.2934 12.7084 -0.495 12.495Q-0.7084 12.2934 -0.7 12L-0.7 0Q-0.7084 -0.2934 -0.495 -0.495Q-0.2934 -0.7084 0 -0.7Q0.2934 -0.7084 0.495 -0.495Q0.7084 -0.2934 0.7 0Z" /><path fill="#143726" transform="matrix(1 0 0 1 5.4 2)" d="M2.1252 -0.5144Q2.3236 -0.7068 2.6 -0.7Q2.8764 -0.7068 3.0748 -0.5144L5.6748 1.8856Q5.8962 2.0785 5.8994 2.372Q5.9196 2.6649 5.7144 2.8748Q5.5215 3.0962 5.228 3.0994Q4.9351 3.1196 4.7252 2.9144L2.6 0.9526L0.4748 2.9144Q0.2649 3.1196 -0.028 3.0994Q-0.3215 3.0962 -0.5144 2.8748Q-0.7196 2.6649 -0.6994 2.372Q-0.6962 2.0785 -0.4748 1.8856L2.1252 -0.5144ZM0.4748 9.0856L2.6 11.0474L4.7252 9.0856Q4.9351 8.8804 5.228 8.9006Q5.5215 8.9038 5.7144 9.1252Q5.9196 9.3351 5.8994 9.628Q5.8962 9.9215 5.6748 10.1144L3.0748 12.5144Q2.8764 12.7068 2.6 12.7Q2.3236 12.7068 2.1252 12.5144L-0.4748 10.1144Q-0.6962 9.9215 -0.6994 9.628Q-0.7196 9.3351 -0.5144 9.1252Q-0.3215 8.9038 -0.028 8.9006Q0.2649 8.8804 0.4748 9.0856Z" /></svg>
              {param?.info}
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          {
            param?.imgList?.map((item, index) => (
              <div key={index} className={styles.bottomItem}>
                <div className={styles.bottomImg}>
                  <Image image={item?.img} />
                </div>
                <div className={styles.bottomText}>{item?.text}</div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}