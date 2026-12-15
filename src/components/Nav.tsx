import { useEffect, useState } from "react";
import { navLinks } from "../content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="nav">
        <nav className="nav__inner" aria-label="Main">
          <a href="#/" className="nav__logo" aria-label="Blyque OS home">
            <img className="nav__mark" src="/logo-white.png" alt="Blyque" width="24" height="24" />
          </a>
          <ul className="nav__links">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={hash === l.href ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#/get" className="nav__cta">
            Get Blyque
          </a>
          <button
            className={`nav__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <i />
            <i />
          </button>
        </nav>
      </header>
      <div className={`sheet ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${open ? 80 + i * 45 : 0}ms` }}>
              <a href={l.href} aria-current={hash === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li style={{ transitionDelay: `${open ? 80 + navLinks.length * 45 : 0}ms` }}>
            <a href="#/get" onClick={() => setOpen(false)}>
              Get Blyque
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
