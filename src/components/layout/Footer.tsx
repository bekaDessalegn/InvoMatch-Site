import { Link } from "react-router-dom";
import { siteConfig } from "../../config/site";
import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <Logo height={30} color="#fff" />
              {siteConfig.appName}
            </Link>
            <p className="footer-about">Scan supplier invoices, catch price changes, and check what actually arrived.</p>
          </div>
          <FooterColumn title="Product" links={siteConfig.footer.product} />
          <FooterColumn title="Legal" links={siteConfig.footer.legal} />
          <FooterColumn title="Contact" links={siteConfig.footer.contact} />
        </div>
        <p className="footer-note">
          © {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("mailto:") ? (
              <a href={link.href}>{link.label}</a>
            ) : (
              <Link to={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
