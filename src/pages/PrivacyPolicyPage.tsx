import { siteConfig } from "../config/site";

export function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="mt-3 text-sm text-[var(--color-text-muted)]">
        Effective {siteConfig.privacy.effectiveDate}. Last updated {siteConfig.privacy.lastUpdated}.
      </p>
      <div className="mt-8 space-y-6 text-[15px] leading-7 text-[var(--color-text-muted)]">
        <p>
          {siteConfig.company.legalName} provides a mobile app that stores invoice photos, parsed line items,
          supplier records, delivery checks, and billing status for a store.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">What we collect</h2>
        <p>
          Account name and email, store name, target margin, team role, invoice images and PDFs, the text
          extracted from those documents, delivery photos, and the subscription status needed to grant scans.
          Payments are processed by Stripe. We do not store full card numbers.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">How we use it</h2>
        <p>
          We use this information to show invoices, price history, suggested shelf prices, and delivery
          comparisons to people in that store. Invoice images may be sent to an AI service to read the document.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">Who can see it</h2>
        <p>
          Owners and admins can see the store’s records. Workers see the invoices and deliveries they are
          allowed to work on. We do not sell store data.
        </p>
        <h2 className="text-xl font-extrabold text-[var(--color-text)]">Contact</h2>
        <p>
          Questions about this policy: {siteConfig.contact.supportEmail}. Primary region: {siteConfig.privacy.primaryRegion}.
        </p>
      </div>
    </article>
  );
}
