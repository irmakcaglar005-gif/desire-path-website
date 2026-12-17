import { useEffect, useState } from "react";
import { Hero, SectionHead, Card, SessionZero } from "../components/Ui.jsx";
import { QUOTES } from "../data/content.js";

const CHAPTERS = [["background", "1", "Background"], ["theory", "2", "Theory"], ["research", "3", "Summer research"], ["measures", "4", "Measures & next steps"]];
const PILLARS = [["Exploration", "Navigating the environment and engaging with new cultural and spatial details.", "Exposes players to city stressors inside a controlled, imaginative “safe container.”"], ["Role-play", "Portraying a character, in words and actions, with peers or the organizer.", "A rehearsal space for social scripts, perspective-taking and assertiveness without real-world risk."], ["Conflict", "High-stakes tension resolved through mechanics like dice, or through strategy.", "Reduces choice paralysis and builds collaborative problem-solving under pressure."]];
const CIRCLE = [["01", "Forced mimicry"], ["02", "Masked anxiety"], ["03", "Unexpected disruption"], ["04", "Freeze · Fawn · Flee"], ["05", "Lost confidence & voice"]];
const FRAMES = [[1, "The Player", "The real-world person at the table and their environment."], [2, "The Game System", "The “magic circle” of rules, dice and resource cards."], [3, "The Character", "The proxy’s motivations — often an aspirational self."], [4, "The Facilitator", "A supervisory view that recalibrates when game and real life blur."]];
const STRESSORS = [[1, "w", "Sensory stressors", "Subway smells, garbled announcements, rats on the platform."], [2, "s", "Social stressors", "Getting yelled at for walking slow, indifferent bodega staff."], [3, "r", "Systemic stressors", "“Train traffic ahead,” declined cards, late deliveries."]];
const GOALS = [["01", "Qualitative data analysis", "Code and categorize notebooks, reflections and assignments from the Spring 2026 cohort."], ["02", "Literature reviews", "Synthesize research across game studies, narrative therapy and urban sociology."], ["03", "Evidence-based game design", "Translate findings into card mechanics, scenario triggers and archetype traits."], ["04", "Grant writing", "Identify funding pipelines (NSF, NEH, institutional) and draft proposals."], ["05", "Feedback loop protocols", "Build evaluation metrics that refine prototypes from user-testing data."]];
const ARTIFACTS = [["Character sheets", "Baseline avatars and the traits students wish they had."], ["Monthly notebooks", "Ongoing entries tracking shifts in how students see the city."], ["Scenario iterations", "Student-written prompts, from “stranger danger” to social boundaries."], ["Final reflections", "Summative looks back at what changed over the semester."]];
const BREAKTHROUGHS = [["01", "The avatar as a shield", "Character sheets moved personal emotions onto fictional personas. Defenses dropped, and vulnerability and empathy across the cohort came quickly."], ["02", "Identity shapes every choice", "When prompts shifted from physical hazards to unwritten social rules, students facing the identical scenario reasoned in completely different ways, rooted in their own backgrounds."], ["03", "Agency and voice", "The game room worked as a shared “cosmopolitan canopy.” Students tracked their own defensive habits, turned private anxiety into shared stories, and regained confidence."]];
const OBSERVABLES = [["Decision making", "Reduce choice paralysis and “analysis paralysis.”", "The player commits to a character action within 30 seconds of a challenge, using a timer."], ["Perspective taking", "Use theory of mind to read social cues.", "The player correctly identifies an NPC’s motivation or emotional state 3 times per session."], ["Social engagement", "Increase spontaneous peer interaction and self-advocacy.", "The player handles a conflict with an “Indifferent Bodega Clerk” NPC using assertiveness scripts 3 times per cycle."]];
const REFS = ["Anderson, 2004", "Bannister & Kearns, 2013", "Boccamazzo & Connell, 2020", "Goffman, 1956", "Simmel, 1903", "Verkuyten et al., 2020"];

