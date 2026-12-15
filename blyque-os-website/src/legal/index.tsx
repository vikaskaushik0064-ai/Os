import type { ReactNode } from "react";
import { PrivacyPolicy } from "./PrivacyPolicy";
import { TermsOfService } from "./TermsOfService";
import { CookiePolicy } from "./CookiePolicy";
import { Disclaimer } from "./Disclaimer";
import type { LegalSlug } from "./config";

export const legalRoutes: Record<LegalSlug, () => ReactNode> = {
  privacy: () => <PrivacyPolicy />,
  terms: () => <TermsOfService />,
  cookies: () => <CookiePolicy />,
  disclaimer: () => <Disclaimer />,
};

export function isLegalSlug(s: string): s is LegalSlug {
  return s in legalRoutes;
}
