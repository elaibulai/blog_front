"use client";

import { useState } from "react";
import styles from "./index.module.scss";
import Overlay from "../overlay";
import { Menus } from "../../config/menu";

interface Props {
  menus: Menus
}

export default function mbButton({ menus }: Props) {
  const [open,setOpen] = useState(false)
  return (
    <div className={styles.content}>
      <div className={styles.button} onClick={()=>{setOpen(!open)}}>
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
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </div>
      {open && (
        <Overlay menus={menus} open={()=>{setOpen(!open)}} />
      )}
    </div>
  );
}
