"use client";
import { FormEvent, useState } from "react";
import { sendForm, WINMORE_JP_FORM } from "@/utils/form";
import SectionHeading from "./SectionHeading";

// Values are sent as-is and must match the Google Form's choices exactly.
const TYPES = [
  "資材購入・調達相談",
  "スクラップ・原料の売却・査定",
  "求人応募・人材採用関係",
  "その他",
];

function Required() {
  return <span className="ct-required">必須</span>;
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    setStatus("loading");
    const data = new FormData(form);
    data.delete("privacy_agree");
    const result = await sendForm(data, WINMORE_JP_FORM);
    setStatus(result);

    if (result === "done") form.reset();
  }

  return (
    <section id="contact" className="wm-contact">
      <div className="wm-sec wm-sec--row">
        <div className="wm-contact__intro">
          <SectionHeading eyebrow="CONTACT" title="お問い合わせ" />
          <p className="wm-contact__lead">
            スクラップの査定・売却、金属インゴットの調達、廃棄物の処理など、お気軽にご相談ください。担当者より折り返しご連絡いたします。
          </p>
          <div className="wm-contact__phone">
            <span className="wm-contact__phone-label">
              お電話でのお問い合わせ
            </span>
            <a href="tel:05035926022">050-3592-6022</a>
          </div>
        </div>

        <form className="ct-form" onSubmit={handleSubmit}>
          <div className="ct-grid">
            <div className="ct-field">
              <label htmlFor="f-name" className="ct-label">
                お名前 <Required />
              </label>
              <input id="f-name" name="name" required className="ct-input" />
            </div>
            <div className="ct-field">
              <label htmlFor="f-company" className="ct-label">
                貴社名 <span className="ct-optional">任意</span>
              </label>
              <input id="f-company" name="company" className="ct-input" />
            </div>
            <div className="ct-field">
              <label htmlFor="f-tel" className="ct-label">
                お電話番号 <span className="ct-optional">任意</span>
              </label>
              <input id="f-tel" name="tel" type="tel" className="ct-input" />
            </div>
            <div className="ct-field">
              <label htmlFor="f-email" className="ct-label">
                メールアドレス <Required />
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                required
                className="ct-input"
              />
            </div>
          </div>

          <fieldset className="ct-fieldset">
            <legend>
              ご相談種別 <Required />
            </legend>
            <div className="ct-types">
              {TYPES.map((label) => (
                <label key={label} className="ct-type">
                  <input
                    type="radio"
                    name="type"
                    value={label}
                    required
                    className="ct-check"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="ct-field">
            <label htmlFor="f-msg" className="ct-label">
              お問い合わせ内容 <Required />
            </label>
            <textarea
              id="f-msg"
              name="content"
              rows={6}
              required
              className="ct-textarea"
            />
          </div>

          <div className="ct-privacy">
            <label htmlFor="f-privacy">
              <input
                id="f-privacy"
                type="checkbox"
                name="privacy_agree"
                required
                className="ct-check"
              />
              <span>
                <a
                  href="https://drive.google.com/file/d/1IcMl2X8V70OSAfM796s52pkesFCW_cyn/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  プライバシーポリシー
                </a>
                に同意する
              </span>
              <Required />
            </label>
            <p>
              ご入力いただいた個人情報は、お問い合わせへの回答および関連するご連絡のみに利用し、法令に基づく場合を除き第三者へ提供することはありません。
            </p>
          </div>

          <div className="ct-actions">
            <button
              type="submit"
              className="ct-submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "送信中…" : "送信する"}
            </button>
            <p className="ct-status-wrap" role="status" aria-live="polite">
              {status === "done" && (
                <span className="ct-status ct-status--done">
                  送信しました。担当者より折り返しご連絡いたします。
                </span>
              )}
              {status === "error" && (
                <span className="ct-status ct-status--error">
                  送信に失敗しました。お手数ですがお電話でお問い合わせください。
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
