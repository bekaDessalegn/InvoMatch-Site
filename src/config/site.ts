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
  /** Fill these in when the app is public. The home page then shows a button for each. */
  appStoreUrl: "" as string,
  playStoreUrl: "" as string,
  footer: {
    product: [
      { href: "/#features", label: "Features" },
      { href: "/#pricing", label: "Plans" },
      { href: "/#stores", label: "Who it's for" },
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
