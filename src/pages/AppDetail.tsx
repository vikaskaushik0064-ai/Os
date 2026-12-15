import { appInfo } from "../content";
import { appDetails } from "../appDetails";
import { Cta } from "../components/Cta";
import { Reveal } from "../components/Reveal";

const names = Object.keys(appDetails);
const title = (id: string) => id[0].toUpperCase() + id.slice(1);

export function isAppSlug(s: string) {
  return s in appDetails;
}

export function AppDetail({ id }: { id: string }) {
  const d = appDetails[id];
  const accent = appInfo[id]?.accent ?? "#0a84ff";
  const i = names.indexOf(id);
  const prev = names[(i - 1 + names.length) % names.length];
  const next = names[(i + 1) % names.length];
  const others = names.filter((n) => n !== id);

  return (
    <>
      <div className="page-gap" />
      <article className="ad" style={{ "--accent": accent } as React.CSSProperties}>
        <div className="wrap">
          <a
            className="ad__back"
            href="#/overview"
            onClick={() => {
              try {
                sessionStorage.setItem("blyque-scroll", "apps");
              } catch {
                /* storage can be unavailable */
              }
            }}
          >
            <span aria-hidden="true">‹</span> All apps
          </a>

          <header className="ad__hero">
            <div className="ad__iconwrap">
              <img className="ad__icon" src={`/icons/${id}.png`} alt="" />
            </div>
            <div>
              <p className="ad__status">In development</p>
              <h1 className="ad__title">{title(id)}</h1>
              <p className="ad__tag">{d.tagline}</p>
            </div>
          </header>

          <section className="ad__about">
            <Reveal className="ad__lead">
              <h2>What it does</h2>
              <p>{d.about}</p>
            </Reveal>
            <Reveal delay={80} className="ad__feats">
              <h2>Highlights</h2>
              <ul>
                {d.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section className="ad__diff" aria-labelledby="ad-diff">
            <Reveal>
              <h2 id="ad-diff" className="ad__h2">
                How {title(id)} differs from a normal Android or iOS phone
              </h2>
            </Reveal>
            <div className="ad__table" role="table">
              <div className="ad__row ad__row--head" role="row">
                <span role="columnheader">&nbsp;</span>
                <span role="columnheader">On most phones</span>
                <span role="columnheader">On Blyque OS</span>
              </div>
              {d.diff.map((r, k) => (
                <Reveal key={r.topic} delay={k * 70} className="ad__row">
                  <h3 role="rowheader">{r.topic}</h3>
                  <p className="ad__usual" role="cell">
                    <b>On most phones</b>
                    {r.usual}
                  </p>
                  <p className="ad__ours" role="cell">
                    <b>On Blyque OS</b>
                    {r.ours}
                  </p>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="ad__priv">
            <Reveal className="ad__note">
              <h2>Privacy promise</h2>
              <p>{appInfo[id]?.note}</p>
            </Reveal>
            <Reveal delay={80} className="ad__asks">
              <h2>What it can ask for</h2>
              <ul>
                {d.asks.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Reveal>
          </section>

          <nav className="ad__more" aria-label="Other apps">
            <div className="ad__pn">
              <a href={`#/app/${prev}`}>
                <span aria-hidden="true">‹</span> {title(prev)}
              </a>
              <a href={`#/app/${next}`}>
                {title(next)} <span aria-hidden="true">›</span>
              </a>
            </div>
            <ul className="ad__strip">
              {others.map((o) => (
                <li key={o}>
                  <a href={`#/app/${o}`} aria-label={title(o)}>
                    <img src={`/icons/${o}.png`} alt="" loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="ad__foot">
            Blyque OS and its apps are in active development. This page describes what we are building toward. The
            comparison with Android and iOS is general, and varies by phone, version and app.
          </p>
        </div>
      </article>
      <Cta />
    </>
  );
}
