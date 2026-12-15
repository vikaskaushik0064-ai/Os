import type { CSSProperties } from "react";
import { PhoneMockup } from "../components/PhoneMockup";
import { Cta } from "../components/Cta";
import { Reveal } from "../components/Reveal";

const planned = [
  { title: "Home screen & launcher", body: "App grid, dock and widgets, built for touch." },
  { title: "Lock screen", body: "Adaptive clock, widgets and quiet notifications." },
  { title: "Settings", body: "One searchable app for Wi‑Fi, display, sound and privacy." },
];

export function Software() {
  return (
    <>
      <section className="sw">
        <div className="sw__glow" aria-hidden="true" />
        <div className="sw__text">
          <p className="sw__badge rise" style={{ "--d": "0ms" } as CSSProperties}>
            <i /> Beta
          </p>
          <h1 className="sw__title rise" style={{ "--d": "90ms" } as CSSProperties}>
            Blyque OS 1
          </h1>
          <p className="sw__beta rise" style={{ "--d": "170ms" } as CSSProperties}>
            Beta
          </p>
          <p className="sw__soon rise" style={{ "--d": "260ms" } as CSSProperties}>
            Coming soon.
          </p>
          <div className="rise" style={{ "--d": "350ms" } as CSSProperties}>
            <a href="#/get" className="btn btn--primary">
              Notify me
            </a>
          </div>
        </div>
        <div className="sw__phone rise rise--slow" style={{ "--d": "420ms" } as CSSProperties}>
          <PhoneMockup screen="lock" boot />
        </div>
      </section>

      <section className="sw-plan">
        <div className="wrap">
          <Reveal>
            <h2 className="h2 h2--center">What's coming in the beta.</h2>
          </Reveal>
          <div className="sw-plan__grid">
            {planned.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="sw-plan__card">
                <span className="sw-plan__tag">Planned</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="sw-plan__note">Beta contents and dates may change. Nothing here is final.</p>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
