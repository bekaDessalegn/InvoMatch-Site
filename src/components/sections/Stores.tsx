const stores = [
  {
    name: "Convenience stores",
    text: "A few distributors, a lot of repeat items, and prices that move a little every week.",
  },
  {
    name: "Gas stations",
    text: "Beverage and snack invoices that need a fast check before the cooler is restocked.",
  },
  {
    name: "Grocery stores",
    text: "More suppliers, more pages, and a record of what each one charged last time.",
  },
];

export function Stores() {
  return (
    <section id="stores" className="section dark">
      <div className="wrap stores">
        <h2 className="heading">Made for the stores that still sign the invoice</h2>
        <div className="stores-list">
          {stores.map((store) => (
            <div key={store.name}>
              <h3 className="subheading">{store.name}</h3>
              <p className="lead">{store.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
