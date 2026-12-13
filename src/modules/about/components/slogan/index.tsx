import { ComponentAboutCta, Maybe } from "@/types/gpl/graphql";
import s from "./index.module.scss";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/border";
import { getTranslations } from "next-intl/server";
interface Props {
  param: Maybe<ComponentAboutCta> | undefined;
}

export default async function Slogan({ param }: Props) {
  const t = await getTranslations();
  return (
    <div className={s.container} style={{ backgroundImage: `linear-gradient(180deg, #3f3f3f99 0%, #3f3f3f99 100%), url(${param?.back?.url})` }}>
      <div className={s.content}>
        <div className={s.left}>
          <div className={s.img}>
            <Image image={param?.img} />
          </div>
          <div className={s.desc}>{param?.desc}</div>
          <div className={s.btn}>
            <Button isCor={false} text={t("common:allProducts")} link="/about" />
          </div>
        </div>
        <div className={s.right}>
          <div className={s.list}>
            {
              param?.list?.map((item, index) => {
                return (
                  <div className={s.item} key={index}>
                    <span className={s.itemTitle}>{item?.title}</span>
                    <span className={s.itemDesc}>{item?.desc}</span>
                  </div>
                );
              })
            }
          </div>
        </div>
      </div>
    </div>
  );
}
