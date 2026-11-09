import { Bell, Camera, PackageCheck, Percent, Store, Users } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Scan the invoice",
    body: "Photograph every page, or upload a PDF. InvoMatch reads the supplier, the products, the quantities, and the costs.",
  },
  {
    icon: Bell,
    title: "Price alerts",
    body: "When the same product comes in at a different cost, the change shows in red or green, with a suggested shelf price.",
  },
  {
    icon: PackageCheck,
    title: "Check the delivery",
    body: "Photograph what arrived. Compare it with the invoice and mark matches, shortages, and anything that needs a second look.",
  },
  {
    icon: Percent,
    title: "Your margin, on every alert",
    body: "Set the gross margin you want to keep. A higher supplier cost comes with a new suggested selling price, not a 50% markup mistake.",
  },
  {
    icon: Store,
    title: "One page per supplier",
    body: "Open a vendor and see every invoice on its own row: number, date, amount, status, photos, and products.",
  },
  {
    icon: Users,
    title: "Owner, admin, and staff",
    body: "The owner can manage every invoice. Staff can work the deliveries they created, and verified invoices stay protected.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Everything between the truck and the shelf</h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
          Built for convenience stores, gas stations, and grocery stores that still receive a paper invoice with the delivery.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <feature.icon size={22} />
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
