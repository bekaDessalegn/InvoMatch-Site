import { type FormEvent, useState } from "react";
import { siteConfig } from "../config/site";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const store = String(data.get("store") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`InvoMatch — ${store || "new store"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nStore: ${store}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.contact.supportEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-primary)]">Contact</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Tell us about the store</h1>
      <p className="mt-4 text-lg text-[var(--color-text-muted)]">{siteConfig.contact.responseTime}</p>
      <form onSubmit={onSubmit} className="mt-10 space-y-4 rounded-3xl border border-[var(--color-border)] bg-white p-6">
        <Field label="Name" name="name" />
        <Field label="Email" name="email" type="email" />
        <Field label="Store name" name="store" />
        <label className="block text-sm font-bold">
          How can we help?
          <textarea
            name="message"
            required
            rows={5}
            className="mt-2 w-full rounded-xl border border-[var(--color-border)] px-3 py-2 font-normal"
          />
        </label>
        <button type="submit" className="rounded-full bg-[var(--color-primary)] px-6 py-3 font-bold text-white">
          Send
        </button>
        {sent && (
          <p className="text-sm text-[var(--color-text-muted)]">
            Your email app should open a message to {siteConfig.contact.supportEmail}. Send it from there.
          </p>
        )}
      </form>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        name={name}
        type={type}
        required
        className="mt-2 w-full rounded-xl border border-[var(--color-border)] px-3 py-2 font-normal"
      />
    </label>
  );
}
