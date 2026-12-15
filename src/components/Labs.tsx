import { useState, type CSSProperties, type ReactNode } from "react";
import { useClock } from "../hooks/useClock";
import * as I from "./Icons";

/* ---------- 1. Glass lab: drag the sliders, the glass reacts (like Apple's Liquid Glass slider) ---------- */
export function GlassLab() {
  const [clear, setClear] = useState(35); // 0 = ultraclear, 100 = fully tinted
  const [round, setRound] = useState(60);
  const style = {
    "--blur": `${6 + clear * 0.24}px`,
    "--tint": `${0.06 + clear * 0.0055}`,
    "--rad": `${10 + round * 0.4}px`,
  } as CSSProperties;
  return (
    <div className="lab glasslab" style={style}>
      <div className="glasslab__stage">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="blob b3" />
        <div className="gl gl--music">
          <I.Music width="22" height="22" />
          <div>
            <b>Not Playing</b>
            <span>Blyque Music</span>
          </div>
        </div>
        <div className="gl gl--note">
          <img src="/icons/messages.png" alt="" />
          <div>
            <b>Messages</b>
            <span>Glass blurs what’s behind it.</span>
          </div>
        </div>
        <div className="gl gl--tiles">
          {[<I.Wifi key="w" />, <I.Bluetooth key="b" />, <I.Moon key="m" />, <I.Flashlight key="f" />].map((ic, i) => (
            <span key={i} className={i < 2 ? "on" : ""}>
              {ic}
            </span>
          ))}
        </div>
      </div>
      <div className="lab__controls">
        <label>
          <span>Glass</span>
          <input type="range" min="0" max="100" value={clear} onChange={(e) => setClear(+e.target.value)} aria-label="Glass clarity" />
          <em>{clear < 34 ? "Clear" : clear < 67 ? "Frosted" : "Tinted"}</em>
        </label>
        <label>
          <span>Corners</span>
          <input type="range" min="0" max="100" value={round} onChange={(e) => setRound(+e.target.value)} aria-label="Corner radius" />
          <em>{Math.round(10 + round * 0.4)} pt</em>
        </label>
      </div>
    </div>
  );
}

/* ---------- 2. Lock lab: pick a wallpaper and weight, the clock adapts ---------- */
const walls = [
  { id: "aurora", bg: "radial-gradient(80% 60% at 85% 10%,#ff9f0a 0%,transparent 60%),linear-gradient(170deg,#3a3f9a,#0a0f4a 70%,#050733)", ink: "#f5f5f7" },
  { id: "dawn", bg: "radial-gradient(90% 70% at 20% 90%,#ff7a8a 0%,transparent 60%),linear-gradient(170deg,#ffd9a0,#ff9fb2 60%,#8a6bff)", ink: "#2a1840" },
  { id: "forest", bg: "radial-gradient(80% 60% at 20% 15%,#5be37d 0%,transparent 60%),linear-gradient(170deg,#0f5a45,#06261f 75%)", ink: "#eafff3" },
  { id: "mono", bg: "linear-gradient(170deg,#e9e9ee,#b9bac2 60%,#8d8f9a)", ink: "#1d1d1f" },
];
const weights = [
  { l: "Thin", w: 200 },
  { l: "Regular", w: 500 },
  { l: "Bold", w: 800 },
];

export function LockLab() {
  const { time, date } = useClock();
  const [wall, setWall] = useState(0);
  const [wt, setWt] = useState(2);
  const [widgets, setWidgets] = useState(true);
  const w = walls[wall];
  return (
    <div className="lab locklab">
      <div className="locklab__stage" style={{ background: w.bg, color: w.ink, "--ink": w.ink } as CSSProperties}>
        <div className="locklab__date">{date}</div>
        <div className="locklab__time" style={{ fontWeight: weights[wt].w }}>
          {time}
        </div>
        <div className={`locklab__widgets ${widgets ? "" : "is-off"}`}>
          <div className="mini2">
            <I.Sun width="18" height="18" />
            <b>24°</b>
            <span>Clear</span>
          </div>
          <div className="mini2">
            <I.Battery width="18" height="18" />
            <b>82%</b>
            <span>Battery</span>
          </div>
          <div className="mini2">
            <I.Calendar width="18" height="18" />
            <b>3</b>
            <span>Events</span>
          </div>
        </div>
        <div className="locklab__notif">
          <img src="/icons/messages.png" alt="" />
          <div>
            <b>Messages</b>
            <span>Welcome to Blyque OS. Swipe up to begin.</span>
          </div>
        </div>
      </div>
      <div className="lab__controls lab__controls--row">
        <div className="chips" role="group" aria-label="Wallpaper">
          {walls.map((x, i) => (
            <button key={x.id} type="button" className={`swatch ${i === wall ? "is-on" : ""}`} style={{ background: x.bg }} onClick={() => setWall(i)} aria-label={`Wallpaper ${x.id}`} />
          ))}
        </div>
        <div className="seg" role="group" aria-label="Clock weight">
          {weights.map((x, i) => (
            <button key={x.l} type="button" className={i === wt ? "is-on" : ""} onClick={() => setWt(i)}>
              {x.l}
            </button>
          ))}
        </div>
        <Toggle on={widgets} onChange={setWidgets} label="Widgets" />
      </div>
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`tg ${on ? "is-on" : ""}`} onClick={() => onChange(!on)}>
      {label && <span className="tg__l">{label}</span>}
      <i />
    </button>
  );
}

