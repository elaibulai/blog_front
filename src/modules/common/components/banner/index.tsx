import styles from "./index.module.scss";
import { Maybe, ComponentSharedBanner } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
type Props = {
  param?: Maybe<ComponentSharedBanner>,
  title?: string,
  breds?: { title: string, href: string, noJump?: boolean }[],
}

export default async function Banner({ param, title, breds }: Props) {

  return (
    <div className={styles.container} style={{ 'backgroundImage': `url(${param?.background?.url})` }}>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.linkListContainer}>
          <div className={styles.linkList}>
            {/* <Link href="/" className={styles.link}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_321_1206)">
                  <path d="M6.75 16.5V9H11.25V16.5M2.25 6.75L9 1.5L15.75 6.75V15C15.75 15.3978 15.592 15.7794 15.3107 16.0607C15.0294 16.342 14.6478 16.5 14.25 16.5H3.75C3.35218 16.5 2.97064 16.342 2.68934 16.0607C2.40804 15.7794 2.25 15.3978 2.25 15V6.75Z" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-opacity="0.8" />
                </g>
                <defs>
                  <clipPath id="clip0_321_1206">
                    <rect width="18" height="18" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </Link> */}
            {
              breds?.map((item, index) => (
                <div key={index} className={styles.box}>
                  <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 11L6 6L1 1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="white" stroke-opacity="0.8" />
                  </svg>
                  {
                    !item.noJump ? <Link href={item.href} className={styles.link}>
                      {item?.title}
                    </Link> : <div className={styles.noLink}>{item?.title}</div>
                  }
                </div>
              ))
            }

          </div>
        </div>
      </div>
    </div>
  );
}