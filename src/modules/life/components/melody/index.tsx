"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./index.module.scss";
import { Maybe, ComponentLoveSong } from "@/types/gpl/graphql";
const copy = {
  play: "播放《八百公里》",
  pause: "暂停《八百公里》",
};

const stamp = (value: number) => {
  const total = Math.max(0, Math.round(value));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

export default function Melody({ song }: { song: Maybe<ComponentLoveSong> }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const busyRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [length, setLength] = useState("");
  const [clock, setClock] = useState("0:00");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // 状态只认音频元素本身的事件，避免 UI 与真实播放状态脱节
    const readMeta = () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      setLength(stamp(audio.duration));
    };
    const readTime = () => {
      if (!audio.duration) return;
      setProgress(audio.currentTime / audio.duration);
      setClock(stamp(audio.currentTime));
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      setPlaying(false);
      readTime();
    };
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      setClock("0:00");
    };

    readMeta();
    readTime();

    // 热更新或重复挂载时，把之前残留的同源音频节点停掉，防止“暂停了还在响”
    document.querySelectorAll("audio").forEach((item) => {
      if (item !== audio && !item.paused) item.pause();
    });

    audio.addEventListener("loadedmetadata", readMeta);
    audio.addEventListener("durationchange", readMeta);
    audio.addEventListener("timeupdate", readTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("playing", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnd);

    return () => {
      audio.removeEventListener("loadedmetadata", readMeta);
      audio.removeEventListener("durationchange", readMeta);
      audio.removeEventListener("timeupdate", readTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("playing", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnd);

      // 离开页面（或热更新重挂）时一定停声，不留后台播放
      audio.pause();
    };
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (busyRef.current) return;
    busyRef.current = true;

    try {
      // 以元素真实状态为准，不看 React state
      if (!audio.paused) {
        audio.pause();
        return;
      }

      // 开始播放前，先把页面上其他音频停掉
      document.querySelectorAll("audio").forEach((item) => {
        if (item !== audio && !item.paused) item.pause();
      });

      await audio.play();
    } catch {
      setPlaying(false);
    } finally {
      busyRef.current = false;
    }
  }, []);

  return (
    <div className={`${styles.card} ${playing ? styles.cardOn : ""}`}>
      <audio ref={audioRef} src={song?.song?.url || ""} loop playsInline preload="metadata" />

      <span className={styles.art}>
        <img src={song?.cover?.url || ""} alt={`${song?.title}封面`} width={78} height={78} loading="lazy" />
      </span>

      <div className={styles.body}>
        <p className={styles.kicker}>{song?.kicker || ""}</p>

        <div className={styles.head}>
          <strong>{song?.title || ""}</strong>

          <button
            type="button"
            className={styles.control}
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? copy.pause : copy.play}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <rect x="7" y="5.5" width="3.2" height="13" rx="1.2" />
                <rect x="13.8" y="5.5" width="3.2" height="13" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8.9 5.4c0-.83.9-1.34 1.62-.9l7.9 5.6c.66.47.66 1.45 0 1.92l-7.9 5.6c-.72.44-1.62-.07-1.62-.9V5.4Z" />
              </svg>
            )}
          </button>
        </div>

        <p className={styles.meta}>{song?.author || ""}</p>

        <div className={styles.line}>
          <span className={styles.track} aria-hidden>
            <i style={{ transform: `scaleX(${progress})` }} />
          </span>
          <span className={styles.time}>
            {clock} / {length || "--:--"}
          </span>
        </div>
      </div>
    </div>
  );
}
