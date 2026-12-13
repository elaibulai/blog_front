'use client'
import styles from "./index.module.scss";
import { Link } from "@/lib/i18n/navigation";
import type { Contact, ComponentGlobalCompany } from "@/types/gpl/graphql";
import Image from "@/modules/common/components/image";
import Select from "@/modules/contact/components/select"
import CheckBox from "@/modules/contact/components/checkbox"
import DateTimePicker from "@/modules/contact/components/datetime";

type Props = {
  strapi?: Contact;
  company?: ComponentGlobalCompany;
  dict?: Record<string, string>;
  locale?: string;
}
import { useState } from "react";
export default function Content({ strapi, company, dict, locale }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message) {
      alert(dict?.empty)
      return
    }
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
        alert(dict?.error)
        return
      }
      alert(dict?.success)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (e) {
      alert(dict?.error + "" + e)
    }
  }
  return (
    <div className={styles.contentContainer}>
      <div className={styles.formBox}>
        <div className={styles.left}
        >
          <h2 className={styles.title}>
            <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="28" height="28"><path fill="#D88F58" transform="matrix(1 0 0 1 2.91667 5.83333)" d="M2.9167 -1.05L19.25 -1.05Q20.893 -1.05 22.0549 0.1118Q23.2167 1.2736 23.2167 2.9167L23.2167 13.4167Q23.2167 15.0597 22.0549 16.2215Q20.893 17.3833 19.25 17.3833L2.9167 17.3833Q-1.05 17.3833 -1.05 13.4167L-1.05 2.9167Q-1.05 -1.05 2.9167 -1.05ZM2.9167 1.05Q1.05 1.05 1.05 2.9167L1.05 13.4167Q1.05 15.2833 2.9167 15.2833L19.25 15.2833Q21.1167 15.2833 21.1167 13.4167L21.1167 2.9167Q21.1167 1.05 19.25 1.05L2.9167 1.05Z" /><path fill="#D88F58" transform="matrix(1 0 0 1 4.08333 8.16667)" d="M0.6055 -0.8578L9.9167 5.7148L19.2278 -0.8578Q19.5801 -1.122 20.0117 -1.0347Q20.4477 -0.9724 20.6911 -0.6055Q20.9553 -0.2532 20.8681 0.1784Q20.8058 0.6143 20.4388 0.8578L10.5222 7.8578Q10.2514 8.0547 9.9167 8.05Q9.5819 8.0547 9.3111 7.8578L-0.6055 0.8578Q-0.9724 0.6143 -1.0347 0.1784Q-1.122 -0.2532 -0.8578 -0.6055Q-0.6143 -0.9724 -0.1784 -1.0347Q0.2532 -1.122 0.6055 -0.8578Z" /></svg>
            {strapi?.title}
          </h2>
          <div className={styles.row}>
            <div className={styles.formItem}>
              <label htmlFor="name"> {dict?.name} <span className={styles.required}>*</span></label>
              <input placeholder={dict?.['contactFormName']} id="name" type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className={styles.formItem}>
              <label htmlFor="phone"> {dict?.phone} <span className={styles.required}>*</span></label>
              <input placeholder={dict?.['contactFormPhone']} id="phone" type="text" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </div>
          </div>

          <div className={styles.formItem}>
            <label htmlFor="email"> {dict?.email} <span className={styles.required}>*</span></label>
            <input placeholder={dict?.['contactFormEmail']} id="email" type="text" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          </div>
          <div className={styles.formItem}>
            {/* 下拉框 */}
            {/* <label htmlFor="subject"> {dict?.subject} <span className={styles.required}>*</span></label>
            <select id="subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} >
              <option value="">{dict?.contactFormSubject}</option>
              <option value="1">咨询</option>
              <option value="2">建议</option>
              <option value="3">投诉</option>
            </select> */}
            <Select/>
          </div>

          <div className={styles.formItem}>
            <CheckBox/>
          </div>
          <div className={styles.formItem}>
            <DateTimePicker/>
          </div>
          <div className={styles.formItem}>
            <label htmlFor="message"> {dict?.message} <span className={styles.required}>*</span></label>
            <textarea rows={8} placeholder={dict?.['contactFormMessage']} id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
          </div>

          <div className={styles.formItem}>
            <div className={styles.buttonBox} onClick={() => handleSubmit()}>
              <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="20" height="20"><path fill="#FFF" transform="matrix(1 0 0 1 9.16667 1.66667)" d="M9.7559 0.5893L0.5893 9.7559Q0.3493 10.0101 0 10Q-0.3493 10.0101 -0.5893 9.7559Q-0.8434 9.516 -0.8333 9.1667Q-0.8434 8.8173 -0.5893 8.5774L8.5774 -0.5893Q8.8173 -0.8434 9.1667 -0.8333Q9.516 -0.8434 9.7559 -0.5893Q10.0101 -0.3493 10 0Q10.0101 0.3493 9.7559 0.5893Z" /><path fill="#FFF" transform="matrix(1 0 0 1 1.66667 1.66667)" d="M11.6199 16.942Q11.5636 17.105 11.4461 17.2314Q11.3297 17.3588 11.1718 17.4282Q10.8566 17.5792 10.5342 17.4445Q10.2045 17.3284 10.0718 17.0051L6.8687 9.798L-0.3384 6.5948Q-0.4964 6.5254 -0.6128 6.3981Q-0.7302 6.2717 -0.7865 6.1086Q-0.9114 5.7822 -0.7508 5.4718Q-0.6083 5.1527 -0.2753 5.0468L16.3914 -0.7865Q16.525 -0.8337 16.6667 -0.8333Q16.8083 -0.8337 16.942 -0.7865Q17.275 -0.6806 17.4175 -0.3615Q17.5781 -0.0511 17.4532 0.2753L11.6199 16.942ZM15.3084 1.3583L2.2592 5.9255L7.8384 8.4052Q7.9801 8.4676 8.0893 8.5774Q8.1991 8.6865 8.2615 8.8282L10.7412 14.4074L15.3084 1.3583Z" /></svg>
              <span>{dict?.['contactFormSubmit']}</span>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          {
            strapi?.conList?.map((item, index) => (
              <Link href={item?.link || ""} key={index} className={styles.item}>
                <div className={styles.itemLeft}>
                  <div className={styles.img}>
                    <Image image={item?.img}></Image>
                  </div>
                  <div className={styles.content}>
                    <h3 className={styles.title}>{item?.title}</h3>
                    <p className={styles.desc}>{item?.desc}</p>
                  </div>
                </div>
                <div className={styles.itemRight}>
                  <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="22" height="22"><path fill="#D88F58" transform="matrix(1 0 0 1 3.66667 4.58333)" d="M15.3148 5.7685Q15.5944 6.0324 15.5833 6.4167Q15.5944 6.8009 15.3148 7.0648L8.8982 13.4815Q8.6343 13.7611 8.25 13.75Q7.8657 13.7611 7.6018 13.4815Q7.3223 13.2176 7.3333 12.8333Q7.3223 12.4491 7.6018 12.1852L12.4536 7.3333L0 7.3333Q-0.3843 7.3444 -0.6482 7.0648Q-0.9277 6.8009 -0.9167 6.4167Q-0.9277 6.0324 -0.6482 5.7685Q-0.3843 5.4889 0 5.5L12.4536 5.5L7.6018 0.6482Q7.3223 0.3843 7.3333 0Q7.3223 -0.3843 7.6018 -0.6482Q7.8657 -0.9277 8.25 -0.9167Q8.6343 -0.9277 8.8982 -0.6482L15.3148 5.7685Z" /></svg>
                </div>
              </Link>
            ))
          }
          <div className={styles.info}>
            <div className={styles.title}>
              <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="26" height="26"><path fill="#D88F58" transform="matrix(1 0 0 1 5.41667 3.25)" d="M-0.975 7.3667Q-0.975 3.8688 1.5283 1.4398Q4.0171 -0.975 7.5833 -0.975Q11.1496 -0.975 13.6383 1.4398Q16.1417 3.8688 16.1417 7.3667Q16.1417 11.0956 12.1346 16.0758Q10.1872 18.4961 8.2298 20.2299Q7.9563 20.4835 7.5833 20.475Q7.2104 20.4835 6.9369 20.2299Q4.9794 18.4962 3.032 16.0758Q-0.975 11.0956 -0.975 7.3667ZM0.975 7.3667Q0.975 10.4085 4.5513 14.8534Q6.0707 16.7418 7.5833 18.1771Q9.0959 16.7418 10.6154 14.8534Q14.1917 10.4085 14.1917 7.3667Q14.1917 4.6938 12.2804 2.8393Q10.359 0.975 7.5833 0.975Q4.8076 0.975 2.8863 2.8393Q0.975 4.6938 0.975 7.3667Z" /><circle fill="none" stroke="#D88F58" stroke-width="1.95" transform="matrix(1 0 0 1 10.1833 7.8)" cx="2.8167" cy="2.8167" r="2.8167" /></svg>
              {strapi?.info?.title}
            </div>
            {
              strapi?.info?.list?.map((item, index) => (
                <div key={index} className={styles.infoItem}>
                  <div className={styles.img}>
                    <Image image={item?.img}></Image>
                  </div>
                  <div className={styles.text}>{item?.text}</div>
                </div>
              ))
            }
          </div>
        </div>


      </div>
      <div className={styles.bottom}>
        <div className={styles.list}>
          {
            strapi?.bottomList?.map((item, index) => (
              <div key={index} className={styles.bottomItem}>
                <div className={styles.img}>
                  <Image image={item?.img}></Image>
                </div>
                <div className={styles.title}>{item?.title}</div>
                <div className={styles.desc}>{item?.desc}</div>
              </div>
            ))
          }
        </div>

      </div>
    </div>
  );
}