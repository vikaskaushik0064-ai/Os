import { LegalLayout, Section } from "./LegalLayout";
import { legalConfig as c } from "./config";

export function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" slug="cookies">
      <p>
        This Cookie Policy explains how {c.company} uses cookies and similar technologies on {c.website}.
      </p>

      <Section title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device by your browser. Similar technologies, such as local
          storage, work in a comparable way. They help websites remember your settings and understand how the site is
          used.
        </p>
      </Section>

      <Section title="2. How we use them">
        <ul>
          <li>
            <b>Essential:</b> needed for the website to work and stay secure, for example remembering your session.
            These cannot be switched off.
          </li>
          <li>
            <b>Preferences:</b> remember choices such as display settings.
          </li>
          <li>
            <b>Analytics:</b> help us understand which pages are visited and how the site performs. We use this
            information in aggregate to improve the website. Analytics are only enabled if you agree, where the law
            requires it.
          </li>
        </ul>
        <p>We do not use cookies to sell your personal data.</p>
      </Section>

      <Section title="3. Third-party cookies">
        <p>
          Some features, such as embedded content or analytics tools, may set their own cookies. Those providers
          control their cookies under their own policies.
        </p>
      </Section>

      <Section title="4. Managing cookies">
        <p>
          You can block or delete cookies in your browser settings. Doing so may affect how parts of the website work.
          Each browser explains how to do this in its help section.
        </p>
      </Section>

      <Section title="5. Changes">
        <p>We may update this policy as our website changes. The date at the top shows the latest version.</p>
      </Section>

      <Section title="6. Contact">
        <p>Questions about cookies? Write to <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a>.</p>
      </Section>
    </LegalLayout>
  );
}
