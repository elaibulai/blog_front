import styles from "./index.module.scss";
import type { Pagination } from "@/types/gpl/graphql";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { PageService } from "@/lib/utils/page";

interface Props {
  param?: Pagination;
  url: string;
}

export default function Page({ param, url }: Props) {
  const pageService = new PageService(
    param?.total,
    param?.pageSize,
    param?.page,
    url,
  );

  const pageConfig = pageService.getConfig(3);

  return (
    <div className={styles["page-list"]}>
      {pageConfig.pre && (
        <Link href={pageConfig.pre.href}>
          <div className={styles["page-item"]}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </div>
        </Link>
      )}

      {pageConfig.nums.map((item, index) => (
        <Link href={item.href} key={index}>
          <div
            className={`${styles["page-item"]} ${param?.page == item.page ? styles["active"] : ""}`}
          >
            {item.page}
          </div>
        </Link>
      ))}

      {pageConfig.next && (
        <Link href={pageConfig.next.href} className={styles["text-link"]}>
          <div className={styles["page-item"]}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>

        
        </Link>
      )}
    </div>
  );
}
