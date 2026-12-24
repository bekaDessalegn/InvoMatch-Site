import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteConfig } from "../../config/site";
import { Icon } from "../Icon";
import { Logo } from "../Logo";

const links = [
  { to: "/#features", label: "Features" },
  { to: "/#pricing", label: "Plans" },
  { to: "/#stores", label: "Stores" },
  { to: "/#download", label: "Download" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const here = pathname + hash;
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    // The menu covers the page, so the page behind it should not scroll.
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 861px)");
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const items = links.map((link) => (
    <Link key={link.to} to={link.to} aria-current={here === link.to ? "page" : undefined} onClick={close}>
      {link.label}
    </Link>
  ));

  return (
    <header className="header">
      <div className="wrap">
        <Link to="/" className="brand" onClick={close}>
          <Logo height={32} />
          {siteConfig.appName}
        </Link>
        <nav className="nav" aria-label="Main">
          {items}
          <Link to="/contact" className="button primary">
            Talk to us
          </Link>
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!open}>
        {items}
        <Link to="/contact" className="button primary" onClick={close}>
          Talk to us
        </Link>
      </nav>
    </header>
  );
}
