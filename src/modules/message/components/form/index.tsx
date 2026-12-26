"use client";

import { useState, type FormEvent } from "react";
import styles from "./index.module.scss";
import { ComponentContactForm, Maybe } from "@/types/gpl/graphql";
// const copy = {
//   name: "怎么称呼",
//   namePlaceholder: "林一舟",
//   email: "邮箱",
//   emailPlaceholder: "you@example.com",
//   topic: "想聊什么",
//   topics: ["合作项目", "实习与招聘", "作品反馈", "随便聊聊"],
//   message: "留言",
//   messagePlaceholder: "简单说说背景、时间和你希望我做什么。",
//   submit: "发送留言",
//   sending: "正在发送…",
//   note: "这是演示表单，不会真的发送；需要立刻联系可以直接写邮件。",
//   errName: "请填一个称呼",
//   errEmail: "邮箱格式好像不对",
//   errMessage: "再多写几个字吧",
//   doneTitle: "信已经收到了",
//   doneDesc: "谢谢你的留言，我会尽快回信。想立刻说点什么，也可以直接写邮件。",
//   doneMail: "hello@yizhou.design",
//   again: "再写一封",
// };

type Status = "idle" | "sending" | "done";
type Errors = { name?: string; email?: string; message?: string };
type Props = { params?: Maybe<ComponentContactForm>; error?: string; locale?: string; };

export default function MessageForm({ params, error, locale }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const reset = () => {
    setName("");
    setEmail("");
    setTopic(0);
    setMessage("");
    setErrors({});
    setStatus("idle");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const next: Errors = {};
    if (!name.trim()) next.name = params?.errName || "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = params?.errEmail || "";
    if (message.trim().length < 10) next.message = params?.errMessage || "";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact-lists?locale=" + locale, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            name: name,
            email: email,
            topic: params?.topics?.[topic]?.text || "",
            message: message,
          }
        }),
      })
      if (res?.status !== 201) {
        alert(error || "")
        setStatus("idle");
        reset();
        return
      }
      window.setTimeout(() => setStatus("done"), 900);
    } catch (e) {
      alert(error || "" + "" + e)
    }

  };

  if (status === "done") {
    return (
      <div className={styles.done}>
        <span className={styles.check} aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 12.5 9.5 18 20 6.5" />
          </svg>
        </span>
        <h3 className={styles.doneTitle}>{params?.doneTitle || ""}</h3>
        <p className={styles.doneDesc}>{params?.doneDesc || ""}</p>
        <div className={styles.doneActions}>
          <a className={styles.mailLink} href={`mailto:${params?.doneMail}`}>
            {params?.doneMail || ""}
          </a>
          <button type="button" className={styles.again} onClick={reset}>
            {params?.again || ""}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.row}>
        <label className={`${styles.field} ${errors.name ? styles.invalid : ""}`}>
          <span className={styles.label}>{params?.name || ""}</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={params?.namePlaceholder || ""}
            autoComplete="name"
          />
          {errors.name ? <em>{errors.name}</em> : null}
        </label>

        <label className={`${styles.field} ${errors.email ? styles.invalid : ""}`}>
          <span className={styles.label}>{params?.email || ""}</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={params?.emailPlaceholder || ""}
            type="email"
            autoComplete="email"
          />
          {errors.email ? <em>{errors.email}</em> : null}
        </label>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>{params?.topic || ""}</span>
        <div className={styles.chips}>
          {params?.topics?.map((item, index) => (
            <button
              type="button"
              key={item?.text || ""}
              className={`${styles.chip} ${topic === index ? styles.chipOn : ""}`}
              onClick={() => setTopic(index)}
            >
              {item?.text || ""}
            </button>
          ))}
        </div>
      </div>

      <label className={`${styles.field} ${errors.message ? styles.invalid : ""}`}>
        <span className={styles.label}>{params?.message || ""}</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={params?.messagePlaceholder || ""}
          rows={4}
          maxLength={400}
        />
        {errors.message ? <em>{errors.message}</em> : null}
      </label>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={status === "sending"}>
          {status === "sending" ? params?.sending || "" : params?.submit || ""}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </button>
        <p className={styles.note}>{params?.note || ""}</p>
      </div>
    </form>
  );
}
