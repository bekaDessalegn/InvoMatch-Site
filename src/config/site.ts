export const siteConfig = {
  appName: "InvoMatch",
  siteUrl: "https://invomatch.app",
  company: {
    legalName: "InvoMatch",
    addressLine: "",
  },
  privacy: {
    effectiveDate: "November 9, 2026",
    lastUpdated: "December 16, 2026",
    primaryRegion: "United States",
  },
  terms: {
    effectiveDate: "November 9, 2026",
    lastUpdated: "November 9, 2026",
    governingLawRegion: "United States",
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
    ],
    contact: [
      { href: "/contact", label: "Contact" },
      { href: "mailto:support@invomatch.app", label: "Support" },
    ],
  },
} as const;