export default function Theory() {
  const [active, setActive] = useState("1");
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(en => en.isIntersecting && setActive(en.target.dataset.chapter)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("[data-chapter]").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Hero eyebrow="Theory" line1="The theory behind" line2="the game." lede="Desire Path: psychogeographic play for urban belonging. This page lays out the framework the game is built on, and what our Summer 2026 research found when we tracked a cohort of students through a semester of play." />

      <nav className="chapter-nav" aria-label="On this page">
        <span className="label">On this page</span>
        {CHAPTERS.map(([id, n, t]) => <a key={id} href={`#${id}`} className={active === n ? "is-active" : ""} aria-current={active === n ? "true" : undefined}>{n} {t}</a>)}
      </nav>

      <div data-chapter="1">
        <section className="section" id="background"><div className="wrap">
          <SectionHead eyebrow="Part 1 · Background" title="Foundations of applied role-playing games." side="Desire Path grows out of applied tabletop role-playing: using a game as a vessel for goals outside the game itself." />
          <div className="grid g2 gap-48 mb-48">
            <div className="stack"><span className="label">What is a TTRPG?</span><p style={{ fontSize: 20 }}>Tabletop role-playing games are collaborative, open-ended stories where players take on characters inside a structured fictional world. There is no fixed win or loss; control of the story is shared.</p><p className="muted">An organizer acts as both narrator and listener, designing scenes that ask for social engagement and flexible thinking.</p></div>
            <div className="stack"><span className="label">Why games?</span><p style={{ fontSize: 20 }}>Compared with interviews or observation alone, games give us two advantages for studying how students feel about the city:</p>
              <p className="muted"><strong style={{ color: "var(--ink)" }}>1 · Depersonalization.</strong> A character gives players neutral ground to talk about belonging without talking directly about themselves.</p>
              <p className="muted"><strong style={{ color: "var(--ink)" }}>2 · Engagement.</strong> The social, hands-on nature of play keeps people participating without outside incentives.</p></div>
          </div>
          <span className="label">The three pillars of play</span>
          <div className="grid g3" style={{ marginTop: 16 }}>{PILLARS.map(([a, b, c]) => (
            <div className="card" key={a}><h3 className="h3">{a}</h3><p>{b}</p><hr className="rule" /><span className="label">Utility for belonging</span><p className="muted small">{c}</p></div>
          ))}</div>
        </div></section>

        <section className="section"><div className="wrap">
          <SectionHead eyebrow="Part 1 · The problem" title="The urban frontstage." side="Students arriving in a dense city meet overwhelming scenarios that can trigger hyperarousal and threats to social identity. To get by, many adopt a “blasé” attitude — projecting an unbothered, hyper-competent version of themselves." />
          <div className="card"><span className="label">The vicious circle of intolerance</span>
            <div className="circle">{CIRCLE.map(([n, t], i) => (
              <span key={n} style={{ display: "contents" }}>
                <div className={`node${n === "04" ? " hot" : ""}`}><span className="label" style={n === "04" ? { color: "var(--orange)" } : undefined}>{n}</span><br />{t}</div>
                {i < CIRCLE.length - 1 && <span className="arrow">→</span>}
              </span>
            ))}</div>
            <p className="muted small">↺ …and the cycle repeats. Standard orientation skips this friction entirely. Desire Path replaces mimicry with a normalizing pathway to belonging.</p>
          </div>
        </div></section>
      </div>

      <div data-chapter="2">
        <section className="section" id="theory"><div className="wrap">
          <SectionHead eyebrow="Part 2 · Four frames" title="Four frames and the Urban Exposure Model." side="Frame Theory (Boccamazzo & Connell, 2020) lets the organizer track where a player’s attention is. The Urban Exposure Model turns NYC stressors into tangible scenarios." />
          <div className="grid g2">{FRAMES.map(([i, a, b]) => (
            <div className={`card${i === 4 ? " card--dark" : ""}`} key={i}><span className={`label${i === 4 ? " on-dark-label" : ""}`}>Frame {i}</span><h3 className="h3">{a}</h3><p className={`small ${i === 4 ? "soft" : "muted"}`}>{b}</p></div>
          ))}</div>
          <div className="grid g3 mt-32">{STRESSORS.map(([i, c, a, b]) => <div className="stressor" key={i}><span className={`badge team-${c}`}>{i}</span><strong>{a}</strong><p className="muted small">{b}</p></div>)}</div>
        </div></section>

        <section className="section section--dark"><div className="wrap">
          <SectionHead eyebrow="Part 2 · Bleed & proxies" title="Bleed and character proxies." side="Emotion flows both ways between player and character. That flow is what lets practice in the game carry over." />
          <div className="grid g2">
            <Card label="Bleed-in · Player → character" title="A hard day shows up in play." titleClass="h3"><p className="muted">A player stressed by a failed midterm had her character act with unusual aggression. The organizer introduced a “Midterm Mimic” encounter so she could work through that frustration safely inside the game.</p></Card>
            <Card label="Bleed-out · Character → player" title="Growth in the game carries home." titleClass="h3"><p className="muted">A player whose character felt overwhelmed by a powerful enemy was reminded by a teammate that the group had her back. She later said her character’s experience of being supported in a crisis helped her manage her own anxiety.</p></Card>
          </div>
          <div className="card card--orange grid g2 mt-24" style={{ gap: 40 }}>
            <div className="stack" style={{ gap: 12 }}><span className="label">Character proxies</span><h3 className="h3">Your character is your alibi.</h3><p>A character gives players a “psychosocial moratorium”: lower real-world stakes, so they can try out an aspirational self with traits they feel they lack.</p></div>
            <div className="stack" style={{ gap: 12 }}><span className="label">Example · The Halgen encounter</span><p>An NPC keeps pushing unwanted “help” that gets in the party’s way. Playing her rogue, a player sets a firm boundary: “We have this under control. If you want to help, go warn the city guard.” She later used the same assertiveness script with real peers.</p></div>
          </div>
        </div></section>
      </div>

      <div data-chapter="3">
        <section className="section" id="research"><div className="wrap grid g2 gap-64 start">
          <div className="stack"><span className="eyebrow">Part 3 · Research goals</span><h2 className="h2">From student stories to a validated tool for belonging.</h2><p className="muted">We analyze qualitative data from VIP student reflections, ground our mechanics in game studies, narrative therapy and urban sociology, and pursue grant funding to scale the prototype — cards, board game and digital — into a tool for community belonging.</p></div>
          <ol className="goal-list">{GOALS.map(([n, a, b]) => <li key={n}><span className="label">{n}</span><div><h3 className="h4">{a}</h3><p className="muted small">{b}</p></div></li>)}</ol>
        </div></section>

        <section className="section"><div className="wrap">
          <SectionHead eyebrow="Part 3 · Methods" title="20 students. One semester. Four kinds of artifacts." />
          <div className="grid g4">{ARTIFACTS.map(([a, b]) => <div className="card" key={a}><div className="placeholder" style={{ aspectRatio: "3/2" }}>{a.toUpperCase()}</div><h3 className="h4" style={{ fontSize: 28 }}>{a}</h3><p className="muted small">{b}</p></div>)}</div>
        </div></section>

        <section className="section section--dark"><div className="wrap">
          <SectionHead eyebrow="Part 3 · Findings (UGSRP 2026)" title="What a semester of play showed us." side="A longitudinal qualitative study of 20 students, tracking character sheets, monthly notebooks, scenario drafts and final reflections." />
          <div className="card" style={{ padding: 40 }}><span className="label">Objective</span><p className="objective">University orientation leans on icebreakers, campus tours and the assumption that students will simply imitate a confident ideal. We tested Desire Path as an alternative: a low-stakes communal “backstage” where students can lower their guard, see their own behavior from the outside, and hear where their city experiences match or differ from their peers’.</p></div>
          <p className="label" style={{ margin: "40px 0 16px" }}>Three breakthroughs</p>
          <div className="grid g3">{BREAKTHROUGHS.map(([n, a, b]) => <Card key={n} label={n} title={a}><p className="muted small">{b}</p></Card>)}</div>
          <div className="grid g2 mt-24">
            <blockquote className="card card--orange" style={{ margin: 0 }}><p className="quote quote--sm">{QUOTES[0][0]}</p><span className="label">— Kayla, 21</span></blockquote>
            <blockquote className="card card--orange" style={{ margin: 0 }}><p className="quote quote--sm">“After hearing stories from my fellow classmates, I found more similarities, and I started to walk out of my comfort zone… I found my own authentic voice and agency.”</p><span className="label">— Catherine, 22 &amp; Ava, 22 · Synthesized reflection</span></blockquote>
          </div>
          <Card className="mt-24" label="Discussion"><p className="muted">Desire Path interrupts the “vicious circle of intolerance” by turning individual stress into a shared, collective asset. Belonging grows from tolerance rather than aspiration, and is reinforced through acts of maintenance, not creation.</p></Card>
        </div></section>
        <SessionZero title="Every campaign starts with Session Zero" />
      </div>

      <div data-chapter="4">
        <section className="section" id="measures"><div className="wrap">
          <SectionHead eyebrow="Part 4 · What we measure" title="Goals and observables." side="The organizer tracks measurable behaviors tied to the city, not just how a session felt." />
          <table className="table">
            <thead><tr><th scope="col">Focus area</th><th scope="col">Objective</th><th scope="col">Observable measurement</th></tr></thead>
            <tbody>{OBSERVABLES.map(([a, b, c]) => <tr key={a}><td data-h="Focus area">{a}</td><td data-h="Objective">{b}</td><td data-h="Observable measurement">{c}</td></tr>)}</tbody>
          </table>
        </div></section>

        <section className="section"><div className="wrap">
          <SectionHead eyebrow="Part 4 · Limitations & future work" title="Where the research goes next." />
          <div className="grid g3">
            <div className="card"><span className="label">Limitations</span><p><strong>Cohort size:</strong> a localized group of 20 students, which limits broad generalization.</p><p className="muted"><strong style={{ color: "var(--ink)" }}>Self-reported data:</strong> notebooks, scenarios and reflections depend on students’ comfort sharing and on hindsight.</p></div>
            <Card label="Phase 1" title="Grants & metrics"><p className="muted small">Secure grant funding and design quantitative metrics and feedback loops for a mixed-methods framework.</p></Card>
            <Card label="Phase 2" title="Multi-cohort expansion"><p className="muted small">Test with more student cohorts, including other universities and high school students.</p></Card>
          </div>
          <div className="card card--dark phase3 mt-24"><span className="label on-dark-label">Phase 3</span><h3 className="h4">Digital deployment</h3><p className="small soft" style={{ maxWidth: 520 }}>Turn the validated card prototypes, traits and scenarios into a cross-platform digital version for onboarding at scale.</p></div>
        </div></section>

        <section className="section section--tight"><div className="wrap grid g2 gap-48">
          <div><span className="label">Works cited</span><ul className="refs muted small">{REFS.map(r => <li key={r}>{r}</li>)}</ul></div>
          <div><span className="label">Acknowledgement</span><p className="muted small" style={{ marginTop: 12 }}>We thank NYU Tandon School of Engineering’s Office of Undergraduate Academics for funding this project, and Dede Thompson Bartlett for her support of the Undergraduate Summer Research Program (UGSRP).</p></div>
        </div></section>
      </div>
    </>
  );
}
