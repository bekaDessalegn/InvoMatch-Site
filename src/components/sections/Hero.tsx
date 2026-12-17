import { Link } from "react-router-dom";
import alerts from "../../assets/app-alerts.webp";
import { siteConfig } from "../../config/site";
import { Icon } from "../Icon";
import { Phone } from "../Phone";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <h1 className="display">Catch a price change before it sits on the shelf.</h1>
          <p className="lead">
            Photograph the invoice, confirm the delivery, and see which items cost more than last time. InvoMatch
            suggests a shelf price that keeps the margin you chose.
          </p>
          <div className="actions">
            <StoreLinks />
            <Link to="/contact" className="button white">
              Talk to us
            </Link>
            <Link to="/#how" className="button ghost">
              See how it works
              <Icon name="arrow_downward" />
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <Invoice
            position="first"
            number="INV-19877"
            date="Nov 18"
            lines={[
              ["Cola 12 oz, case of 24", "$13.92", "low"],
              ["Energy Drink, case of 12", "$20.64", ""],
            ]}
          />
          <span className="hero-arrow">
            <Icon name="arrow_downward" />
          </span>
          <Invoice
            position="second"
            number="INV-20418"
            date="Dec 15"
            lines={[
              ["Cola 12 oz, case of 24", "$15.84", "high"],
              ["Energy Drink, case of 12", "$22.68", "high"],
            ]}
          />
          <Phone
            src={alerts}
            alt="The InvoMatch app listing four price changes, with Cola up from $0.58 to $0.66"
            eager
          />
        </div>
      </div>
    </section>
  );
}

/** Shown once the store addresses are filled in src/config/site.ts. */
function StoreLinks() {
  const { appStoreUrl, playStoreUrl } = siteConfig;
  return (
    <>
      {appStoreUrl && (
        <a href={appStoreUrl} className="button white">
          Get the iPhone app
        </a>
      )}
      {playStoreUrl && (
        <a href={playStoreUrl} className="button white">
          Get the Android app
        </a>
      )}
    </>
  );
}

function Invoice({
  position,
  number,
  date,
  lines,
}: {
  position: "first" | "second";
  number: string;
  date: string;
  lines: [item: string, price: string, mark: string][];
}) {
  return (
    <div className={`invoice ${position}`}>
      <div className="invoice-head">
        <span>
          Cascade Beverage Co.<small>{number}</small>
        </span>
        {date}
      </div>
      {lines.map(([item, price, mark]) => (
        <div key={item} className={mark || undefined}>
          <span>{item}</span>
          {price}
        </div>
      ))}
    </div>
  );
}
