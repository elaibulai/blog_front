"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./index.module.scss";
import { Maybe, ComponentAnimeTracks, ComponentAnimeFeatured } from "@/types/gpl/graphql";
// const copy = {
//   kicker: "本期主推",
//   play: "播放",
//   pause: "暂停",
//   nowPlaying: "正在播放",
//   pending: "--:--",
// };

type Props = {
  title: string;
  note: string;
  image: string;
  tracks: Maybe<ComponentAnimeTracks>[];
  copy: Maybe<ComponentAnimeFeatured>;
};

function format(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function FeaturedAnime({ title, note, image, tracks, copy }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const track = tracks[active];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.62;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      const promise = audio.play();
      if (promise) promise.catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, active]);

  const pick = (index: number) => {
    if (index === active) {
      setPlaying((value) => !value);
      return;
    }
    setActive(index);
    setTime(0);
    setDuration(0);
    setPlaying(true);
  };

  const percent = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;

  return (
    <section className={styles.wrap}>
      <figure className={styles.poster}>
        <img src={image} loading="lazy" />
        <span className={styles.posterGlow} aria-hidden />
      </figure>

      <div className={styles.info}>
        <p className={styles.kicker}>
          <span className={styles.dot} aria-hidden />
          {copy?.kicker || ""}
        </p>

        <h2 className={styles.title}>{title}</h2>
        <p className={styles.note}>{note}</p>

        <ul className={styles.tracks}>
          {tracks.map((item, index) => {
            const on = index === active && playing;
            return (
              <li key={item?.song?.url}>
                <button
                  type="button"
                  className={`${styles.track} ${index === active ? styles.trackActive : ""}`}
                  onClick={() => pick(index)}
                  aria-label={`${index === active && playing ? copy?.pause || "" : copy?.play || ""}：${item?.title || ""}`}
                  aria-pressed={on}
                >
                  <span className={styles.icon} aria-hidden>
                    {on ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="6" y="5" width="4" height="14" rx="1" />
                        <rect x="14" y="5" width="4" height="14" rx="1" />
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    )}
                  </span>

                  <span className={styles.trackMain}>
                    <strong>{item?.title || ""}</strong>
                    <em>{item?.caption || ""}</em>
                  </span>

                  <span className={`${styles.wave} ${on ? styles.waveOn : ""}`} aria-hidden>
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.bar}>
          <span style={{ width: `${percent}%` }} />
        </div>

        <div className={styles.timeRow}>
          <span>
            {format(time)} / {duration > 0 ? format(duration) : copy?.pending || ""}
          </span>
          <span className={styles.state}>
            {playing ? `${copy?.nowPlaying || ""} · ${track?.title || ""}` : ""}
          </span>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={track?.song?.url || ""}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
      />
    </section>
  );
}
