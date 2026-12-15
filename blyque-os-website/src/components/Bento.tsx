import type { ReactNode } from "react";
import { bento } from "../content";
import { Reveal } from "./Reveal";
import * as I from "./Icons";

const icons: Record<string, ReactNode> = {
  bolt: <I.Bolt />,
  lock: <I.Lock />,
  sparkles: <I.Sparkles />,
  cpu: <I.Cpu />,
  wave: <I.Wave />,
  layers: <I.Layers />,
};

export function Bento() {
  return (
    <section className="bento" id="features">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow eyebrow--center">Features</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="h2 h2--center">Everything you need.</h2>
        </Reveal>
        <div className="bento__grid">
          {bento.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 90} className={`card card--${b.size} card--${b.tone}`}>
              <div className="card__icon">{icons[b.icon]}</div>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
