import { useState, type CSSProperties, type ReactNode } from "react";
import { useClock } from "../hooks/useClock";
import * as I from "./Icons";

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

const apps: { name: string; icon: ReactNode; bg: string }[] = [
  { name: "Messages", icon: <I.Message />, bg: "linear-gradient(160deg,#5be37d,#1ea84a)" },
  { name: "Calendar", icon: <I.Calendar />, bg: "linear-gradient(160deg,#ff6b6b,#e0245e)" },
  { name: "Photos", icon: <I.Photos />, bg: "linear-gradient(160deg,#ffd75e,#ff8a3d)" },
  { name: "Camera", icon: <I.Camera />, bg: "linear-gradient(160deg,#8e9aaf,#3b4252)" },
  { name: "Clock", icon: <I.Clock />, bg: "linear-gradient(160deg,#3a3a40,#0c0c0e)" },
  { name: "Notes", icon: <I.Notes />, bg: "linear-gradient(160deg,#ffe36e,#f5b800)" },
  { name: "Music", icon: <I.Music />, bg: "linear-gradient(160deg,#ff7a8a,#d6134a)" },
  { name: "Files", icon: <I.Folder />, bg: "linear-gradient(160deg,#5ab2ff,#0a63e0)" },
  { name: "Browser", icon: <I.Globe />, bg: "linear-gradient(160deg,#6dc3ff,#1b6fe8)" },
  { name: "Settings", icon: <I.Gear />, bg: "linear-gradient(160deg,#a7adb8,#5f6572)" },
];

const dock: typeof apps = [
  { name: "Phone", icon: <I.Phone />, bg: "linear-gradient(160deg,#5be37d,#1ea84a)" },
  { name: "Browser", icon: <I.Globe />, bg: "linear-gradient(160deg,#6dc3ff,#1b6fe8)" },
  { name: "Messages", icon: <I.Message />, bg: "linear-gradient(160deg,#5be37d,#1ea84a)" },
  { name: "Music", icon: <I.Music />, bg: "linear-gradient(160deg,#ff7a8a,#d6134a)" },
];

function AppIcon({ name, icon, bg, label = true }: (typeof apps)[number] & { label?: boolean }) {
  return (
    <div className="app">
      <div className="app__icon" style={{ background: bg }}>
        {icon}
      </div>
      {label && <span className="app__name">{name}</span>}
    </div>
  );
}

function Home() {
  return (
    <div className="scr scr--home">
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
        {apps.map((a) => (
          <AppIcon key={a.name} {...a} />
        ))}
      </div>
      <div className="dots">
        <i className="on" />
        <i />
        <i />
      </div>
      <div className="dock glass">
        {dock.map((a, i) => (
          <AppIcon key={a.name + i} {...a} label={false} />
        ))}
      </div>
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
        <div className="notif__icon" style={{ background: apps[0].bg }}>
          <I.Message width="16" height="16" />
        </div>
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
          <div className="phone__island" />
          {boot ? <div className="scr-wake">{screens}</div> : screens}
          {boot && <Boot />}
          <div className="phone__glare" />
        </div>
      </div>
    </div>
  );
}
