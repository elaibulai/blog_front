'use client'
import styles from "./index.module.scss";
import type { Maybe, ComponentHomeAbout } from "@/types/gpl/graphql";
import { Link } from "@/lib/i18n/navigation";
import { useState } from "react";
type Props = {
  param?: Maybe<ComponentHomeAbout>;
  discover?: string;
}

export default function About({ param, discover }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.container} style={{ backgroundImage: `linear-gradient(90deg, rgba(253, 252, 245,1) 0%,rgba(253, 252, 245,0.98) 43%,rgba(253, 252, 245,0.78) 64%, rgba(253, 252, 245,0) 100%), url(${param?.back?.url || ""})` }}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.title}>
            {param?.title}
          </div>
          <div className={styles.desc}>
            {param?.desc}
          </div>
          <Link href="/about">
            {discover}
            <svg className="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4962" width="200" height="200"><path d="M128 480h645.6L530.4 237.6 576 192l274.4 274.4L896 512l-45.6 45.6L576 832l-45.6-45.6L773.6 544H128v-64z" p-id="4963" fill="currentColor"></path></svg>

          </Link>
        </div>
        <div className={styles.right}>
          <svg onClick={() => setOpen(!open)} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="52" height="52"><circle fill="#FFF" cx="26" cy="26" r="26" /><path fill="#D88F58" transform="matrix(1 0 0 1 17.3333 11.9167)" d="M0 0L0 28.1667L23.8333 14.0833L0 0Z" /></svg>
        </div>
      </div>
      {
        open && (
          <div className={styles.mask} onClick={() => setOpen(false)}>
            <div onClick={(e) => { e.stopPropagation() }} className={styles.content}>
              <video autoPlay muted controls src={param?.video?.url || ""}></video>
            </div>
          </div>
        )
      }
    </div>
  );
}