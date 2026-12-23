"use client";

import { useRef, useState } from "react";
import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { MailIcon, WhatsAppIcon } from "../ui/Icons";

type Form = Content["contact"]["form"];
type Errors = Partial<Record<keyof Form["errors"], string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** No hay servidor: arma el mensaje y abre WhatsApp o el correo del visitante. */
export default function ContactForm({ form }: { form: Form }) {
  const ref = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});

  function send(channel: "whatsapp" | "mail") {
    if (!ref.current) return;
    const data = new FormData(ref.current);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const email = get("email");
    const company = get("company");
    const message = get("message");

    const found: Errors = {};
    if (!name) found.name = form.errors.name;
    if (!EMAIL.test(email)) found.email = form.errors.email;
    if (!message) found.message = form.errors.message;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      ref.current.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const body = [
      form.greeting,
      "",
      `${form.name}: ${name}`,
      ...(company ? [`${form.company}: ${company}`] : []),
      `${form.email}: ${email}`,
      `${form.reason}: ${get("reason")}`,
      "",
      message,
    ].join("\n");

    if (channel === "whatsapp") {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
    }
  }

  const invalid = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });
  const error = (k: keyof Errors) =>
    errors[k] && (
      <p id={`err-${k}`} className="mt-1.5 text-sm font-medium text-danger">
        {errors[k]}
      </p>
    );

  return (
    <form
      ref={ref}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      className="grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-1.5 block font-medium">
          {form.name}
        </label>
        <input id="name" name="name" autoComplete="name" required className="field" {...invalid("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block font-medium">
          {form.company} <span className="font-normal text-muted">({form.optional})</span>
        </label>
        <input id="company" name="company" autoComplete="organization" className="field" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block font-medium">
          {form.email}
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" {...invalid("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="reason" className="mb-1.5 block font-medium">
          {form.reason}
        </label>
        <select id="reason" name="reason" className="field">
          {form.reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block font-medium">
          {form.message}
        </label>
        <textarea id="message" name="message" rows={5} required className="field" {...invalid("message")} />
        {error("message")}
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-primary">
          <WhatsAppIcon />
          {form.whatsapp}
        </button>
        <button type="button" onClick={() => send("mail")} className="btn btn-outline">
          <MailIcon />
          {form.mail}
        </button>
      </div>
      <p className="text-sm text-muted sm:col-span-2">{form.hint}</p>
    </form>
  );
}
