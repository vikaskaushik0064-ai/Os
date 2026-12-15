import { useRef, type CSSProperties } from "react";

const names = [
  "calendar", "weather", "notes", "reminders", "files", "cloud", "videos", "podcasts", "books", "stocks",
  "translate", "shortcuts", "recorder", "tips", "compass", "contacts", "messages", "photos", "camera", "settings",
];

/** Hero visual: the Blyque icon set floating in depth around a glass welcome card. Moves with the pointer. */
export function IconField() {
  const root = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    root.current!.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    root.current!.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const leave = () => {
    root.current!.style.setProperty("--mx", "0");
    root.current!.style.setProperty("--my", "0");
  };
  return (
    <div className="field" ref={root} onPointerMove={move} onPointerLeave={leave}>
      {names.map((n, i) => {
        const ring = i < 7 ? 0 : 1;
        const count = ring ? 13 : 7;
        const k = ring ? i - 7 : i;
        const a = (k / count) * Math.PI * 2 + (ring ? 0.25 : -0.6);
        const rx = ring ? 47 : 38;
        const ry = ring ? 44 : 36;
        const depth = ring ? 0.5 : 1;
        const st = { "--x": `${50 + Math.cos(a) * rx}%`, "--y": `${50 + Math.sin(a) * ry}%`, "--z": depth, "--d": `${(i % 7) * -0.9}s` } as CSSProperties;
        return (
          <span key={n} className={`field__ic ${ring ? "far" : "near"}`} style={st}>
            <img src={`/icons/${n}.png`} alt="" draggable={false} />
          </span>
        );
      })}
      <div className="field__card">
        <div>
          <small>Welcome to</small>
          <b>Blyque OS</b>
        </div>
        <img src="/logo-white.png" alt="" />
      </div>
    </div>
  );
}
