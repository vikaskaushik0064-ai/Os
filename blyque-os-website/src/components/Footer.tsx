import { legalPages } from "../legal/config";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot__note">
          Blyque OS is in active development. Features, visuals and availability shown on this page may change.
        </p>
        <div className="foot__bar">
          <span>Copyright © {new Date().getFullYear()} Blyque. All rights reserved.</span>
          <span className="foot__links">
            <a href="#/software">Software</a>
            {legalPages.map((p) => (
              <a key={p.slug} href={`#/legal/${p.slug}`}>
                {p.title}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
