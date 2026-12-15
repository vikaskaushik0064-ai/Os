import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { submitEarlyAccess, type EarlyAccessInput } from "../lib/earlyAccess";
import { Reveal } from "./Reveal";

const roles = ["Everyday user", "Developer", "Student", "Tester or reviewer", "Business or organisation"];
const devices = ["Raspberry Pi 3B", "Raspberry Pi 4 or 5", "Android phone", "Emulator (QEMU)", "Not sure yet"];
const perks = [
  ["First access", "Be among the first to run the Blyque OS 1 beta."],
  ["Shape the OS", "Your feedback goes straight to the team building it."],
  ["Early guides", "Setup guides and release notes before everyone else."],
  ["Private by design", "We use your details only to contact you about Blyque OS."],
];

const empty: EarlyAccessInput = { name: "", email: "", phone: "", city: "", role: roles[0], device: devices[0], message: "" };

function validate(f: EarlyAccessInput, agree: boolean) {
  const e: Record<string, string> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.phone && !/^\+?[\d\s-]{8,15}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number or leave it blank.";
  if (!agree) e.agree = "Please accept to continue.";
  return e;
}

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className={`ea__field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label} {optional && <em>Optional</em>}
      </label>
      {children}
      {error && (
        <p className="ea__err" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function EarlyAccess() {
  const [f, setF] = useState(empty);
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<"ok" | "duplicate" | null>(null);
  const [fail, setFail] = useState("");

  const on = (k: keyof EarlyAccessInput) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validate(f, agree);
    setErrors(err);
    if (Object.keys(err).length || trap) return; // trap = hidden spam field
    setBusy(true);
    setFail("");
    try {
      setDone(await submitEarlyAccess(f));
    } catch (x) {
      setFail(x instanceof Error ? x.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="ea" id="get">
      <div className="wrap ea__grid">
        <div className="ea__copy">
          <Reveal>
            <p className="eyebrow">Early access</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ea__title">Be first in line for Blyque OS.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">Tell us a little about you and how you would use it. We will email you when the beta is ready.</p>
          </Reveal>
          <ul className="ea__perks">
            {perks.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={220 + i * 70}>
                <span className="ea__tick" aria-hidden="true">✓</span>
                <div>
                  <b>{t}</b>
                  <p>{b}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className="ea__card">
          {done ? (
            <div className="ea__done" role="status">
              <span className="ea__check" aria-hidden="true">✓</span>
              <h2>{done === "ok" ? "You're on the list." : "You're already on the list."}</h2>
              <p>
                Thank you, {f.name.trim().split(" ")[0]}. We will write to <b>{f.email.trim()}</b> when the Blyque OS beta is ready.
              </p>
              <a href="#/software" className="btn btn--primary">
                See the beta
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="ea__formtitle">Join the early access list</h2>
              <div className="ea__row">
                <Field id="ea-name" label="Full name" error={errors.name}>
                  <input id="ea-name" autoComplete="name" value={f.name} onChange={on("name")} placeholder="Your name" />
                </Field>
                <Field id="ea-email" label="Email" error={errors.email}>
                  <input id="ea-email" type="email" autoComplete="email" value={f.email} onChange={on("email")} placeholder="you@example.com" />
                </Field>
              </div>
              <div className="ea__row">
                <Field id="ea-phone" label="Phone or WhatsApp" optional error={errors.phone}>
                  <input id="ea-phone" type="tel" autoComplete="tel" value={f.phone} onChange={on("phone")} placeholder="+91 98765 43210" />
                </Field>
                <Field id="ea-city" label="City, country" optional>
                  <input id="ea-city" autoComplete="address-level2" value={f.city} onChange={on("city")} placeholder="Jaipur, India" />
                </Field>
              </div>
              <div className="ea__row">
                <Field id="ea-role" label="I am a">
                  <select id="ea-role" value={f.role} onChange={on("role")}>
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
                <Field id="ea-device" label="I would try it on">
                  <select id="ea-device" value={f.device} onChange={on("device")}>
                    {devices.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="ea-msg" label="What would you like to see in Blyque OS?" optional>
                <textarea id="ea-msg" rows={3} maxLength={500} value={f.message} onChange={on("message")} placeholder="Features, apps, ideas…" />
              </Field>

              {/* Hidden from people, visible to bots */}
              <div className="ea__trap" aria-hidden="true">
                <label>
                  Website <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
                </label>
              </div>

              <div className={`ea__agree ${errors.agree ? "has-error" : ""}`}>
                <label>
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => {
                      setAgree(e.target.checked);
                      if (errors.agree) setErrors((p) => ({ ...p, agree: "" }));
                    }}
                  />
                  <span>
                    I agree to the <a href="#/legal/privacy">Privacy Policy</a> and to be contacted about Blyque OS.
                  </span>
                </label>
                {errors.agree && (
                  <p className="ea__err" role="alert">
                    {errors.agree}
                  </p>
                )}
              </div>

              {fail && (
                <p className="ea__fail" role="alert">
                  {fail}
                </p>
              )}
              <button type="submit" className="btn btn--primary ea__submit" disabled={busy}>
                {busy ? <span className="ea__spin" aria-hidden="true" /> : null}
                {busy ? "Sending…" : "Get early access"}
              </button>
              <p className="ea__fine">No spam. We never sell your details.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
