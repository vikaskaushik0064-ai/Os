import type { CSSProperties } from "react";
import { useScrollY } from "../hooks/useScrollY";
import { PhoneMockup } from "./PhoneMockup";
import { Chevron } from "./Icons";

export function Hero() {
  const y = useScrollY();
  // Phone rises and settles as the user scrolls through the hero.
  const p = Math.min(1, Math.max(0, y / 700));
  const phoneStyle: CSSProperties = {
    transform: `translateY(${-p * 40}px) scale(${1 - p * 0.06})`,
    opacity: 1 - p * 0.35,
  };
  const textStyle: CSSProperties = {
    transform: `translateY(${p * 60}px)`,
    opacity: 1 - p * 1.6,
  };

  return (
    <section className="hero" id="top">
      <div className="hero__text" style={textStyle}>
        <p className="hero__eyebrow rise" style={{ "--d": "0ms" } as CSSProperties}>
          Introducing
        </p>
        <h1 className="hero__title rise" style={{ "--d": "90ms" } as CSSProperties}>
          Blyque OS
        </h1>
        <p className="hero__sub rise" style={{ "--d": "190ms" } as CSSProperties}>
          A mobile operating system, designed from the ground up.
        </p>
        <div className="hero__ctas rise" style={{ "--d": "290ms" } as CSSProperties}>
          <a href="#/get" className="btn btn--primary">
            Get early access
          </a>
          <a href="#/overview" className="btn btn--link">
            Learn more <Chevron width="14" height="14" strokeWidth={2.600} />
          </a>
        </div>
      </div>
      <div className="hero__phone rise rise--slow" style={{ "--d": "380ms", ...phoneStyle } as CSSProperties}>
        <PhoneMockup screen="home" />
        <div className="hero__glow" aria-hidden="true" />
      </div>
    </section>
  );
}
