import styles from "./index.module.scss"

interface Props {
    title: string,
    desc?: string
}

export default function title({ title, desc }: Props) {
    return (
        <div className={styles.content}>
            <div className={styles.left}></div>
            <div className={styles.right}>
                <h2 className={styles.title}>{title}</h2>
                {
                    desc && <div className={styles.desc}>{desc}</div>
                }
            </div>

        </div>
    )
}