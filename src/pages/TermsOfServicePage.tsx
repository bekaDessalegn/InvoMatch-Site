import { LegalPage } from "../components/LegalPage";
import { siteConfig } from "../config/site";

export function TermsOfServicePage() {
  const { appName, contact, terms } = siteConfig;
  return (
    <LegalPage
      title="Terms of Service"
      effectiveDate={terms.effectiveDate}
      lastUpdated={terms.lastUpdated}
      intro={`These terms cover use of the ${appName} app and this website. By creating a store or scanning an invoice, you agree to them.`}
      sections={[
        {
          title: "The service",
          text: "InvoMatch reads invoices you upload, keeps a price history, suggests a shelf price from the margin you set, and helps compare a delivery with the invoice. Extracted text can be wrong. You should check it before you rely on a price or a count.",
        },
        {
          title: "Plans and scans",
          text: "Paid plans include a monthly number of scans. One scan is one invoice read or one delivery check. Unused monthly scans do not roll over. Extra scan packs expire on the date shown in the app. Fees are charged by Stripe.",
        },
        {
          title: "Your content",
          text: "You keep ownership of the invoices and photos you upload. You give us permission to store and process them so the store can use the app.",
        },
        {
          title: "Contact",
          text: `${contact.supportEmail}. These terms are governed by the laws of ${terms.governingLawRegion}.`,
        },
      ]}
    />
  );
}
