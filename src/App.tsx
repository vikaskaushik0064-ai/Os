import { useEffect, useState } from "react";
import { features } from "./content";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Overview } from "./components/Overview";
import { FeatureSection } from "./components/FeatureSection";
import { Bento } from "./components/Bento";
import { Privacy } from "./components/Privacy";
import { Specs } from "./components/Specs";
import { Cta } from "./components/Cta";
import { Footer } from "./components/Footer";
import { isLegalSlug, legalRoutes } from "./legal";
import { Software } from "./pages/Software";

/** Tiny hash router: "#/legal/privacy", "#/software", anything else shows home. */
function readRoute(): string | null {
  const h = window.location.hash;
  if (h.startsWith("#/software")) return "software";
  const m = h.match(/^#\/legal\/([a-z-]+)/);
  return m && isLegalSlug(m[1]) ? `legal/${m[1]}` : null;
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

export default function App() {
  const route = useRoute();

  // After switching between home and a legal page, restore scroll position or jump to the section.
  useEffect(() => {
    if (route) {
      window.scrollTo(0, 0);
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
      <main>
        {route === "software" ? (
          <Software />
        ) : route ? (
          legalRoutes[route.slice(6) as keyof typeof legalRoutes]()
        ) : (
          <>
            <Hero />
            <Overview />
            {features.map((f, i) => (
              <FeatureSection key={f.id} f={f} flip={i % 2 === 1} />
            ))}
            <Bento />
            <Privacy />
            <Specs />
            <Cta />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
