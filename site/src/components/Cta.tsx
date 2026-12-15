import { Reveal } from "./Reveal";

/** Bottom-of-page banner. The real sign-up form lives on the Get early access page. */
export function Cta() {
  return (
    <section className="cta" id="get-banner">
      <div className="cta__bg" aria-hidden="true" />
      <div className="wrap wrap--narrow cta__inner">
        <Reveal>
          <h2 className="cta__title">Be the first to try Blyque OS.</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="cta__sub">Join the early access list and we'll let you know when it's ready.</p>
        </Reveal>
        <Reveal delay={200}>
          <a href="#/get" className="btn btn--primary">
            Get early access
          </a>
        </Reveal>
      </div>
    </section>
  );
}