/* ---------- 3. Settings lab: a real, searchable Settings you can type into ---------- */
interface Row {
  id: string;
  label: string;
  icon: ReactNode;
  bg: string;
  toggle?: boolean;
  value?: string;
  keys?: string;
}
const rows: Row[] = [
  { id: "wifi", label: "Wi‑Fi", icon: <I.Wifi />, bg: "linear-gradient(160deg,#4da3ff,#0a63e0)", toggle: true, keys: "network internet wireless" },
  { id: "bt", label: "Bluetooth", icon: <I.Bluetooth />, bg: "linear-gradient(160deg,#4da3ff,#0a63e0)", toggle: true, keys: "headphones pair" },
  { id: "bat", label: "Battery", icon: <I.Battery />, bg: "linear-gradient(160deg,#5be37d,#1ea84a)", value: "82%", keys: "power charge" },
  { id: "disp", label: "Display", icon: <I.Sun />, bg: "linear-gradient(160deg,#5ab2ff,#1b6fe8)", value: "Auto", keys: "brightness dark mode" },
  { id: "snd", label: "Sound", icon: <I.Music />, bg: "linear-gradient(160deg,#ff7a8a,#d6134a)", value: "60%", keys: "volume ringtone" },
  { id: "focus", label: "Focus", icon: <I.Moon />, bg: "linear-gradient(160deg,#7d7aff,#4a35d6)", toggle: true, keys: "do not disturb sleep" },
  { id: "priv", label: "Privacy", icon: <I.Lock />, bg: "linear-gradient(160deg,#a7adb8,#5f6572)", value: "4 apps", keys: "permissions camera microphone location" },
];

export function SettingsLab() {
  const [q, setQ] = useState("");
  const [on, setOn] = useState<Record<string, boolean>>({ wifi: true, bt: true, focus: false });
  const needle = q.trim().toLowerCase();
  const list = rows.filter((r) => !needle || (r.label + " " + (r.keys ?? "")).toLowerCase().includes(needle));
  return (
    <div className="lab setlab">
      <div className="setlab__win">
        <div className="setlab__bar">
          <h3>Settings</h3>
          <div className="setlab__chips">
            {on.wifi && <span><I.Wifi width="13" height="13" /> Home</span>}
            {on.focus && <span><I.Moon width="13" height="13" /> Focus</span>}
          </div>
        </div>
        <label className="setlab__search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search settings, try “camera”" aria-label="Search settings" />
        </label>
        <ul className="setlab__list">
          {list.map((r) => (
            <li key={r.id}>
              <span className="setlab__ic" style={{ background: r.bg }}>
                {r.icon}
              </span>
              <span className="setlab__lb">{r.label}</span>
              {r.toggle ? <Toggle on={!!on[r.id]} onChange={(v) => setOn((s) => ({ ...s, [r.id]: v }))} label={r.label} /> : <><em>{r.value}</em><I.Chevron width="14" height="14" strokeWidth={2.6} /></>}
            </li>
          ))}
          {list.length === 0 && <li className="setlab__empty">No settings match “{q}”.</li>}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 4. Privacy lab: apps ask, you decide, indicator dots show what is live ---------- */
const apps = [
  { id: "camera", name: "Camera", ask: "access the camera", dot: "#30d158", dotLabel: "Camera" },
  { id: "recorder", name: "Recorder", ask: "use the microphone", dot: "#ff9f0a", dotLabel: "Microphone" },
  { id: "weather", name: "Weather", ask: "know your approximate location", dot: "#2997ff", dotLabel: "Location" },
  { id: "files", name: "Files", ask: "read files you pick", dot: "#af52de", dotLabel: "Files" },
];
type St = "idle" | "allowed" | "denied";

export function PrivacyLab() {
  const [st, setSt] = useState<Record<string, St>>({});
  const [ask, setAsk] = useState<string | null>(null);
  const live = apps.filter((a) => st[a.id] === "allowed");
  const cur = apps.find((a) => a.id === ask);
  const set = (id: string, v: St) => {
    setSt((s) => ({ ...s, [id]: v }));
    setAsk(null);
  };
  return (
    <div className="lab privlab">
      <div className="privlab__stage">
        <div className="privlab__pill" aria-live="polite">
          {live.length === 0 ? <span className="muted">Nothing is using your sensors</span> : live.map((a) => (
            <span key={a.id}><i style={{ background: a.dot }} /> {a.dotLabel}</span>
          ))}
        </div>
        <ul className="privlab__list">
          {apps.map((a) => {
            const s = st[a.id] ?? "idle";
            return (
              <li key={a.id}>
                <img src={`/icons/${a.id}.png`} alt="" />
                <div>
                  <b>{a.name}</b>
                  <span>{s === "allowed" ? "Allowed. Tap to revoke." : s === "denied" ? "Denied. Nothing was shared." : `Wants to ${a.ask}`}</span>
                </div>
                <button type="button" onClick={() => (s === "allowed" ? set(a.id, "idle") : setAsk(a.id))}>
                  {s === "allowed" ? "Revoke" : s === "denied" ? "Ask again" : "Open"}
                </button>
              </li>
            );
          })}
        </ul>
        {cur && (
          <div className="privlab__scrim" role="dialog" aria-modal="true" aria-label={`${cur.name} permission`}>
            <div className="privlab__sheet">
              <img src={`/icons/${cur.id}.png`} alt="" />
              <h4>“{cur.name}” would like to {cur.ask}.</h4>
              <p>Blyque asks every time. Nothing is shared until you say so.</p>
              <button type="button" className="p" onClick={() => set(cur.id, "allowed")}>Allow</button>
              <button type="button" onClick={() => set(cur.id, "denied")}>Don’t Allow</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
