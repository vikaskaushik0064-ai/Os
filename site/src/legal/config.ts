// Fill these in once, and every legal page updates.
export const legalConfig = {
  company: "Blyque",
  product: "Blyque OS",
  website: "https://blyque.in",
  contactEmail: "contract@blyque.in",
  supportEmail: "Sunwol@blyque.in",
  address: "[your registered address], Jaipur, Rajasthan, India",
  lastUpdated: "15 December 2026",
  governingLaw: "India",
  courts: "Jaipur, Rajasthan",
};

export const legalPages = [
  { slug: "privacy", title: "Privacy Policy" },
  { slug: "terms", title: "Terms of Service" },
  { slug: "cookies", title: "Cookie Policy" },
  { slug: "disclaimer", title: "Disclaimer" },
] as const;

export type LegalSlug = (typeof legalPages)[number]["slug"];
