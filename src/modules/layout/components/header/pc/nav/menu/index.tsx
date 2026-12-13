import Link from "next/link";
import styles from "./index.module.scss";

type MenuItem = {
  title:string;
  href:string;
  children?:MenuItem[];
};
export default function Menu({
  item
}:{
  item:MenuItem
}) {
  return (
    <div className={styles.item}>
      <Link
        href={item.href}
        className={styles.link}
      >
        {item.title}
        {
          item.children && (
            <span className={styles.arrow}>        
            </span>
          )
        }
      </Link>
      {
        item.children && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownInner}>
              {
                item.children.map(child => (
                  <Menu
                    key={child.title}
                    item={child}
                  />
                ))
              }
            </div>
          </div>
        )
      }
    </div>
  );
}