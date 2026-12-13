"use client";

import { FormEvent, useState } from "react";
import type { SiteText } from "@/lib/content";

const FALLBACK_ENDPOINT = "https://formspree.io/f/xyezdavk";

export default function ContactForm({ text }: { text: SiteText }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || FALLBACK_ENDPOINT;
    const form = event.currentTarget;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          _subject: "TLN FPV — price list request",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send message.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        {text.formName}
        <input name="name" type="text" placeholder={text.formNamePlaceholder} required />
      </label>

      <label>
        {text.formEmail}
        <input name="email" type="email" placeholder="you@example.com" required />
      </label>

      <label>
        {text.formMessage}
        <textarea
          name="message"
          rows={6}
          placeholder={text.formMessagePlaceholder}
          required
        />
      </label>

      <button
        type="submit"
        className="button button-primary submit-button"
        disabled={status === "sending"}
      >
        {status === "sending" ? text.formSending : text.formSend}
      </button>

      {status === "success" && <p className="form-success">{text.formSuccess}</p>}
      {status === "error" && <p className="form-error">{text.formError}</p>}
    </form>
  );
}
