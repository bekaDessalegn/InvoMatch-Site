const notes = [
  {
    quote: "I need to know the cooler went up before I leave last week’s price on the door.",
    role: "Convenience store",
  },
  {
    quote: "The invoice is five pages. I want all five in one place, not five separate pictures.",
    role: "Grocery receiving",
  },
  {
    quote: "If the case price changed, show me the can, not a number that looks like the whole case exploded.",
    role: "Gas station",
  },
];

export function Quotes() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight">What the work actually sounds like</h2>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          These are the jobs the product is built around. They are not customer reviews.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {notes.map((note) => (
            <blockquote key={note.role} className="rounded-3xl bg-[var(--color-background)] p-6">
              <p className="text-lg font-semibold leading-7">“{note.quote}”</p>
              <footer className="mt-4 text-sm font-bold text-[var(--color-primary)]">{note.role}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
