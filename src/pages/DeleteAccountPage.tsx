import { PageTitle } from "../components/PageTitle";
import { siteConfig } from "../config/site";

/** Google Play links here from the app's Data safety section, so it has to work without the app. */
export function DeleteAccountPage() {
  const { supportEmail } = siteConfig.contact;
  const subject = encodeURIComponent("Delete my InvoMatch account");
  const body = encodeURIComponent("Please delete my InvoMatch account.\n\nEmail I sign in with: \nStore name: ");
  return (
    <article className="wrap two legal">
      <PageTitle>Delete your account</PageTitle>
      <div className="page-intro">
        <h1 className="heading">Delete your InvoMatch account</h1>
        <p className="muted">You can do it in the app, or ask us by email.</p>
      </div>
      <div className="legal-text">
        <h2 className="subheading">In the app</h2>
        <ol className="muted">
          <li>Open the menu and choose Account.</li>
          <li>Tap Delete account and confirm. It happens right away.</li>
        </ol>
        <h2 className="subheading">Without the app</h2>
        <p className="muted">
          Write to us from the email address you sign in with, so we know it is you. We delete the account within 30 days
          and tell you when it is done.
        </p>
        <p>
          <a className="button primary" href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}>
            Email {supportEmail}
          </a>
        </p>
        <h2 className="subheading">What gets deleted</h2>
        <ul className="muted">
          <li>Store owners: your login, all your stores, and their invoices, suppliers, deliveries and pictures.</li>
          <li>Admins and workers: your login. Invoices you added stay with the store.</li>
        </ul>
        <h2 className="subheading">What stays</h2>
        <ul className="muted">
          <li>Payment records, for as long as tax law requires.</li>
          <li>If you used the free trial, a one-way code made from your email address, so the trial is used once.</li>
          <li>Backup copies, for a short time.</li>
        </ul>
        <h2 className="subheading">Before you delete</h2>
        <p className="muted">
          Deleting an account does not cancel a paid plan. Cancel it first on the Plan page in the app, or ask us to in the
          same email. If other people are on your team, remove them first.
        </p>
      </div>
    </article>
  );
}
