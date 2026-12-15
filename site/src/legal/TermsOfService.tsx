import { LegalLayout, Section } from "./LegalLayout";
import { legalConfig as c } from "./config";

export function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service" slug="terms">
      <p>
        These Terms of Service ("Terms") govern your use of {c.website}, {c.product} and related services provided by{" "}
        {c.company}. By accessing or using them, you agree to these Terms. If you do not agree, please do not use them.
      </p>

      <Section title="1. Eligibility">
        <p>
          You must be at least 18 years old, or have the consent of a parent or guardian, and be legally able to enter
          into a binding contract under Indian law.
        </p>
      </Section>

      <Section title="2. Early access and pre-release software">
        <p>
          {c.product} is under active development. Any builds, previews or demos are provided for evaluation, may
          contain bugs, and may change or be withdrawn at any time. Do not rely on pre-release software for important
          data or critical tasks, and keep your own backups.
        </p>
      </Section>

      <Section title="3. Your account">
        <p>
          If accounts are offered, you are responsible for keeping your credentials confidential and for all activity
          under your account. Tell us promptly if you suspect unauthorised use.
        </p>
      </Section>

      <Section title="4. Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>break any applicable law or infringe the rights of others;</li>
          <li>attempt to gain unauthorised access to our systems, data or other users' accounts;</li>
          <li>introduce malware or interfere with the normal working of the services;</li>
          <li>reverse engineer, decompile or copy the services except where the law or a licence expressly allows it;</li>
          <li>use the services to send spam or to harass, defraud or harm anyone.</li>
        </ul>
      </Section>

      <Section title="5. Intellectual property">
        <p>
          The {c.product} name, logo, design, text and software are owned by {c.company} or its licensors and are
          protected by intellectual property laws. We grant you a limited, non-exclusive, non-transferable, revocable
          licence to use the services for your personal use under these Terms. Third-party and open-source components
          remain under their own licences.
        </p>
      </Section>

      <Section title="6. Feedback">
        <p>
          If you send us suggestions or feedback, you allow us to use them freely without obligation or compensation to
          you.
        </p>
      </Section>

      <Section title="7. Third-party services">
        <p>
          The services may link to or work with third-party websites and services. We are not responsible for their
          content, policies or practices.
        </p>
      </Section>

      <Section title="8. Disclaimer of warranties">
        <p>
          The services are provided "as is" and "as available", without warranties of any kind, express or implied,
          including merchantability, fitness for a particular purpose and non-infringement, to the extent permitted by
          law. We do not promise that the services will be uninterrupted, secure or error-free.
        </p>
      </Section>

      <Section title="9. Limitation of liability">
        <p>
          To the maximum extent permitted by law, {c.company} will not be liable for any indirect, incidental, special
          or consequential damages, or for loss of data, profits or goodwill, arising from your use of the services. Our
          total liability for any claim is limited to the amount you paid us for the services in the 12 months before the
          claim, or INR 1,000 if you paid nothing.
        </p>
      </Section>

      <Section title="10. Indemnity">
        <p>
          You agree to indemnify {c.company} against claims, losses and expenses (including reasonable legal fees) that
          result from your breach of these Terms or misuse of the services.
        </p>
      </Section>

      <Section title="11. Suspension and termination">
        <p>
          We may suspend or end your access if you breach these Terms or if needed to protect the services or other
          users. You may stop using the services at any time.
        </p>
      </Section>

      <Section title="12. Changes to the Terms">
        <p>
          We may update these Terms from time to time. Continued use of the services after an update means you accept the
          revised Terms.
        </p>
      </Section>

      <Section title="13. Governing law and disputes">
        <p>
          These Terms are governed by the laws of {c.governingLaw}. Subject to applicable law, the courts at{" "}
          {c.courts} have exclusive jurisdiction over any dispute arising from these Terms or the services.
        </p>
      </Section>

      <Section title="14. Contact">
        <p>
          Questions about these Terms? Write to <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a> or {c.address}.
        </p>
      </Section>
    </LegalLayout>
  );
}
