import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../config/site";

const links = [
  { to: "/#features", label: "Features" },
  { to: "/#pricing", label: "Plans" },
  { to: "/#stores", label: "Stores" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={siteConfig.brand.logo} alt="" className="h-9 w-9 rounded-xl bg-white object-contain" />
          <span className="text-lg font-extrabold tracking-tight text-[var(--color-primary)]">
            {siteConfig.appName}
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
          >
            Talk to us
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-text)] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-[var(--color-border)] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="font-semibold" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[var(--color-primary)] px-4 py-3 text-center font-bold text-white"
            >
              Talk to us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
