import { useRef } from "react";
import { Reveal } from "./Reveal";
import * as I from "./Icons";

const cards = [
  { tone: "blue", eyebrow: "Design", title: "Glass that reacts to you.", href: "#/design", icon: <I.Layers /> },
  { tone: "night", eyebrow: "Lock Screen", title: "A clock that adapts to your wallpaper.", href: "#/design", icon: <I.Clock /> },
  { tone: "light", eyebrow: "Settings", title: "One search. Everything found.", href: "#/design", icon: <I.Gear /> },
  { tone: "green", eyebrow: "Privacy", title: "Every app asks first. Every time.", href: "#/privacy", icon: <I.Lock /> },
  { tone: "orange", eyebrow: "Under the hood", title: "No Linux. No Android. All ours.", href: "#/specs", icon: <I.Cpu /> },
  { tone: "violet", eyebrow: "Hardware", title: "Boots on a Raspberry Pi 3B.", href: "#/specs", icon: <I.Bolt /> },
];

/** Apple-style "Explore what's new" rail: snap-scrolling cards. */
export function Highlights() {
  const rail = useRef<HTMLUListElement>(null);
  const go = (d: number) => rail.current?.scrollBy({ left: d * Math.min(520, window.innerWidth * 0.8), behavior: "smooth" });
  return (
    <section className="hl" id="highlights">
      <div className="hl__head wrap">
        <Reveal>
          <h2 className="hl__title">Explore what’s new.</h2>
        </Reveal>
        <div className="hl__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <button type="button" onClick={() => go(1)} aria-label="Next">›</button>
        </div>
      </div>
      <ul className="hl__rail" ref={rail}>
        {cards.map((c) => (
          <li key={c.title} className={`hlc hlc--${c.tone}`}>
            <a href={c.href}>
              <p>{c.eyebrow}</p>
              <h3>{c.title}</h3>
              <span className="hlc__ic">{c.icon}</span>
              <span className="hlc__plus" aria-hidden="true">+</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
