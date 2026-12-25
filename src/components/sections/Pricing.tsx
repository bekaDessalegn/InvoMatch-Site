import { Link } from "react-router-dom";

const plans = [
  { name: "Starter", scans: 90, note: "A steady week of invoices and delivery checks." },
  { name: "Standard", scans: 160, note: "More suppliers, and room when a week runs long." },
  { name: "Plus", scans: 250, note: "For stores that receive from a long list of suppliers." },
];

export function Pricing() {
  return (
    <section id="pricing" className="section tinted">
      <div className="wrap">
        <h2 className="heading">Plans by how much you scan</h2>
        <p className="lead muted intro">
          One scan is one invoice read or one delivery check, not each photo. Unused monthly scans do not roll over.
          Each store has its own plan. The monthly price is the one shown at checkout in the app. Plans renew every month until you cancel in the app.
        </p>
        <div className="plans">
          {plans.map((plan) => (
            <article key={plan.name}>
              <h3>{plan.name}</h3>
              <p className="muted">
                <b>{plan.scans}</b> scans a month
              </p>
              <p className="muted">{plan.note}</p>
            </article>
          ))}
        </div>
        <p className="muted">
          Extra packs of 1, 5, or 10 scans last 90 days.{" "}
          <Link to="/contact" className="text-link">
            Ask us which plan fits the store.
          </Link>
        </p>
      </div>
    </section>
  );
}
