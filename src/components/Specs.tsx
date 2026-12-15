import { specs } from "../content";
import { Reveal } from "./Reveal";

export function Specs() {
  return (
    <section className="specs" id="specs">
      <div className="wrap wrap--narrow">
        <Reveal>
          <h2 className="h2 h2--center">Tech Specs</h2>
        </Reveal>
        {specs.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 80} className="specs__group">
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
    </section>
  );
}
