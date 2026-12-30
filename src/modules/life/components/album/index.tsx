"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./index.module.scss";
import { Maybe, ComponentLoveGallery } from "@/types/gpl/graphql";
type Props = {
  gallery: Maybe<ComponentLoveGallery>;
  copy: Record<string, string>;
};
export default function Album({ gallery, copy }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const thumbList = useRef<HTMLUListElement>(null);

  const photos = gallery?.items ?? [];
  const cover = photos?.[0];
  const count = photos?.length ?? 0;

  const close = useCallback(() => setOpen(false), []);
  const step = useCallback(
    (delta: number) => setActive((current) => (current + delta + count) % count),
    [count]
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, step]);

  /* 缩略图很多时，让当前这张始终留在可视范围里 */
  useEffect(() => {
    if (!open) return;

    const list = thumbList.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!list || !item) return;

    const left = item.offsetLeft - (list.clientWidth - item.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [open, active]);

  if (!cover) return null;

  const current = photos[active] ?? cover;

  return (
    <section className={styles.wrap}>
      <div className={styles.head}>
        <h2>{gallery?.title}</h2>
        {gallery?.note && <p>{gallery.note}</p>}
      </div>

      <button
        type="button"
        className={styles.album}
        onClick={() => {
          setActive(0);
          setOpen(true);
        }}
        aria-label={`${copy?.open} · ${count} ${copy?.count}`}
      >
        <span className={styles.stack} aria-hidden>
          {photos.slice(1, 3).map((photo, index) => (
            <span className={`${styles.sheet} ${styles[`sheet${index + 1}`]}`} key={photo?.img?.url}>
              <img src={photo?.img?.url} loading="lazy" />
            </span>
          ))}
          <span className={styles.cover}>
            <img src={cover?.img?.url} alt="" loading="lazy" />
          </span>
        </span>

        <span className={styles.body}>
          <span className={styles.kicker}>{copy.kicker}</span>
          <span className={styles.name}>{gallery?.range}</span>
          <span className={styles.meta}>
            {count} {copy.count}
          </span>
          <span className={styles.action}>
            {copy.open}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </span>
      </button>

      {open &&
        createPortal(
          <div
            className={styles.overlay}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className={styles.dialog} role="dialog" aria-modal="true" aria-label={copy.kicker}>
              <div className={styles.bar}>
                <span className={styles.barLabel}>
                  {copy.kicker} · {count} {copy.count}
                </span>
                <button type="button" className={styles.close} onClick={close} aria-label={copy.close}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className={styles.stage}>
                <img key={current?.img?.url} src={current?.img?.url} className={styles.photo} />

                <button
                  type="button"
                  className={`${styles.nav} ${styles.prev}`}
                  onClick={() => step(-1)}
                  aria-label={copy.prev}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.nav} ${styles.next}`}
                  onClick={() => step(1)}
                  aria-label={copy.next}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className={styles.info}>
                <div className={styles.caption}>
                  <span className={styles.counter}>
                    {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                  {/* <span className={styles.place}>{current.place}</span>
                  <span className={styles.date}>{current.date}</span> */}
                  <p>{current.note}</p>
                </div>

                <ul className={styles.thumbs} ref={thumbList}>
                  {photos.map((photo, index) => (
                    <li key={photo?.img?.url}>
                      <button
                        type="button"
                        className={index === active ? styles.thumbActive : styles.thumb}
                        onClick={() => setActive(index)}
                        aria-label={photo?.place || ''}
                      >
                        <img src={photo?.img?.url} alt="" loading="lazy" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
