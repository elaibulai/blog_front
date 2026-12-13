import s from "./index.module.scss";
import Image from "@/modules/common/components/image";
import Button from "@/modules/common/components/button/border";
import requestApi from "@/lib/utils/request";
import { GlobalDocument } from "@/types/gpl/graphql";
import type { Global } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
export default async function Step() {
  const result = await requestApi({ query: GlobalDocument });
  const param = result?.data?.global?.step;
  return (
    <div className={s.contentBox} >
      <div className={s.centerBox}>
        <div className={s.left}>
          <div className={s.img}>
            <Image image={param?.img}></Image>
          </div>
        </div>
        <div className={s.right}>
          <div className={s.tip}>
            {param?.tip}
          </div>
          <div className={s.title}>
            {param?.title}
          </div>
          <div className={s.list}>
            {
              param?.list?.map((item, index) => (
                <div key={index} className={s.item}>
                  <div className={s.row}>
                    <div className={s.index}>
                      0{index + 1}
                    </div>
                    <div className={s.img}>
                      <Image image={item?.img}></Image>
                    </div>
                  </div>
                  <div className={s.text}>
                    {item?.text}
                  </div>

                </div>
              ))
            }
          </div>
          {/* <div className={s.btn}>
            <Link href="/about" >
              <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M41.25 22.5C41.25 32.8553 32.8553 41.25 22.5 41.25C12.1447 41.25 3.75 32.8553 3.75 22.5C3.75 12.1447 12.1447 3.75 22.5 3.75C32.8553 3.75 41.25 12.1447 41.25 22.5Z" stroke="currentColor" />
                <path d="M18.75 15L26.25 22.5L18.75 30" stroke="currentColor" />
              </svg>
            </Link>
          </div> */}
        </div>
      </div>
    </div>
  );
}
