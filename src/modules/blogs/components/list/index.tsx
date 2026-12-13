import styles from "./index.module.scss";
import Image from "@/modules/common/components/image";
import Page from "@/modules/common/components/page";
import { getFormatter } from "next-intl/server";
import type { Blogs_ConnectionQuery } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import { getTranslations } from "next-intl/server";


interface Props {
  blogList?: Blogs_ConnectionQuery;
  category?: string;
}


// ✅ 将组件改为 async 函数
export default async function BlogsList({ blogList, category }: Props) {

  const formats = await getFormatter();
  const t = await getTranslations();
  return (
    <>
      <div className={styles.content}>
        <div className={styles.center}>
          <ul>
            {blogList?.blogs_connection?.nodes?.map((item, index) => {
              const dateTime = new Date(item?.publishTime as string);
              const formattedDate = formats.dateTime(dateTime);

              return (
                <Link href={`/blog/${item?.slug}`} className={styles.product} key={index}>
                  <article>
                    <div className={styles.trans}>
                      <div className={styles.img}>
                        <Image image={item?.img} />
                      </div>
                    </div>

                    <div className={styles.text}>
                      <time className={styles.time}>
                        {formattedDate}
                      </time>
                      <h2 className={styles.title}>{item?.title}</h2>
                      <p className={styles.desc}>{item?.desc}</p>
                      <div className={styles.more}>
                        {t("common:learnMore")}
                        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.4793 9.8439H3.28125C3.1072 9.8439 2.94028 9.91304 2.81721 10.0361C2.69414 10.1592 2.625 10.3261 2.625 10.5002C2.625 10.6742 2.69414 10.8411 2.81721 10.9642C2.94028 11.0873 3.1072 11.1564 3.28125 11.1564H15.4793L10.6907 15.9409C10.5673 16.0643 10.4979 16.2318 10.4979 16.4064C10.4979 16.581 10.5673 16.7485 10.6907 16.8719C10.8142 16.9954 10.9816 17.0648 11.1562 17.0648C11.3309 17.0648 11.4983 16.9954 11.6218 16.8719L17.528 10.9657C17.5894 10.9047 17.6381 10.8322 17.6714 10.7523C17.7046 10.6724 17.7217 10.5867 17.7217 10.5002C17.7217 10.4136 17.7046 10.3279 17.6714 10.248C17.6381 10.1681 17.5894 10.0956 17.528 10.0346L11.6218 4.12837C11.5606 4.06724 11.4881 4.01875 11.4082 3.98566C11.3283 3.95258 11.2427 3.93555 11.1562 3.93555C11.0698 3.93555 10.9842 3.95258 10.9043 3.98566C10.8244 4.01875 10.7519 4.06724 10.6907 4.12837C10.6296 4.18951 10.5811 4.26208 10.548 4.34196C10.5149 4.42184 10.4979 4.50745 10.4979 4.5939C10.4979 4.68036 10.5149 4.76597 10.548 4.84584C10.5811 4.92572 10.6296 4.9983 10.6907 5.05943L15.4793 9.8439Z" fill="#23248E" />
                        </svg>

                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </ul>
          <div className={styles.page}>
            <Page url={`${category ? `/blogs/${category}` : "/blogs"}`} param={blogList?.blogs_connection?.pageInfo} />
          </div>
        </div>
      </div>
    </>
  );
}