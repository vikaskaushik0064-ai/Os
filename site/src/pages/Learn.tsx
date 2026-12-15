import { useEffect } from "react";
import { appInfo, faqs, pillars, whoFor } from "../content";
import { Cta } from "../components/Cta";
import { NextUp } from "../components/NextUp";
import { Overview } from "../components/Overview";
import { Reveal } from "../components/Reveal";

function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="ln__head">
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

const apps = Object.keys(appInfo);

export function Learn() {
  // Coming back from an app page: land on the apps grid instead of the top.
  useEffect(() => {
    let go = false;
    try {
      go = sessionStorage.getItem("blyque-scroll") === "apps";
      sessionStorage.removeItem("blyque-scroll");
    } catch {
      /* ignore */
    }
    if (!go) return;
    const t = window.setTimeout(() => document.getElementById("apps")?.scrollIntoView(), 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <div className="page-gap" />
      <Overview />

      <section className="ln ln--gray">
        <div className="wrap">
          <Head eyebrow="What it is" title="Four ideas behind Blyque OS." />
          <div className="ln__pillars">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80} className="ln__card">
                <span className="ln__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ln">
        <div className="wrap ln__why">
          <Reveal>
            <p className="eyebrow">Why we are building it</p>
            <h2 className="h2">Own every layer. Keep it simple.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Most phone software sits on top of layers of code that nobody on the team fully controls. We wanted a system small
              enough to understand end to end, so it can be fast, calm and private by design rather than by patch.
            </p>
            <p className="lead">
              Blyque OS starts at the first instruction after power-on and goes all the way to the last pixel on screen. That
              is a lot of work, and we are doing it in the open, one phase at a time.
            </p>
            <a href="#/specs" className="btn btn--link">
              See the full plan <span aria-hidden="true">›</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="ln ln--gray" id="apps">
        <div className="wrap">
          <Head
            eyebrow="Apps"
            title="Everything you need, built in."
            sub="Twenty first-party apps are being designed for Blyque OS. They are under development, and each one follows the same privacy rules. Tap any app to see what it does and how it differs from a normal phone."
          />
          <div className="ln__apps">
            {apps.map((a, i) => (
              <Reveal key={a} delay={(i % 5) * 50} className="ln__appw">
                <a className="ln__app" href={`#/app/${a}`}>
                  <img src={`/icons/${a}.png`} alt="" loading="lazy" />
                  <span>{a[0].toUpperCase() + a.slice(1)}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ln">
        <div className="wrap">
          <Head eyebrow="Who it is for" title="Made for people who care how it works." />
          <div className="ln__who">
            {whoFor.map((w, i) => (
              <Reveal key={w.title} delay={i * 70} className="ln__card">
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ln ln--gray">
        <div className="wrap wrap--narrow">
          <Head eyebrow="Questions" title="Good to know." />
          <div className="ln__faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <NextUp slug="overview" />
      <Cta />
    </>
  );
}
