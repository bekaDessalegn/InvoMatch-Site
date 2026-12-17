import alerts from "../../assets/app-alerts.webp";
import counts from "../../assets/app-counts.webp";
import review from "../../assets/app-review.webp";
import { Phone } from "../Phone";

const steps = [
  {
    image: review,
    alt: "App screen for reviewing a scanned invoice",
    title: "1. Read the invoice",
    text: "Multiple photos of one invoice stay together. Open any page full screen, pinch to zoom, and swipe through the stack.",
  },
  {
    image: alerts,
    alt: "App screen comparing last cost with this cost",
    title: "2. Compare the real unit cost",
    text: "A single can is not compared with a full case. When the pack size is known, the alert is the change per selling unit, plus a shelf price that keeps your margin.",
  },
  {
    image: counts,
    alt: "App screen for checking delivered counts",
    title: "3. Confirm what arrived",
    text: "After the delivery is verified, the invoice links straight to the photos and the items that were counted.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="wrap">
        <h2 className="heading">Scan it, compare it, count it</h2>
        <div className="three">
          {steps.map((step) => (
            <article key={step.title} className="step">
              <div className="step-image">
                <Phone src={step.image} alt={step.alt} />
              </div>
              <h3 className="subheading">{step.title}</h3>
              <p className="muted">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
