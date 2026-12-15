import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useClock } from "../hooks/useClock";
import * as I from "./Icons";
import { appInfo, privacyPrinciples } from "../content";

export type ScreenKind = "home" | "lock" | "settings" | "control";

interface Props {
  screen: ScreenKind;
  className?: string;
  style?: CSSProperties;
  /** Play a power-on sequence (side button, Blyque logo + progress, wake into the screen). Tap the phone to replay. */
  boot?: boolean;
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  const { time } = useClock();
  return (
    <div className={`sb ${dark ? "sb--dark" : ""}`}>
      <span className="sb__time">{time}</span>
      <span className="sb__right">
        <svg viewBox="0 0 18 12" width="17" height="11" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="5" y="5.500" width="3" height="6.500" rx="1" fill="currentColor" />
          <rect x="10" y="2.500" width="3" height="9.500" rx="1" fill="currentColor" />
          <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
        </svg>
        <I.Wifi width="16" height="16" strokeWidth={2.200} />
        <span className="sb__bat">
          <i />
        </span>
      </span>
    </div>
  );
}

const icon = (id: string) => ({ name: id[0].toUpperCase() + id.slice(1), src: `/icons/${id}.png` });

// One full home page: 16 icons here, 4 more in the dock. 20 icons in total.
const appList = [
  "calendar", "weather", "notes", "reminders",
  "files", "cloud", "videos", "podcasts",
  "books", "stocks", "translate", "shortcuts",
  "recorder", "tips", "compass", "contacts",
].map(icon);
const dock = ["messages", "photos", "camera", "settings"].map(icon);

interface OpenApp {
  name: string;
  src: string;
  ox: string;
  oy: string;
}

function AppIcon({ name, src, label = true, onOpen }: { name: string; src: string; label?: boolean; onOpen?: (a: OpenApp, el: HTMLElement) => void }) {
  return (
    <button type="button" className="app" onClick={(e) => onOpen?.({ name, src, ox: "50%", oy: "50%" }, e.currentTarget.querySelector("img")!)}>
      <img className="app__icon" src={src} alt={name} draggable={false} />
      {label && <span className="app__name">{name}</span>}
    </button>
  );
}

