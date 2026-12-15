import { LegalLayout, Section } from "./LegalLayout";
import { legalConfig as c } from "./config";

export function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer" slug="disclaimer">
      <Section title="General information">
        <p>
          The information on {c.website} is provided for general information only. While we try to keep it accurate and
          current, we make no promise that it is complete, reliable or up to date.
        </p>
      </Section>

      <Section title="Product in development">
        <p>
          {c.product} is still being built. Features, screenshots, designs and specifications shown on this website
          are illustrations of our plans and may change, be delayed or be removed. Nothing on this website is an offer
          or a guarantee that any feature or product will be released.
        </p>
      </Section>

      <Section title="Trademarks">
        <p>
          All product names, logos and brands mentioned belong to their respective owners. {c.company} is an independent
          project and is not affiliated with, endorsed by or sponsored by any other company. The visual style of this
          website is our own interpretation and does not imply any association.
        </p>
      </Section>

      <Section title="External links">
        <p>
          This website may link to third-party sites. We do not control them and are not responsible for their content or
          practices.
        </p>
      </Section>

      <Section title="Use at your own risk">
        <p>
          You use the website and any pre-release software at your own risk. To the extent permitted by law, {c.company}{" "}
          is not liable for any loss or damage arising from reliance on the information or software provided.
        </p>
      </Section>

      <Section title="Contact">
        <p>Questions? Write to <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a>.</p>
      </Section>
    </LegalLayout>
  );
}
