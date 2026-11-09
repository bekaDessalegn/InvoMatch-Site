import { Link } from "react-router-dom";

const plans = [
  { name: "Starter", scans: 90, note: "A steady week of invoices and delivery checks." },
  { name: "Standard", scans: 160, note: "More suppliers, and room when a week runs long." },
  { name: "Plus", scans: 250, note: "For stores that receive from a long list of vendors." },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Plans by how much you scan</h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
          One scan is one invoice read or one delivery check, not each photo. Unused monthly scans do not roll over. The monthly price is the one shown at checkout in the app.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
              <h3 className="text-lg font-extrabold">{plan.name}</h3>
              <p className="mt-4 text-4xl font-extrabold text-[var(--color-primary)]">{plan.scans}</p>
              <p className="text-sm font-semibold text-[var(--color-text-muted)]">scans / month</p>
              <p className="mt-4 text-sm leading-6 text-[var(--color-text-muted)]">{plan.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-[var(--color-text-muted)]">
          Extra packs of 1, 5, or 10 scans last 90 days.{" "}
          <Link to="/contact" className="font-bold text-[var(--color-primary)]">
            Ask us which plan fits the store.
          </Link>
        </p>
      </div>
    </section>
  );
}
