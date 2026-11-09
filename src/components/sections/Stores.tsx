const stores = [
  { title: "Convenience stores", body: "A few distributors, a lot of repeat items, and prices that move a little every week." },
  { title: "Gas stations", body: "Beverage and snack invoices that need a fast check before the cooler is restocked." },
  { title: "Grocery stores", body: "More suppliers, more pages, and a record of what each vendor charged last time." },
];

export function Stores() {
  return (
    <section id="stores" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:px-6 lg:grid-cols-2">
        <img src="/store-counter.jpg" alt="A small store checkout counter" className="h-80 w-full rounded-3xl object-cover" />
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Made for the stores that still sign the invoice</h2>
          <div className="mt-8 space-y-5">
            {stores.map((store) => (
              <div key={store.title}>
                <h3 className="font-extrabold">{store.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">{store.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
