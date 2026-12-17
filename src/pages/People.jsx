import { useState } from "react";
import { Link } from "react-router-dom";
import { Hero, SectionHead } from "../components/Ui.jsx";
import { PEOPLE, INSTRUCTORS, TREASURER } from "../data/content.js";

const STATS = [["17", "student members this semester"], ["7", "home countries represented"], ["2", "NYU schools — Tandon & CAS"], ["5", "graduate students alongside undergrads"]];
const darkText = c => (c === "#E0A800" ? { color: "#16161A" } : {});

function Person({ p, color }) {
  return (
    <article className="person">
      {p.photo
        ? <img className="ph" src={`${import.meta.env.BASE_URL}${p.photo}`} alt={p.name} style={{ objectFit: "cover", width: "100%" }} />
        : <div className="ph" style={{ background: color }} aria-hidden="true">{p.initials}</div>}
      <span className="role" style={{ background: color, ...darkText(color) }}>{p.role}</span>
      <h3 className="name">{p.name}</h3>
      <p className="meta">{p.major}<br />{p.year}</p>
    </article>
  );
}

export default function People() {
  const [team, setTeam] = useState("all");
  const leads = [...PEOPLE.slice(0, 3).map(t => ({ p: t.members.find(m => m.isLead), color: t.color })).filter(x => x.p), { p: TREASURER, color: TREASURER.color }];
  return (
    <>
      <Hero eyebrow="People" line1="The people" line2="walking the path." lede="We’re building a map of NYC as seen through the eyes of students — 17 students from NYU Tandon and CAS, guided by two instructors." />

      <section className="section section--tight"><div className="wrap"><div className="stats">
        {STATS.map(([n, t]) => <div key={t}><div className="num">{n}</div><p className="muted">{t}</p></div>)}
      </div></div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Primary instructors" title="Guiding the walk." />
        <div className="grid g2">{INSTRUCTORS.map(([i, n, r, e]) => (
          <div className="card instructor" key={n}><div className="avatar">{i}</div>
            <div className="stack" style={{ gap: 6 }}><span className="label">Primary instructor</span><h3 className="h4">{n}</h3><p className="muted small">{r}</p><a className="small" href={`mailto:${e}`}>{e}</a></div>
          </div>
        ))}</div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Student leadership" title="Team leads." side="Each lead coordinates their team’s work and keeps the four tracks walking in the same direction." />
        <div className="people-grid">{leads.map(({ p, color }) => <Person key={p.name} p={p} color={color} />)}</div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Current students" title="Meet the teams." />
        <div className="filters" role="group" aria-label="Filter by team">
          {[{ key: "all", name: "All" }, ...PEOPLE].map(t => <button key={t.key} type="button" aria-pressed={team === t.key} onClick={() => setTeam(t.key)}>{t.name}</button>)}
        </div>
        {PEOPLE.filter(t => team === "all" || t.key === team).map(t => (
          <div className="team-block" key={t.key}>
            <div className="team-head"><span className="badge" style={{ background: t.color, ...darkText(t.color) }}>{t.name[0]}</span><h3 className="h3">{t.name}</h3><span className="label">{t.lead} · {t.members.length} members</span></div>
            <div className="people-grid">{t.members.map(m => <Person key={m.name} p={m} color={t.color} />)}</div>
          </div>
        ))}
      </div></section>

      <section className="section section--orange"><div className="wrap stack center">
        <span className="label">Want to walk with us?</span>
        <h2 className="h2">We welcome urban studies, sociology, CS &amp; data, media, design, geography and business majors.</h2>
        <div className="btn-row"><a className="btn btn--primary" href="#contact">Apply to Desire Path</a><Link className="btn btn--secondary" to="/experiences">See our experiences</Link></div>
      </div></section>
    </>
  );
}
