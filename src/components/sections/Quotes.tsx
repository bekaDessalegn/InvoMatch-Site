const quotes = [
  {
    text: "“I need to know the cooler went up before I leave last week’s price on the door.”",
    from: "Convenience store",
  },
  {
    text: "“The invoice is five pages. I want all five in one place, not five separate pictures.”",
    from: "Grocery receiving",
  },
  {
    text: "“If the case price changed, show me the can, not a number that looks like the whole case exploded.”",
    from: "Gas station",
  },
];

export function Quotes() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="heading">What the work actually sounds like</h2>
        <p className="lead muted intro">
          These are the jobs the product is built around. They are not customer reviews.
        </p>
        <div className="three quotes">
          {quotes.map((quote) => (
            <blockquote key={quote.from}>
              <p className="subheading">{quote.text}</p>
              <footer>{quote.from}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
