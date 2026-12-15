import { LegalLayout, Section } from "./LegalLayout";
import { legalConfig as c } from "./config";

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" slug="privacy">
      <p>
        This Privacy Policy explains how {c.company} ("we", "us", "our") collects, uses and protects information when
        you visit {c.website} or use {c.product} and related services. By using our website or services you agree to
        the practices described here.
      </p>

      <Section title="1. Information we collect">
        <p>We keep data collection to the minimum needed to run the website and services.</p>
        <ul>
          <li>
            <b>Information you give us:</b> such as your email address when you join the early access list, and any
            details you include when you contact us.
          </li>
          <li>
            <b>Account information:</b> if and when accounts are offered, your name, email address and sign-in
            details.
          </li>
          <li>
            <b>Usage information:</b> basic technical data such as browser type, device type, pages visited and
            approximate region, collected through standard server logs and analytics.
          </li>
          <li>
            <b>Device information (the OS):</b> if you use a build of {c.product}, diagnostic data is only collected
            if you choose to turn it on in Settings.
          </li>
        </ul>
      </Section>

      <Section title="2. How we use information">
        <ul>
          <li>To provide, maintain and improve the website and {c.product}.</li>
          <li>To contact you about early access, updates and support requests you asked for.</li>
          <li>To keep our services secure and to prevent misuse or fraud.</li>
          <li>To meet legal obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section title="3. Legal basis and consent">
        <p>
          We process personal data based on your consent, to perform a service you requested, for our legitimate
          interests in running a secure product, or to comply with law. Where we rely on consent, you can withdraw it at
          any time by contacting us. Withdrawal does not affect processing already done.
        </p>
      </Section>

      <Section title="4. Sharing of information">
        <p>We share information only in these situations:</p>
        <ul>
          <li>
            <b>Service providers</b> who host our website, store data or send email on our behalf, under confidentiality
            obligations.
          </li>
          <li>
            <b>Legal reasons:</b> when required by law, court order or a valid government request, or to protect rights,
            safety and security.
          </li>
          <li>
            <b>Business changes:</b> in a merger, acquisition or sale of assets, with notice to you where required.
          </li>
        </ul>
      </Section>

      <Section title="5. Data retention">
        <p>
          We keep personal information only as long as needed for the purposes above, or as required by law. Early
          access email addresses are kept until you unsubscribe or ask us to delete them.
        </p>
      </Section>

      <Section title="6. Security">
        <p>
          We use reasonable technical and organisational measures to protect your information. No method of storage or
          transmission is completely secure, so we cannot guarantee absolute security.
        </p>
      </Section>

      <Section title="7. Your rights">
        <p>
          Subject to applicable law, including the Digital Personal Data Protection Act, 2023 of India, you may have the
          right to access your personal data, correct or update it, request its erasure, withdraw consent, and nominate
          another person to exercise your rights. To use any of these rights, write to us at <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a>.
        </p>
      </Section>

      <Section title="8. Children">
        <p>
          Our website and services are not directed to children under 18. We do not knowingly collect personal data from
          children without verifiable consent from a parent or guardian. If you believe a child has given us data, please
          contact us and we will delete it.
        </p>
      </Section>

      <Section title="9. International transfers">
        <p>
          Our service providers may process data on servers outside India. Where this happens, we take steps to ensure
          your data is handled in line with this policy and applicable law.
        </p>
      </Section>

      <Section title="10. Changes to this policy">
        <p>
          We may update this policy from time to time. The "Last updated" date at the top shows the latest version. For
          significant changes we will give a clearer notice on the website.
        </p>
      </Section>

      <Section title="11. Contact us">
        <p>
          {c.company}
          <br />
          {c.address}
          <br />
          Email: <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a>
        </p>
      </Section>
    </LegalLayout>
  );
}
