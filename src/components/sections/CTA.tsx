import { Link } from "react-router-dom";

export function CTA() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2 className="heading">Put the next invoice next to the last one.</h2>
          <p className="lead">
            Tell us about the store. We’ll help you get InvoMatch onto the phone that receives the delivery.
          </p>
        </div>
        <Link to="/contact" className="button white">
          Contact InvoMatch
        </Link>
      </div>
    </section>
  );
}
