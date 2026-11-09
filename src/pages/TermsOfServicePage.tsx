import { siteConfig } from "../config/site";

export function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight">Terms of Service</h1>
      <p className="mt-3 text-sm text-[var(--color-text-muted)]">
        Effective {siteConfig.terms.effectiveDate}. Last updated {siteConfig.terms.lastUpdated}.
      </p>
      <div className="mt-8 space-y-6 text-[15px] leading-7 text-[var(--color-text-muted)]">
        <p>
          These terms cover use of the {siteConfig.appName} app and this website. By creating a store or
          scanning an invoice, you agree to them.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">The service</h2>
        <p>
          InvoMatch reads invoices you upload, keeps a price history, suggests a shelf price from the margin
          you set, and helps compare a delivery with the invoice. Extracted text can be wrong. You should
          check it before you rely on a price or a count.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">Plans and scans</h2>
        <p>
          Paid plans include a monthly number of scans. One scan is one invoice read or one delivery check.
          Unused monthly scans do not roll over. Extra scan packs expire on the date shown in the app.
          Fees are charged by Stripe.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">Your content</h2>
        <p>
          You keep ownership of the invoices and photos you upload. You give us permission to store and
          process them so the store can use the app.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">Contact</h2>
        <p>
          {siteConfig.contact.supportEmail}. These terms are governed by the laws of {siteConfig.terms.governingLawRegion}.
        </p>
      </div>
    </article>
  );
}
