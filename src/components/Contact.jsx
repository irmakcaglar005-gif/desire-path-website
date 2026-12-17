import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DP_CONFIG } from "../config.js";

const INTERESTS = ["Play-testing", "Joining the VIP", "Research collaboration", "Other"];
const EMPTY = { name: "", email: "", interest: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const sentRef = useRef(null);
  const set = k => e => setValues(v => ({ ...v, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const errs = {
      name: !values.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
      interest: !values.interest,
    };
    setErrors(errs);
    const first = Object.keys(errs).find(k => errs[k]);
    if (first) { document.getElementById(first === "interest" ? "i0" : `f-${first}`)?.focus(); return; }
    if (DP_CONFIG.googleFormAction) {
      const body = new FormData();
      for (const [k, entry] of Object.entries(DP_CONFIG.entries)) if (entry) body.append(entry, values[k]);
      try { await fetch(DP_CONFIG.googleFormAction, { method: "POST", mode: "no-cors", body }); } catch { /* still confirm */ }
    }
    setSent(true);
    setTimeout(() => sentRef.current?.focus(), 0);
  }

  const reset = () => { setValues(EMPTY); setErrors({}); setSent(false); };

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact">
        <div className="stack">
          <span className="eyebrow">Contact us</span>
          <h2 className="h2" id="contact-h">Want to play, join or work with us?</h2>
          <p className="lede">Fill out our short form and someone from the team will get back to you. Play-tests, joining the VIP, research collaborations and press are all welcome.</p>
          {DP_CONFIG.googleFormUrl && <a className="link-arrow small" href={DP_CONFIG.googleFormUrl} target="_blank" rel="noopener">Prefer Google Forms? Open the form →</a>}
        </div>

        <form className={`form${sent ? " is-sent" : ""}`} noValidate onSubmit={submit}>
          <div className="form-body stack">
            <span className="label">Contact form</span>
            <div className={`field${errors.name ? " invalid" : ""}`}>
              <label htmlFor="f-name">Name *</label>
              <input id="f-name" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} />
              <span className="error">Please add your name.</span>
            </div>
            <div className={`field${errors.email ? " invalid" : ""}`}>
              <label htmlFor="f-email">Email *</label>
              <input id="f-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby="f-email-hint" />
              <span className="hint" id="f-email-hint">Use your NYU email if you have one, so we can recognize you.</span>
              <span className="error">Please add a valid email.</span>
            </div>
            <fieldset className={`field${errors.interest ? " invalid" : ""}`}>
              <legend>I’m interested in… * <span className="muted">(pick one)</span></legend>
              <div className="choice">
                {INTERESTS.map((opt, i) => (
                  <span key={opt}>
                    <input type="radio" id={`i${i}`} name="interest" value={opt} checked={values.interest === opt} onChange={set("interest")} />
                    <label htmlFor={`i${i}`}>{opt}</label>
                  </span>
                ))}
              </div>
              <span className="error">Pick one option.</span>
            </fieldset>
            <div className="field">
              <label htmlFor="f-msg">Message (optional)</label>
              <textarea id="f-msg" rows="4" value={values.message} onChange={set("message")} />
            </div>
            <button className="btn btn--primary" type="submit">Send message</button>
            <span className="hint small muted">* Required. Takes about one minute.</span>
          </div>

          <div className="sent" tabIndex={-1} role="status" ref={sentRef}>
            {sent && <>
              <svg className="check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#16161A" /><path d="M19 33l9 9 17-19" stroke="#FBF8F2" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="label">Message sent</span>
              <h3 className="h3">Thanks — we got it.</h3>
              <p className="muted">Someone from the Desire Path team will reply to your email within a week. Want to keep exploring in the meantime?</p>
              <div className="btn-row">
                <Link className="btn btn--secondary" to="/game">See how the game works</Link>
                <button className="btn btn--secondary" type="button" onClick={reset}>Send another</button>
              </div>
            </>}
          </div>
        </form>
      </div>
    </section>
  );
}
