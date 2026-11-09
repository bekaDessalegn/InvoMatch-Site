import { Link } from "react-router-dom";
import { siteConfig } from "../../config/site";

export function Footer() {
  return (
    <footer className="bg-[var(--color-dark)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <img src={siteConfig.brand.logo} alt="" className="h-8 w-8 rounded-lg bg-white object-contain" />
            <span className="font-extrabold">{siteConfig.appName}</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Scan supplier invoices, catch price changes, and check what actually arrived.
          </p>
        </div>
        <FooterColumn title="Product" links={siteConfig.footer.product} />
        <FooterColumn title="Legal" links={siteConfig.footer.legal} />
        <FooterColumn title="Contact" links={siteConfig.footer.contact} />
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wide text-white/50">{title}</h2>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("mailto:") ? (
              <a href={link.href} className="text-sm text-white/80 hover:text-white">
                {link.label}
              </a>
            ) : (
              <Link to={link.href} className="text-sm text-white/80 hover:text-white">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
