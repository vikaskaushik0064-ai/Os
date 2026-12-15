import { bootSteps, limits, roadmap, specGroups, stack, techStats } from "../content";
import { Reveal } from "./Reveal";

function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="ts__head">
      <Reveal>
        <p className="eyebrow eyebrow--center">{eyebrow}</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="h2 h2--center">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={140}>
          <p className="ts__sub">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

const label = { done: "Working", now: "In progress", next: "Planned" } as const;

export function Specs() {
  return (
    <section className="specs ts" id="specs">
      <div className="wrap">
        <Head
          eyebrow="Tech Specs"
          title="Under the hood."
          sub="Blyque OS is not a skin on another system. It is written from the first instruction at boot to the last pixel on screen."
        />

        <div className="ts__stats">
          {techStats.map((s, i) => (
            <Reveal key={s.value} delay={i * 70} className="ts__stat">
              <b>{s.value}</b>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>

        <div className="ts__block">
          <Head eyebrow="Architecture" title="Six layers. One job each." sub="Each layer only talks to the one below it, which keeps the system small and easy to reason about." />
          <div className="ts__arch">
            <p className="ts__edge ts__edge--top">What you see and touch</p>
            <ol className="ts__stack">
              {stack.map((l, i) => (
                <Reveal
                  as="li"
                  key={l.name}
                  delay={i * 60}
                  className="ts__layer"
                  style={{ "--t": (i / (stack.length - 1)).toFixed(2) }}
                >
                  <div className="ts__lhead">
                    <span className="ts__depth" aria-label={`Layer ${stack.length - i}`}>
                      L{stack.length - i}
                    </span>
                    <h3>{l.name}</h3>
                  </div>
                  <p>{l.body}</p>
                  <ul className="ts__tags" aria-label={`${l.name} contains`}>
                    {l.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
            <p className="ts__edge ts__edge--bottom">Bare hardware</p>
          </div>
        </div>

        <div className="ts__block">
          <Head eyebrow="How it works" title="From power button to lock screen." />
          <ol className="ts__flow">
            {bootSteps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80}>
                <span className="ts__n">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="ts__block">
          <Head eyebrow="Specifications" title="The details." />
          <div className="ts__grid">
            {specGroups.map((g, gi) => (
              <Reveal key={g.group} delay={(gi % 2) * 80} className="specs__group">
                <h3>{g.group}</h3>
                <dl>
                  {g.rows.map(([k, v]) => (
                    <div className="specs__row" key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="ts__block">
          <Head eyebrow="Roadmap" title="What gets built, in order." />
          <ol className="ts__road">
            {roadmap.map((r, i) => (
              <Reveal as="li" key={r.phase} delay={i * 60} className={`ts__step ts__step--${r.status}`}>
                <span className="ts__dot" />
                <div>
                  <p className="ts__phase">
                    {r.phase} <em>{label[r.status]}</em>
                  </p>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="ts__limits">
          <h3>Honest status</h3>
          <ul>
            {limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
