import { LegalPage } from "../components/LegalPage";
import { siteConfig } from "../config/site";

export function PrivacyPolicyPage() {
  const { company, contact, privacy } = siteConfig;
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate={privacy.effectiveDate}
      lastUpdated={privacy.lastUpdated}
      intro={`${company.legalName} provides a mobile app that stores invoice photos, parsed line items, supplier records, delivery checks, and billing status for a store.`}
      sections={[
        {
          title: "What we collect",
          text: "Account name and email, store name, target margin, team role, invoice images and PDFs, the text extracted from those documents, delivery photos, and the subscription status needed to grant scans. If you sign in with Google or Apple, we receive your name and email address from them, and Google also shares your profile picture. Payments are processed by Stripe. We do not store full card numbers.",
        },
        {
          title: "How we use it",
          text: "We use this information to show invoices, price history, suggested shelf prices, and delivery comparisons to people in that store. Invoice images may be sent to an AI service to read the document.",
        },
        {
          title: "Who can see it",
          text: "Owners and admins can see the store’s records. Workers see the invoices and deliveries they are allowed to work on. We do not sell store data.",
        },
        {
          title: "Deleting your account",
          text: "You can delete your account in the app, under Account. If the store used a free trial, we keep a one-way code made from the owner’s email address, so the trial is used once.",
        },
        {
          title: "Contact",
          text: `Questions about this policy: ${contact.supportEmail}. Primary region: ${privacy.primaryRegion}.`,
        },
      ]}
    />
  );
}
