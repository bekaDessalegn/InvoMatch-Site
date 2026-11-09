import { Link } from "react-router-dom";

export function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="rounded-[2rem] bg-[var(--color-primary)] px-8 py-14 text-white md:px-14">
          <h2 className="max-w-xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Put the next invoice next to the last one.
          </h2>
          <p className="mt-4 max-w-xl text-white/80">
            Tell us about the store. We’ll help you get InvoMatch onto the phone that receives the delivery.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-bold text-[var(--color-primary)]"
          >
            Contact InvoMatch
          </Link>
        </div>
      </div>
    </section>
  );
}
