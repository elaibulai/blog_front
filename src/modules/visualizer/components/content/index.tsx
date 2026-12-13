'use client'
import styles from "./index.module.scss";
import type { Visualizer, Product } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/primary";
import { useState } from "react";
import ReactCompareImage from "react-compare-image";
type Props = {
  param?: Visualizer;
  productList?: Product[];
  dict: Record<string, String>
}

export default function Content({ param, productList, dict }: Props) {
  const [currentProduct, setCurrentProduct] = useState<number>(0);
  const [currentColor, setCurrentColor] = useState<number>(0);

  const clickProduct = (i: number) => {
    setCurrentProduct(i);
    setCurrentColor(0);

  }
  const clickColor = (i: number, j: number) => {
    if (i !== currentProduct) {
      setCurrentProduct(i);
    }
    setCurrentColor(j);
  }
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title} id="title">{param?.title || ""}</h1>
        <div className={styles.desc}>{param?.desc || ""}</div>
        <div className={styles.box}>
          <ReactCompareImage
            leftImage={productList?.[currentProduct]?.colorList?.[currentColor]?.beImg?.url || ""}
            rightImage={productList?.[currentProduct]?.colorList?.[currentColor]?.afImg?.url || ""}
            sliderPositionPercentage={0.5}
            handleSize={40}
            sliderLineWidth={2}
            sliderLineColor="#fff"
            leftImageLabel="Before"
            rightImageLabel="After"
          >

          </ReactCompareImage>
        </div>
        <div className={styles.row}>
          <span>{dict?.place}</span>
          <span>{dict?.compare}</span>
        </div>
        <h2 className={styles.title}>{param?.subtitle || ""}</h2>
        <div className={styles.desc}>{param?.subDesc || ""}</div>
        <div className={styles.list}>
          {productList?.map((item, i) => (
            <a href="#title" key={i} className={styles.item} onClick={() => clickProduct(i)}>
              <div className={styles.trans}>
                <div className={styles.img}>
                  <Image image={item?.cover}></Image>
                </div>
              </div>

              <div className={styles.name}>{item?.name || ""}</div>
              <div className={styles.desc}>{item?.desc || ""}</div>
              <div className={styles.colorList}>
                {
                  item?.colorList?.map((color, j) => (
                    <a href="#title" onClick={(e) => { e.stopPropagation(); clickColor(i, j); }} key={j} className={`${styles.colorItem} ${(i === currentProduct && j === currentColor) ? styles.active : ""}`}>
                      <Image image={color?.afImg}></Image>
                    </a>
                  ))
                }
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}