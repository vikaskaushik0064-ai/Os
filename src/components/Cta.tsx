import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";

export function Cta() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    // Hook this up to your backend (e.g. Supabase insert) when ready.
    setDone(true);
  };

  return (
    <section className="cta" id="get">
      <div className="cta__bg" aria-hidden="true" />
      <div className="wrap wrap--narrow cta__inner">
        <Reveal>
          <h2 className="cta__title">Be the first to try Blyque OS.</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="cta__sub">Join the early access list and we'll let you know when it's ready.</p>
        </Reveal>
        <Reveal delay={200}>
          {done ? (
            <p className="cta__done">Thank you. You're on the list.</p>
          ) : (
            <form className="cta__form" onSubmit={submit}>
              <input
                type="email"
                required
                placeholder="Email address"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn--primary">
                Notify me
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
