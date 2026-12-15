import { Reveal } from "./Reveal";

export function Overview() {
  return (
    <section className="overview" id="overview">
      <Reveal>
        <h2 className="overview__line">
          A new kind of mobile OS.
          <br />
          <span className="grad">Simple. Fast. Unmistakably yours.</span>
        </h2>
      </Reveal>
      <Reveal delay={120}>
        <p className="overview__p">
          Blyque OS brings together a refined interface, a responsive core and a clear approach to privacy. It is
          built to feel effortless from the first boot to the thousandth unlock.
        </p>
      </Reveal>
    </section>
  );
}
