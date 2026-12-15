import type { Feature } from "../content";
import { GlassLab, LockLab, SettingsLab } from "./Labs";
import { Reveal } from "./Reveal";

export function FeatureSection({ f, flip }: { f: Feature; flip: boolean }) {
  return (
    <section className={`feat feat--${f.tone} ${flip ? "feat--flip" : ""}`} id={f.id}>
      <div className="feat__inner">
        <div className="feat__copy">
          <Reveal>
            <p className="eyebrow">{f.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">{f.title}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">{f.body}</p>
          </Reveal>
        </div>
        <Reveal delay={120} className="feat__device">
          {f.screen === "home" ? <GlassLab /> : f.screen === "lock" ? <LockLab /> : <SettingsLab />}
        </Reveal>
      </div>
    </section>
  );
}
