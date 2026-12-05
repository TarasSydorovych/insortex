"use client";

import { useRef, useState } from "react";
import { isQuoteContactValid, sendQuoteRequest } from "../../../../lib/quoteRequest";
import styles from "../../services/services.module.css";

export default function BerryContactForm({ lng, equipment, labels, labelledBy = "berry-contact-title" }) {
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const phone = String(values.get("phone") ?? "").trim();
    const note = String(values.get("comment") ?? "").trim();

    if (!isQuoteContactValid(name, phone)) {
      setStatus({ kind: "error", text: labels.invalid });
      return;
    }

    inFlight.current = true;
    setSending(true);
    setStatus(null);
    try {
      await sendQuoteRequest({
        name,
        phone,
        comment: [equipment, note].filter(Boolean).join("\n"),
        lang: lng,
        service: equipment,
        subject: labels.subject + " — " + equipment,
      });
      form.reset();
      setStatus({ kind: "success", text: labels.success });
    } catch {
      setStatus({ kind: "error", text: labels.error });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <form className={styles.quoteForm} method="post" onSubmit={submit} aria-busy={sending} aria-labelledby={labelledBy}>
      <fieldset disabled={sending}>
        <div className={styles.formColumns}>
          <label className={styles.field}>
            <span>{labels.name} *</span>
            <input name="name" autoComplete="name" required minLength={2} maxLength={120} />
          </label>
          <label className={styles.field}>
            <span>{labels.phone} *</span>
            <input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} />
          </label>
        </div>
        <label className={styles.field}>
          <span>{labels.comment}</span>
          <textarea name="comment" rows={3} maxLength={2000} />
        </label>
        <p className={styles.formHint}>{labels.required}</p>
        <button className={styles.submit} type="submit">{sending ? labels.sending : labels.submit}</button>
      </fieldset>
      {status && (
        <p className={styles.formStatus} data-status={status.kind} role={status.kind === "error" ? "alert" : "status"}>
          {status.text}
        </p>
      )}
    </form>
  );
}
