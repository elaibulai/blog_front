'use client'
import styles from "./index.module.scss";
import Button from "@/components/common/button/primary";
import { useState } from "react";
interface Props {
  dict: Record<string, string>;
  locale: string;
}
export default function Form({ dict, locale }: Props) {
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/contact-lists?locale=" + locale, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
          }
        }),
      })
      if (res?.status !== 201) {
        alert("提交失败")
        return
      }
      alert("提交成功")
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    }catch (error) {
      alert("提交失败" + error)
    }
}
  return (
    <section>
          <div className={styles.rightContainer}>
            <div className={styles.top}>
              <label>
                {dict.name}
                <input type="text" placeholder={dict.name} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </label>
              <label>
                {dict.phone}
                <input type="text" placeholder={dict.phone} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </label>
            </div>
            <label>
                {dict.email}
                <input type="text" placeholder={dict.email} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </label>
            <label>
                {dict.message}
                <textarea placeholder={dict.message} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} name="message" />
            </label>
          </div>
          <div className={styles.submit} onClick={handleSubmit}>
            <Button text={dict.submit} />
          </div>
</section>
  )
}