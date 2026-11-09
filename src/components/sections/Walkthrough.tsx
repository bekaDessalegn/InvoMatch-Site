const steps = [
  {
    image: "/scan-invoice.jpg",
    alt: "A phone held over a supplier invoice",
    kicker: "01",
    title: "Read the invoice",
    body: "Multiple photos of one invoice stay together. Open any page full screen, pinch to zoom, and swipe through the stack.",
  },
  {
    image: "/price-shelf.jpg",
    alt: "A beverage cooler with blank shelf tags",
    kicker: "02",
    title: "Compare the real unit cost",
    body: "A single can is not compared with a full case. When the pack size is known, the alert is the change per selling unit, plus a shelf price that keeps your margin.",
  },
  {
    image: "/delivery-check.jpg",
    alt: "Cases being checked at a store receiving door",
    kicker: "03",
    title: "Confirm what arrived",
    body: "After the delivery is verified, the invoice links straight to the photos and the items that were counted.",
  },
];

export function Walkthrough() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 md:px-6">
        {steps.map((step, index) => (
          <article key={step.title} className="grid items-center gap-8 lg:grid-cols-2">
            <img
              src={step.image}
              alt={step.alt}
              className={`h-72 w-full rounded-3xl object-cover ${index % 2 === 1 ? "lg:order-2" : ""}`}
            />
            <div>
              <p className="text-sm font-bold text-[var(--color-primary)]">{step.kicker}</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">{step.title}</h2>
              <p className="mt-4 text-lg leading-8 text-[var(--color-text-muted)]">{step.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
