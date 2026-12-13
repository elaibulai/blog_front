"use client";
import styles from "./index.module.scss"
import {createPortal} from "react-dom";

interface OverlayProps {
  open: boolean;
  children: React.ReactNode;
}

export default function Overlay({
 open,
 children
}:OverlayProps){

 if(!open){
    return null;
 }

 return createPortal(
   <div className={styles.container} >
     {children}
   </div>,
   document.body
 );

}