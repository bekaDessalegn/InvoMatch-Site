import { type FormEvent, useState } from "react";
import { PageTitle } from "../components/PageTitle";
import { siteConfig } from "../config/site";

type FieldName = "name" | "email" | "store" | "message";

const problems: Record<FieldName, string> = {
  name: "Enter your name",
  email: "Enter a valid email",
  store: "Enter the store name",
  message: "Tell us how we can help",
};

export function ContactPage() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sent, setSent] = useState(false);
  const { supportEmail, responseTime } = siteConfig.contact;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: FieldName) => String(data.get(name) ?? "").trim();

    const found: Partial<Record<FieldName, string>> = {};
    for (const name of Object.keys(problems) as FieldName[]) {
      const valid = name === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value(name)) : value(name) !== "";
      if (!valid) found[name] = problems[name];
    }
    setErrors(found);
    setSent(false);

    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = encodeURIComponent(`InvoMatch: ${value("store")}`);
    const body = encodeURIComponent(
      `Name: ${value("name")}\nEmail: ${value("email")}\nStore: ${value("store")}\n\n${value("message")}`,
    );
    window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field = (name: FieldName) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: FieldName) =>
    errors[name] && (
      <span id={`${name}-error`} className="field-error">
        {errors[name]}
      </span>
    );

  return (
    <div className="tinted">
      <PageTitle>Contact</PageTitle>
      <div className="wrap two">
        <div className="page-intro">
          <h1 className="display">Tell us about the store</h1>
          <p className="lead muted">{responseTime}</p>
          <a className="subheading text-link" href={`mailto:${supportEmail}`}>
            {supportEmail}
          </a>
        </div>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <label htmlFor="name">
            Name
            <input {...field("name")} autoComplete="name" />
            {error("name")}
          </label>
          <label htmlFor="email">
            Email
            <input {...field("email")} type="email" autoComplete="email" placeholder="you@yourstore.com" />
            {error("email")}
          </label>
          <label htmlFor="store">
            Store name
            <input {...field("store")} autoComplete="organization" placeholder="Main Street Market" />
            {error("store")}
          </label>
          <label htmlFor="message">
            How can we help?
            <textarea
              {...field("message")}
              placeholder="Tell us what you receive and how many suppliers you buy from."
            />
            {error("message")}
          </label>
          <div>
            <button type="submit" className="button primary">
              Send
            </button>
          </div>
          <div role="status">
            {sent && (
              <p className="form-sent">
                Your email app should open with this message ready. Send it from there, or write to {supportEmail}.
              </p>
            )}
          </div>
          <p className="small muted">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </div>
  );
}
