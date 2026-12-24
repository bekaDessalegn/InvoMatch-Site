import counts from "../../assets/app-counts.webp";
import { siteConfig } from "../../config/site";
import { Phone } from "../Phone";

export function Download() {
  const { appStoreUrl, playStoreUrl } = siteConfig;
  return (
    <section id="download" className="section tinted download">
      <div className="wrap">
        <div className="download-copy">
          <h2 className="heading">Download the app</h2>
          <p className="lead muted">
            Put InvoMatch on the phone you use in the back room, then photograph your next invoice. The app is free to
            download, and you choose a plan inside it.
          </p>
          <div className="stores-buttons">
            <StoreButton url={appStoreUrl} store="App Store" devices="iPhone and iPad" />
            <StoreButton url={playStoreUrl} store="Google Play" devices="Android" />
          </div>
        </div>
        <Phone src={counts} alt="The InvoMatch app comparing what arrived with what the invoice says" />
      </div>
    </section>
  );
}

/** A link once its address is in src/config/site.ts. Until then it says the app is on its way. */
function StoreButton({ url, store, devices }: { url: string; store: string; devices: string }) {
  if (!url) {
    return (
      <p className="store-button soon">
        <small>{devices}</small>
        Coming soon
      </p>
    );
  }
  return (
    <a href={url} className="store-button">
      <small>Download for {devices}</small>
      {store}
    </a>
  );
}
