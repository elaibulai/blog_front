import styles from "./index.module.scss";

import Mb from "./mb";
import Pc from "./pc";

export default function header() {
  return (
    <header>
      <div className={styles.pc}>
        <Pc />
      </div>
      <div className={styles.mb}>
        <Mb />
      </div>
    </header>
  );
}
