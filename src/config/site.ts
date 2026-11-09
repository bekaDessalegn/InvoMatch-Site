export const siteConfig = {
  brand: {
    logo: "/logo.png",
  },
  appName: "InvoMatch",
  siteUrl: "https://invomatch.app",
  company: {
    legalName: "InvoMatch",
    addressLine: "",
  },
  privacy: {
    effectiveDate: "November 9, 2026",
    lastUpdated: "November 9, 2026",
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
  appStoreUrl: "",
  playStoreUrl: "",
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
