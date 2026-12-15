import type { ReactNode } from "react";
import { legalConfig, legalPages } from "./config";

interface Props {
  title: string;
  slug: string;
  children: ReactNode;
}

export function LegalLayout({ title, slug, children }: Props) {
  return (
    <section className="legal">
      <div className="wrap wrap--narrow">
        <p className="eyebrow">Legal</p>
        <h1 className="legal__title">{title}</h1>
        <p className="legal__meta">Last updated: {legalConfig.lastUpdated}</p>
        <nav className="legal__tabs" aria-label="Legal pages">
          {legalPages.map((p) => (
            <a key={p.slug} href={`#/legal/${p.slug}`} className={p.slug === slug ? "is-active" : ""}>
              {p.title}
            </a>
          ))}
        </nav>
        <div className="legal__body">{children}</div>
      </div>
    </section>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
