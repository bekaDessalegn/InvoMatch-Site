import { Icon } from "../Icon";

const features = [
  {
    icon: "document_scanner",
    title: "Scan the invoice",
    text: "Photograph every page, or upload a PDF. InvoMatch reads the supplier, the products, the quantities, and the costs.",
  },
  {
    icon: "trending_up",
    title: "Price alerts",
    text: "When the same product comes in at a different cost, the change shows in red or green, with a suggested shelf price.",
  },
  {
    icon: "fact_check",
    title: "Check the delivery",
    text: "Photograph what arrived. Compare it with the invoice and mark matches, shortages, and anything that needs a second look.",
  },
  {
    icon: "percent",
    title: "Your margin, on every alert",
    text: "Set the gross margin you want to keep. A higher supplier cost comes with a new suggested selling price, not a 50% markup mistake.",
  },
  {
    icon: "storefront",
    title: "One page per supplier",
    text: "Open a supplier and see every invoice on its own row: number, date, amount, status, photos, and products.",
  },
  {
    icon: "group",
    title: "Owner, admin, and staff",
    text: "The owner can manage every invoice. Staff can work the deliveries they created, and verified invoices stay protected.",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="section tinted">
      <div className="wrap">
        <h2 className="heading">Everything between the truck and the shelf</h2>
        <p className="lead muted intro">
          Built for convenience stores, gas stations, and grocery stores that still receive a paper invoice with the
          delivery.
        </p>
        <div className="features">
          {features.map((feature) => (
            <div key={feature.title}>
              <Icon name={feature.icon} />
              <div>
                <h3>{feature.title}</h3>
                <p className="muted">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