/** What opens when you tap an app: an "under development" screen plus how Blyque protects privacy. */
function AppScreen({ app, closing, onClose, onEnd }: { app: OpenApp; closing: boolean; onClose: () => void; onEnd: () => void }) {
  const info = appInfo[app.name.toLowerCase()];
  return (
    <div
      className={`appscr ${closing ? "is-closing" : ""}`}
      style={{ "--ox": app.ox, "--oy": app.oy, "--accent": info?.accent ?? "#2997ff" } as CSSProperties}
      onAnimationEnd={() => closing && onEnd()}
    >
      <StatusBar dark />
      <div className="appscr__body">
        <img className="appscr__icon" src={app.src} alt="" />
        <h2>{app.name}</h2>
        <p className="appscr__badge">
          <i /> Under development
        </p>
        <p className="appscr__sub">{app.name} is being built for Blyque OS and is not available in the beta yet.</p>
        <div className="appscr__card">
          <h3>
            <I.Lock width="14" height="14" strokeWidth={2.4} /> How Blyque protects your privacy
          </h3>
          {info && <p className="appscr__note">{info.note}</p>}
          <ul>
            {privacyPrinciples.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <button type="button" className="appscr__home" onClick={onClose} aria-label="Back to home screen">
        <span className="homebar" />
      </button>
    </div>
  );
}

function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [app, setApp] = useState<OpenApp | null>(null);
  const [closing, setClosing] = useState(false);
  const open = (a: OpenApp, icon: HTMLElement) => {
    const r = icon.getBoundingClientRect();
    const s = root.current!.getBoundingClientRect();
    setClosing(false);
    setApp({ ...a, ox: `${((r.left + r.width / 2 - s.left) / s.width) * 100}%`, oy: `${((r.top + r.height / 2 - s.top) / s.height) * 100}%` });
  };
  useEffect(() => {
    if (!app) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setClosing(true);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [app]);
  return (
    <div className="scr scr--home" ref={root}>
      <StatusBar dark />
      <div className="widget glass">
        <div className="widget__row">
          <div>
            <div className="widget__small">Welcome to</div>
            <div className="widget__big">Blyque OS</div>
          </div>
          <div className="widget__logo">
            <img src="/logo-white.png" alt="" />
          </div>
        </div>
      </div>
      <div className="grid">
        {appList.map((a) => (
          <AppIcon key={a.name} {...a} onOpen={open} />
        ))}
      </div>
      <div className="search glass">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <span>Search</span>
      </div>
      <div className="dock glass">
        {dock.map((a, i) => (
          <AppIcon key={a.name + i} {...a} label={false} onOpen={open} />
        ))}
      </div>
      {app && <AppScreen app={app} closing={closing} onClose={() => setClosing(true)} onEnd={() => setApp(null)} />}
    </div>
  );
}

function Lock() {
  const { time, date } = useClock();
  return (
    <div className="scr scr--lock">
      <StatusBar dark />
      <div className="lock__lockicon">
        <I.Lock width="16" height="16" strokeWidth={2.400} />
      </div>
      <div className="lock__date">{date}</div>
      <div className="lock__time">{time}</div>
      <div className="lock__widgets">
        <div className="mini glass">
          <I.Sun width="18" height="18" />
          <b>{"24°"}</b>
          <span>Clear</span>
        </div>
        <div className="mini glass">
          <I.Battery width="18" height="18" />
          <b>82%</b>
          <span>Battery</span>
        </div>
        <div className="mini glass">
          <I.Calendar width="18" height="18" />
          <b>3</b>
          <span>Events</span>
        </div>
      </div>
      <div className="notif glass">
        <img className="notif__icon" src="/icons/messages.png" alt="" />
        <div className="notif__text">
          <b>Messages</b>
          <span>Welcome to Blyque OS. Swipe up to begin.</span>
        </div>
      </div>
      <div className="lock__bottom">
        <div className="round glass">
          <I.Flashlight width="20" height="20" />
        </div>
        <div className="round glass">
          <I.Camera width="20" height="20" />
        </div>
      </div>
      <div className="homebar" />
    </div>
  );
}

function SettingsRow({ icon, bg, label, value }: { icon: ReactNode; bg: string; label: string; value?: string }) {
  return (
    <div className="row">
      <div className="row__icon" style={{ background: bg }}>
        {icon}
      </div>
      <span className="row__label">{label}</span>
      {value && <span className="row__value">{value}</span>}
      <I.Chevron width="14" height="14" strokeWidth={2.600} className="row__chev" />
    </div>
  );
}

function Settings() {
  return (
    <div className="scr scr--settings">
      <StatusBar />
      <div className="set__title">Settings</div>
      <div className="set__search">Search</div>
      <div className="set__profile">
        <div className="set__avatar">V</div>
        <div>
          <b>Your Account</b>
          <span>Blyque ID, Cloud &amp; Backup</span>
        </div>
      </div>
      <div className="set__group set__group--a">
        <SettingsRow icon={<I.Wifi />} bg="linear-gradient(160deg,#4da3ff,#0a63e0)" label={"Wi‑Fi"} value="Home" />
        <SettingsRow icon={<I.Bluetooth />} bg="linear-gradient(160deg,#4da3ff,#0a63e0)" label="Bluetooth" value="On" />
        <SettingsRow icon={<I.Battery />} bg="linear-gradient(160deg,#5be37d,#1ea84a)" label="Battery" />
      </div>
      <div className="set__group set__group--b">
        <SettingsRow icon={<I.Sun />} bg="linear-gradient(160deg,#5ab2ff,#1b6fe8)" label="Display" />
        <SettingsRow icon={<I.Music />} bg="linear-gradient(160deg,#ff7a8a,#d6134a)" label="Sound" />
        <SettingsRow icon={<I.Moon />} bg="linear-gradient(160deg,#7d7aff,#4a35d6)" label="Focus" />
        <SettingsRow icon={<I.Lock />} bg="linear-gradient(160deg,#a7adb8,#5f6572)" label="Privacy" />
      </div>
      <div className="homebar homebar--dark" />
    </div>
  );
}

function Control() {
  return (
    <div className="scr scr--control">
      <StatusBar dark />
      <div className="cc">
        <div className="cc__tile glass cc__tile--2x2">
          <div className="cc__c on">
            <I.Wifi width="22" height="22" />
          </div>
          <div className="cc__c on">
            <I.Bluetooth width="22" height="22" />
          </div>
          <div className="cc__c">
            <I.Moon width="22" height="22" />
          </div>
          <div className="cc__c">
            <I.Flashlight width="22" height="22" />
          </div>
        </div>
        <div className="cc__tile glass cc__music">
          <I.Music width="22" height="22" />
          <b>Not Playing</b>
        </div>
        <div className="cc__tile glass cc__slider">
          <div className="fill" style={{ height: "62%" }} />
          <I.Sun width="20" height="20" />
        </div>
        <div className="cc__tile glass cc__slider">
          <div className="fill" style={{ height: "40%" }} />
          <I.Music width="20" height="20" />
        </div>
      </div>
      <div className="homebar" />
    </div>
  );
}

function Boot() {
  return (
    <div className="boot" aria-hidden="true">
      <div className="boot__center">
        <span className="boot__glow" />
        <img className="boot__logo" src="/logo-white.png" alt="" />
        <span className="boot__bar">
          <i />
        </span>
      </div>
    </div>
  );
}

export function PhoneMockup({ screen, className = "", style, boot = false }: Props) {
  // Bumping `run` remounts the whole phone, which replays every boot animation.
  const [run, setRun] = useState(0);

  const screens = (
    <>
      {screen === "home" && <Home />}
      {screen === "lock" && <Lock />}
      {screen === "settings" && <Settings />}
      {screen === "control" && <Control />}
    </>
  );

  const rootStyle = boot
    ? ({ ...style, "--b0": run === 0 ? "1.2s" : "0.3s", cursor: "pointer" } as CSSProperties)
    : style;

  return (
    <div
      key={run}
      className={`phone ${boot ? "phone--boot" : ""} ${className}`}
      style={rootStyle}
      onClick={boot ? () => setRun((r) => r + 1) : undefined}
      title={boot ? "Tap to restart" : undefined}
    >
      <div className="phone__frame">
        <div className="phone__btn phone__btn--a" />
        <div className="phone__btn phone__btn--b" />
        <div className="phone__btn phone__btn--c" />
        <div className="phone__btn phone__btn--d" />
        <div className="phone__screen">
          <div className="phone__cam" />
          {boot ? <div className="scr-wake">{screens}</div> : screens}
          {boot && <Boot />}
          <div className="phone__glare" />
        </div>
      </div>
    </div>
  );
}
