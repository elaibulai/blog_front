"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/lib/i18n/navigation";
import { sceneIndexByPath, worldScenes } from "@/content/world";
import styles from "./index.module.scss";

/**
 * 全站的水景背景：横向并排若干段水边场景，按路由平移。
 * 只有当前场景的视频在播放，其余暂停，避免同时解码多个视频。
 * 画面完整铺满，只在文字一侧留一层很淡的雾，保证正文可读。
 */
export default function World() {
  const pathname = usePathname();
  const rawLocale = useLocale();
  const locale: "zh" | "en" = rawLocale === "en" ? "en" : "zh";
  const index = sceneIndexByPath(pathname);

  const worldRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  /* 只播当前场景；开了「减弱动效」就停在首帧 */
  useEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && !quiet) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index]);

  /* 滚动：水景轻微上浮，离开首屏后柔和退成纸色，保证正文可读 */
  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;

        const scrim =
          Math.min(window.scrollY / (window.innerHeight * 0.7), 1) * 0.82;
        world.style.setProperty("--scrim", scrim.toFixed(2));

        if (reduced) return;

        const shift = Math.min(window.scrollY * 0.12, 54);
        world.style.setProperty("--shift", `${shift.toFixed(1)}px`);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scene = worldScenes[index];

  return (
    <div
      className={styles.world}
      ref={worldRef}
      aria-hidden
      style={{ "--dim": String(scene.dim ?? 0.34) } as CSSProperties}
    >
      <div
        className={styles.strip}
        style={{
          width: `${worldScenes.length * 100}vw`,
          transform: `translate3d(${-index * 100}vw, 0, 0)`,
        }}
      >
        {worldScenes.map((item, i) => (
          <div className={styles.scene} key={item.key}>
            {item.image ? (
              <img
                className={`${styles.photo} ${styles.still} ${item.drift ? styles.drift : ""}`}
                src={item.image}
                alt=""
                decoding="async"
                fetchPriority={i === index ? "high" : "low"}
                style={{ objectPosition: item.focus }}
              />
            ) : (
              <video
                className={styles.photo}
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                src={item.video}
                poster={item.poster}
                muted
                loop
                playsInline
                preload={i === index ? "auto" : "none"}
                style={{ objectPosition: item.focus }}
              />
            )}

            {/* 前景装饰：荷叶上的小新和白，浮在水面上轻轻晃动 */}
            {item.accent && (
              <img
                className={styles.accent}
                src={item.accent}
                alt=""
                decoding="async"
                fetchPriority="low"
              />
            )}

            {/* 夜景：水面碎光缓慢流动 + 偶尔划过的流星 */}
            {item.effect === "night" && (
              <div className={styles.night}>
                <span className={styles.glint} />
                <i className={styles.meteor} />
                <i className={`${styles.meteor} ${styles.meteorFar}`} />
                <i className={`${styles.meteor} ${styles.meteorLow}`} />
              </div>
            )}

            {/* 黄昏：岸线碎金缓缓流动 + 空中浮起的光点 */}
            {item.effect === "dusk" && (
              <div className={styles.dusk}>
                <span className={styles.sunGlow} />
                <span className={styles.shoreGlint} />
                <div className={styles.motes}>
                  {Array.from({ length: 6 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
              </div>
            )}

            {/* 潮汐：海面碎光横向流动 + 地平线薄雾 + 缓慢上浮的冷白光点 */}
            {item.effect === "tide" && (
              <div className={styles.tide}>
                <div className={styles.tideSky}>
                  {Array.from({ length: 3 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
                <span className={styles.tideHaze} />
                <span className={styles.tideSheen} />
                <span className={styles.tideSheenSoft} />
                <div className={styles.tideMotes}>
                  {Array.from({ length: 7 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
              </div>
            )}

            {/* 深海：水面光柱缓慢横移 + 头顶天光呼吸 + 上浮的气泡 */}
            {item.effect === "deep" && (
              <div className={styles.deep}>
                <div className={styles.deepRays}>
                  {Array.from({ length: 3 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
                <span className={styles.deepGlow} />
                <div className={styles.deepMotes}>
                  {Array.from({ length: 9 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
              </div>
            )}

            {/* 荷塘：水面柔光缓慢游走 + 偶尔亮起来的小水花 */}
            {item.effect === "pond" && (
              <div className={styles.pond}>
                <span className={styles.pondGlint} />
                <span className={styles.pondGlintSoft} />
                <div className={styles.pondMotes}>
                  {Array.from({ length: 6 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
              </div>
            )}

            {/* 晴天海岸：右上角薄薄一层日光 + 被风慢慢吹过的花粉 */}
            {item.effect === "coast" && (
              <div className={styles.coast}>
                <span className={styles.coastSun} />
                <div className={styles.coastMotes}>
                  {Array.from({ length: 8 }).map((_, k) => (
                    <i key={k} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.wash} />
      <div className={styles.mist} />

      <div className={styles.caption}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <i />
        <span>{scene.label[locale]}</span>
      </div>

      <div className={styles.scrim} />
    </div>
  );
}