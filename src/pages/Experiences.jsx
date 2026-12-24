import { Hero, SectionHead } from "../components/Ui.jsx";
import { QUOTES } from "../data/content.js";

const STATIONS = [["Spring 2026", "1", "#2E7D4F", "First cohort at the table", "Twenty students played through NYC-based scenarios, kept monthly notebooks and rewrote prompts from “stranger danger” threats to nuanced social-boundary situations."], ["Summer 2026", "2", "#C2410C", "Summer research fellowship", "Coded the cohort’s qualitative data, reviewed literature across game studies and narrative therapy, and began translating findings into card mechanics and grant drafts."], ["Fall 2026", "3", "#1F5FAD", "Four teams launch", "Website, Social Media, Research and Game Design teams formed to grow the project and bring it to the public."], ["Next stop", "→", "#16161A", "Phase 1 — grants & metrics", "Pursuing external funding and a mixed-methods evaluation framework for the next cohorts."]];
const AWARDS = [["2026", "Award", "[Award name]", "[Granting body] — one line on what it recognized."], ["2026", "Presentation", "[Conference / symposium]", "[Talk or poster title] presented by [team members]."], ["Pending", "Grant", "[Funding source]", "[Program name] supporting [phase of the project]."]];

export default function Experiences() {
  return (
    <>
      <Hero eyebrow="Experiences & awards" line1="Where the path" line2="has taken us." lede="Play sessions, research milestones, presentations and recognition — a running log of the team’s journey." />

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Our journey" title="Stations so far." />
        <div className="timeline">{STATIONS.map(([w, n, c, t, d]) => (
          <div className="station" key={w}>
            <span className="when label" style={{ color: "var(--ink)" }}>{w}</span>
            <div className="rail"><span className="dot" style={{ background: c }}>{n}</span><span className="line" /></div>
            <div className="card"><h3 className="h4">{t}</h3><p className="muted small">{d}</p></div>
          </div>
        ))}</div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Awards & recognition" title="Recognition along the way." side="Placeholders — add awards, grants, conference talks and press as they come in." />
        <div className="grid g3">{AWARDS.map(([y, k, t, d]) => (
          <div className="card" key={k}><div className="award-top"><span className="badge team-s">★</span><span className="label muted">{y}</span></div><span className="label">{k}</span><h3 className="h4">{t}</h3><p className="muted small">{d}</p></div>
        ))}</div>
      </div></section>

      <section className="section section--dark"><div className="wrap">
        <SectionHead eyebrow="In their words" title="What students took from the table." />
        <div className="grid g3">{QUOTES.map(([q, w]) => <blockquote className="card" key={w} style={{ margin: 0 }}><p className="quote" style={{ fontSize: 28 }}>{q}</p><span className="label">— {w}</span></blockquote>)}</div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="From the table" title="Session snapshots." />
        <div className="grid g3">{["Session photo", "Card prototypes", "Character sheets"].map(t => <div className="placeholder" key={t}>{t.toUpperCase()}</div>)}</div>
        <div className="btn-row mt-24"><a className="btn btn--secondary" href="#contact">Follow us on social</a></div>
      </div></section>
    </>
  );
}
