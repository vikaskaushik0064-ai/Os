import { privacyPoints } from "../content";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal } from "./Reveal";

export function Privacy() {
  return (
    <section className="priv" id="privacy">
      <div className="wrap priv__grid">
        <div className="priv__copy">
          <Reveal>
            <p className="eyebrow">Privacy</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">Your data. Your device. Your call.</h2>
          </Reveal>
          <ul className="priv__list">
            {privacyPoints.map((p, i) => (
              <Reveal as="li" key={p.title} delay={160 + i * 90}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={150} className="priv__device">
          <PhoneMockup screen="control" />
        </Reveal>
      </div>
    </section>
  );
}
