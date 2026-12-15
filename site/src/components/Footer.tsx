import { legalConfig, legalPages } from "../legal/config";
import { ThemeToggle } from "./ThemeToggle";

const explore = [
  ["Overview", "#/overview"],
  ["Design", "#/design"],
  ["Features", "#/features"],
  ["Privacy", "#/privacy"],
  ["Tech Specs", "#/specs"],
];

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__top">
          <div className="ft__brand">
            <a href="#/" aria-label="Blyque OS home">
              <img className="ft__logo ft__logo--light" src="/logo-black.png" alt="Blyque" />
              <img className="ft__logo ft__logo--dark" src="/logo-white.png" alt="" />
            </a>
            <p className="ft__tag">A mobile operating system, designed from the ground up.</p>
            <a href="#/get" className="ft__cta">
              Get early access
            </a>
            <p className="ft__mail">
              <a href={`mailto:${legalConfig.supportEmail}`}>{legalConfig.supportEmail}</a>
              <br />
              <a href={`mailto:${legalConfig.contactEmail}`}>{legalConfig.contactEmail}</a>
            </p>
          </div>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <ul>
              {explore.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Software">
            <h4>Software</h4>
            <ul>
              <li>
                <a href="#/software">Blyque OS 1 Beta</a>
              </li>
              <li>
                <a href="#/get">Early access</a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Ecosystem">
            <h4>Ecosystem</h4>
            <ul>
              <li className="ft__soon">
                Blyque ID <em>Soon</em>
              </li>
              <li className="ft__soon">
                Blyque Cloud <em>Soon</em>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h4>Legal</h4>
            <ul>
              {legalPages.map((p) => (
                <li key={p.slug}>
                  <a href={`#/legal/${p.slug}`}>{p.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="ft__bottom">
          <div>
            <p className="ft__copy">Copyright © {new Date().getFullYear()} Blyque. All rights reserved.</p>
            <p className="ft__note">
              Blyque OS is in active development. Features, visuals and availability shown on this site may change.
            </p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
