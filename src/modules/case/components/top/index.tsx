'use client'
import styles from "./index.module.scss";
import type { Case } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/primary";
import ReactCompareImage from "react-compare-image";
export default function Top({ detail, dict }: { detail?: Case, dict?: Record<string, string> }) {
  return (
    <div className={styles.top}>
      <div className={styles.content}>
        <div className={styles.tip}>{dict?.nav}</div>
        <h1 className={styles.title}>{detail?.title || ""}</h1>
        <div className={styles.container}>
          <ReactCompareImage
            leftImage={detail?.beImg?.url || ""}
            rightImage={detail?.afImg?.url || ""}
            sliderPositionPercentage={0.5}
            handleSize={40}
            sliderLineWidth={2}
            sliderLineColor="#fff"
            leftImageLabel="Before"
            rightImageLabel="After"
          >

          </ReactCompareImage>
        </div>
        <div className={styles.desc}>{detail?.desc}</div>
      </div>
    </div>
  );
}