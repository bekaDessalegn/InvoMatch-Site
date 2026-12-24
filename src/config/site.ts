export const siteConfig = {
  appName: "InvoMatch",
  siteUrl: "https://invomatch.app",
  company: {
    legalName: "Habra LLC",
  },
  contact: {
    supportEmail: "support@invomatch.app",
    responseTime: "We typically respond within 2 business days.",
  },
  /** The home page shows a button for each address. Add Google Play when anyone can open its page, not only testers. */
  appStoreUrl: "https://apps.apple.com/us/app/invomatch/id6804576200" as string,
  playStoreUrl: "" as string,
  footer: {
    product: [
      { href: "/#features", label: "Features" },
      { href: "/#pricing", label: "Plans" },
      { href: "/#stores", label: "Who it's for" },
      { href: "/#download", label: "Download" },
    ],
    legal: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/delete-account", label: "Delete your account" },
    ],
    contact: [
      { href: "/contact", label: "Contact" },
      { href: "mailto:support@invomatch.app", label: "Support" },
    ],
  },
} as const;
