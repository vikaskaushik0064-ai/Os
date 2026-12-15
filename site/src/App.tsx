import { useEffect, useState, type ReactNode } from "react";
import { features } from "./content";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Overview } from "./components/Overview";
import { FeatureSection } from "./components/FeatureSection";
import { Bento } from "./components/Bento";
import { Privacy } from "./components/Privacy";
import { Specs } from "./components/Specs";
import { Cta } from "./components/Cta";
import { EarlyAccess } from "./components/EarlyAccess";
import { Highlights } from "./components/Highlights";
import { More } from "./components/More";
import { Footer } from "./components/Footer";
import { NextUp } from "./components/NextUp";
import { isLegalSlug, legalRoutes } from "./legal";
import { Software } from "./pages/Software";
import { Learn } from "./pages/Learn";
import { AppDetail, isAppSlug } from "./pages/AppDetail";

/** Tiny hash router. Every nav item is its own fresh page: "#/overview", "#/design", "#/features",
 *  "#/privacy", "#/specs", "#/software", "#/get", "#/legal/privacy" ... Anything else shows home. */
const pageSlugs = ["overview", "design", "features", "privacy", "specs", "software", "get"] as const;
type PageSlug = (typeof pageSlugs)[number];

function readRoute(): string | null {
  const h = window.location.hash;
  const app = h.match(/^#\/app\/([a-z]+)/);
  if (app) return isAppSlug(app[1]) ? `app/${app[1]}` : null;
  const legal = h.match(/^#\/legal\/([a-z-]+)/);
  if (legal) return isLegalSlug(legal[1]) ? `legal/${legal[1]}` : null;
  const page = h.match(/^#\/([a-z-]+)/);
  return page && (pageSlugs as readonly string[]).includes(page[1]) ? page[1] : null;
}

function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

const pages: Record<PageSlug, () => ReactNode> = {
  overview: () => <Learn />,
  design: () => (
    <>
      {features.map((f, i) => (
        <FeatureSection key={f.id} f={f} flip={i % 2 === 1} />
      ))}
      <More />
      <NextUp slug="design" />
      <Cta />
    </>
  ),
  features: () => (
    <>
      <div className="page-gap" />
      <Bento />
      <NextUp slug="features" />
      <Cta />
    </>
  ),
  privacy: () => (
    <>
      <Privacy />
      <NextUp slug="privacy" />
      <Cta />
    </>
  ),
  specs: () => (
    <>
      <div className="page-gap" />
      <Specs />
      <NextUp slug="specs" />
      <Cta />
    </>
  ),
  software: () => <Software />,
  get: () => <EarlyAccess />,
};

export default function App() {
  const route = useRoute();

  // After switching between pages, restore scroll position or jump to the section.
  useEffect(() => {
    if (route) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const id = window.location.hash.slice(1);
    const el = id && !id.startsWith("/") ? document.getElementById(id) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);

  return (
    <>
      <Nav />
      <main key={route ?? "home"} className="page">
        {route && route.startsWith("app/") ? (
          <AppDetail id={route.slice(4)} />
        ) : route && route.startsWith("legal/") ? (
          legalRoutes[route.slice(6) as keyof typeof legalRoutes]()
        ) : route ? (
          pages[route as PageSlug]()
        ) : (
          <>
            <Hero />
            <Overview />
            <Highlights />
            {features.map((f, i) => (
              <FeatureSection key={f.id} f={f} flip={i % 2 === 1} />
            ))}
            <Bento />
            <Privacy />
            <Specs />
            <More />
            <Cta />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
