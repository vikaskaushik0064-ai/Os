import { legalPages } from "../legal/config";
import { ThemeToggle } from "./ThemeToggle";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot__note">
          Blyque OS is in active development. Features, visuals and availability shown on this page may change.
        </p>
        <div className="foot__bar">
          <span>Copyright © {new Date().getFullYear()} Blyque. All rights reserved.</span>
          <span className="foot__right">
          <span className="foot__links">
            {/* Placeholders: no destination yet */}
            <a href="#" className="is-placeholder" onClick={(e) => e.preventDefault()}>
              Blyque ID
            </a>
            <a href="#" className="is-placeholder" onClick={(e) => e.preventDefault()}>
              Cloud
            </a>
            <a href="#/software">Software</a>
            {legalPages.map((p) => (
              <a key={p.slug} href={`#/legal/${p.slug}`}>
                {p.title}
              </a>
            ))}
          </span>
          <ThemeToggle />
          </span>
        </div>
      </div>
    </footer>
  );
}
