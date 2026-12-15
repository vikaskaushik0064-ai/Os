import { Reveal } from "./Reveal";

const more = [
  { icon: "files", t: "Files that stay in their lane.", b: "Each app gets its own folder. Your other files stay out of reach unless you share them." },
  { icon: "cloud", t: "Cloud, only if you want it.", b: "Blyque Cloud is opt-in, and files are encrypted before they leave your device." },
  { icon: "translate", t: "Translate on device.", b: "What you type or say stays with you. Designed to work without sending it anywhere." },
  { icon: "shortcuts", t: "Shortcuts with limits.", b: "A shortcut only uses what you have allowed. Sensitive actions ask again each time." },
  { icon: "recorder", t: "Recorder with a clear dot.", b: "An orange dot shows whenever the microphone is live. No dot, no recording." },
  { icon: "weather", t: "Weather, roughly where you are.", b: "Share just an approximate area, and only while the app is open." },
];
const devices = [
  { n: "QEMU", s: "Runs today" },
  { n: "Raspberry Pi 3 Model B", s: "First hardware target" },
  { n: "More devices", s: "After bring-up" },
];

/** Apple-style "And so much more" grid, plus a "runs on" list and a developer line. */
export function More() {
  return (
    <section className="more" id="more">
      <div className="wrap">
        <Reveal>
          <h2 className="h2 h2--center">Blyque OS features.<br /><span className="grad">And so much more.</span></h2>
        </Reveal>
        <div className="more__grid">
          {more.map((m, i) => (
            <Reveal key={m.t} delay={(i % 3) * 80} className="chic">
              <img src={`/icons/${m.icon}.png`} alt="" />
              <h3>{m.t}</h3>
              <p>{m.b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="runs">
          <h3>Blyque OS runs on these devices.</h3>
          <ul>
            {devices.map((d) => (
              <li key={d.n}><b>{d.n}</b><span>{d.s}</span></li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="devline">
          <b>Developers will love Blyque OS, too.</b>
          <a href="#/specs">Learn more about building for Blyque →</a>
        </Reveal>
      </div>
    </section>
  );
}
