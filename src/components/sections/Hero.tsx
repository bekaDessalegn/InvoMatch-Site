import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-primary)]">
            For stores that live on supplier invoices
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Catch a price change{" "}
            <span className="text-[var(--color-primary)]">before it sits on the shelf.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--color-text-muted)]">
            Photograph the invoice, confirm the delivery, and see which items cost more than last time.
            InvoMatch suggests a shelf price that keeps the margin you chose.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-[var(--color-primary)] px-6 py-3 font-bold text-white hover:bg-[var(--color-primary-dark)]"
            >
              Talk to us
            </Link>
            <a
              href="#features"
              className="rounded-full border border-[var(--color-border)] bg-white px-6 py-3 font-bold text-[var(--color-text)]"
            >
              See how it works
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[2rem] bg-[var(--color-primary-light)]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-white shadow-xl">
            <img src="/hero-backroom.jpg" alt="A supplier invoice on the counter in a store stockroom" className="h-72 w-full object-cover" />
            <div className="p-5">
              <p className="text-sm font-bold text-[var(--color-primary)]">Same item. New cost.</p>
              <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">
                Compare the latest invoice with the last one, even when the supplier name on the scan is different.
              </p>
            </div>
          </div>
        </div>
      </div>
      <a href="#features" className="mt-10 flex justify-center text-[var(--color-text-subtle)]" aria-label="Scroll to features">
        <ChevronDown />
      </a>
    </section>
  );
}
