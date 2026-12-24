import { Link } from "react-router-dom";
import { Hero, SectionHead, Card } from "../components/Ui.jsx";
import { TEAMS, PHASES, QUOTES } from "../data/content.js";
import NycQuiz from "../components/NycQuiz.jsx";

const STATS = [["20", "students in our first longitudinal cohort"], ["3", "core breakthroughs from Spring 2026 data"], ["4", "student teams building the project"], ["1", "goal: a normalizing pathway to belonging"]];
const PILLARS = [["01", "Exploration", "Navigate NYC-inspired settings — subway platforms, bodegas, apartment hunts — inside a safe, imaginative container."], ["02", "Role-play", "Rehearse social scripts and boundaries through a character proxy, with no real-world stakes."], ["03", "Conflict", "Resolve tension with dice and strategy, turning choice paralysis into collaborative problem-solving."]];
const FINDINGS = [["A", "The Avatar Proxy", "Character sheets let students place emotions onto a fictional persona — lowering defenses and opening space for vulnerability and empathy."], ["B", "Identity in Action", "Facing the same scenario in the same setting, each student reasoned through it differently — shaped by their own background."], ["C", "Agency & Voice", "Peer sharing broke isolation. Over time, students tracked their own defensive habits and reclaimed confidence in the city."]];

export default function Home() {
  return (
    <>
      <Hero eyebrow="Vertically Integrated Project · Fall 2026" line1="The city rewrites" line2="your defaults."
        lede="Desire Path is an NYU Vertically Integrated Project (VIP) research team that uses tabletop role-playing games to help newcomers navigate New York — turning urban anxiety into shared stories, and shared stories into belonging.">
        <div className="btn-row"><a className="btn btn--primary" href="#contact">Join the VIP</a><Link className="btn btn--secondary" to="/theory">Read our research</Link></div>
      </Hero>

      <section className="section section--tight"><div className="wrap"><div className="stats">
        {STATS.map(([n, t]) => <div key={t}><div className="num">{n}</div><p className="muted">{t}</p></div>)}
      </div></div></section>

      <section className="section"><div className="wrap">
        <div className="grid g2 gap-64 start mb-48">
          <div className="stack"><span className="eyebrow">What is Desire Path?</span><h2 className="h2">Orientation tells students who to be. We give them a backstage to find out who they are.</h2></div>
          <div className="stack">
            <p>Traditional onboarding leans on icebreakers, campus tours and the hope that students will simply imitate a confident ideal. In a city as dense as New York, that pressure pushes people to mask real anxiety.</p>
            <p className="muted">Desire Path swaps the mask for a character sheet. Through tabletop role-play built from real NYC stressors, students lower their guard, watch their own reflexes from the outside, and hear where their experiences overlap with their peers’.</p>
            <Link className="link-arrow" to="/game">See how the game works →</Link>
          </div>
        </div>
        <div className="grid g3">{PILLARS.map(([n, t, d]) => <Card key={t} label={n} title={t} titleClass="h3"><p className="muted">{d}</p></Card>)}</div>
      </div></section>

      <NycQuiz />

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Our teams" title="Four teams, one path." side="Every member joins a team — and every team feeds the research." />
        <div className="grid g4">{TEAMS.map(t => (
          <div className="card" key={t.key}><span className={`badge team-${t.key}`}>{t.letter}</span><h3 className="h4">{t.name}</h3><p className="muted small">{t.text}</p><Link className="link-arrow small" to="/people">Meet the team →</Link></div>
        ))}</div>
      </div></section>

      <section className="section section--dark"><div className="wrap">
        <SectionHead eyebrow="What we found · Spring 2026" title="Three breakthroughs from one semester of play." />
        <div className="grid g3">{FINDINGS.map(([l, t, d]) => <div className="card" key={t}><span className="badge team-s">{l}</span><h3 className="h4">{t}</h3><p className="muted">{d}</p></div>)}</div>
        <blockquote className="stack" style={{ margin: "56px 0 0" }}><p className="quote">{QUOTES[0][0]}</p><span className="label">— {QUOTES[0][1]} · Spring 2026 cohort</span></blockquote>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Where we’re headed" title="Next stops on the line." />
        <div className="grid g3">{PHASES.map(([p, t, d]) => <Card key={p} label={p} title={t}><p className="muted">{d}</p></Card>)}</div>
      </div></section>

      <section className="section section--orange"><div className="wrap stack center">
        <h2 className="display cta-title">Find your own desire path.</h2>
        <p className="lede on-orange">We recruit new VIP members every semester — no game experience needed.</p>
        <div className="btn-row"><a className="btn btn--primary" href="#contact">Apply to join</a><a className="btn btn--secondary" href="#contact">Play-test a session</a></div>
      </div></section>
    </>
  );
}
