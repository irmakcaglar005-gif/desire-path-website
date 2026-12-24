import { Link } from "react-router-dom";
import { Hero, SectionHead, Chips, Board, Card, SessionZero } from "../components/Ui.jsx";
import DeckIcon from "../components/DeckIcon.jsx";
import ScenarioDraw from "../components/ScenarioDraw.jsx";
import { DECKS, STEPS } from "../data/content.js";

const FORMATS = [["Card deck photo", "Prototype", "Card game", "The first deck of scenario cards, used with the Spring 2026 cohort."], ["board", "Current prototype", "Board game", "A multiplayer NYC board with five life zones, Power Up, Power Down and Switch spaces."], ["App screens — later", "Phase 3 · Planned", "Digital", "A cross-platform version to bring Desire Path to more campuses."]];

export default function Game() {
  return (
    <>
      <Hero eyebrow="The game" line1="Every turn is" line2="a city moment."
        lede="Desire Path is a multiplayer board game built from real NYC moments. Move around the city, draw a card from the space you land on, and choose how your character responds. There is no winning or losing, only noticing where your choices match, or don’t match, what you would really do.">
        <Chips items={["Multiplayer", "5 decks + resources", "60–90 min", "No experience needed"]} />
      </Hero>
      <Board caption="Fig. 1 — The current Desire Path board: five life zones around a map of NYC neighborhoods." />

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="What’s in the box" title="Five decks. One city." side="Each colored space on the board has its own deck of real NYC moments. Resource cards are the wild cards that can double your points." />
        <div className="grid g3">{DECKS.map(([k, n, d]) => (
          <div className="card" key={k} style={{ padding: "20px 20px 28px" }}>
            <div className={`deck-art deck-${k}`}>{n.toUpperCase()}<DeckIcon kind={k} /></div>
            <span className="label">{n} · {k === "resource" ? "wild card" : "deck"}</span>
            <h3 className="h4">{n}</h3><p className="muted small">{d}</p>
          </div>
        ))}</div>
        <div className="grid g2 mt-24">
          <Card label="Your traits" title="Five traits on your character sheet.">
            <Chips items={["Empathy", "Knowledge", "Hope", "Hustle", "Power"]} />
            <p className="muted small">Every card shifts your traits up or down depending on how you respond. Traits can never add up to more than your level.</p>
          </Card>
          <div className="card card--dark"><span className="label on-dark-label">The compass</span><h3 className="h4">Five ways to respond.</h3>
            <Chips light items={["Fight", "Flee", "Fawn", "Freeze", "Flop"]} />
            <p className="small soft">The same survival reflexes we noticed on the subway. No answer is wrong; each one costs or earns something different.</p>
          </div>
        </div>
      </div></section>

      <section className="section section--dark"><div className="wrap">
        <SectionHead eyebrow="How a turn works" title="Move. Draw. Respond. Reflect." side="Players take turns moving around the board. Each turn is short, so everyone gets many small chances to try something new, and to hear how someone else would handle the same moment." />
        <div className="steps">{STEPS.map(([c, n, t, d]) => <div className="card" key={n}><span className="step-num" style={{ background: c }}>{n}</span><h3 className="h4">{t}</h3><p className="small">{d}</p></div>)}</div>
        <p className="muted small mt-32">↺ Land on Power Up, Power Down or Switch to change your traits or trade places. <Link to="/map">See The Map</Link> for every space.</p>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="A sample turn" title="The Union Square door." />
        <div className="sample">
          <div className="scenario-card"><div className="top">SUBWAY</div><div className="body">
            <h3 className="h4" style={{ fontSize: 26 }}>Union Square stop.</h3>
            <p className="small">You need to get off at Union Square, but someone is blocking the door and won’t move.</p>
            <span className="label">Subway deck · Card 4</span>
          </div></div>
          <div className="responses">
            <span className="label">Choose a response</span>
            <div className="response"><span className="key">A</span><div><strong>Freeze or Flop</strong><p className="muted small">Stay put and ride to the next stop. −1 Hustle</p></div></div>
            <div className="response"><span className="key">B</span><div><strong>Fawn</strong><p className="muted small">“So sorry, excuse me, this is my stop!” +1 Hustle</p></div></div>
            <div className="response is-chosen"><span className="key">C</span><div><strong>Fight</strong><p className="small soft">Step forward firmly and squeeze past before the doors close.</p></div><span className="pts">+1 HUSTLE</span></div>
            <p className="muted small">Then the table compares: who froze, who apologized, who pushed through, and why? Same card, very different answers.</p>
          </div>
        </div>
      </div></section>

      <ScenarioDraw />

      <section className="section section--tight"><div className="wrap grid g2">
        <Card label="Traits" title="Points for how you respond." titleClass="h3"><p className="muted">Each response raises or lowers Empathy, Knowledge, Hope, Hustle or Power. Resource cards like a subway map or health insurance double your points when you work them into your story.</p></Card>
        <Card className="card--orange" label="Bleed" title="When the game and real life blur." titleClass="h3"><p>Bleed-in: a rough real-world day shows up in your character’s choices. Bleed-out: a character’s breakthrough — like being supported in a crisis — carries back into your own life. The facilitator watches for both.</p></Card>
      </div></section>
      <SessionZero title="Before the first roll — Session Zero" />

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Three ways to play" title="From card deck to screen." />
        <div className="grid g3">{FORMATS.map(([ph, tag, t, d]) => (
          <div className="card" key={t}>
            <div className="placeholder">{ph === "board" ? <img className="board-thumb" src={`${import.meta.env.BASE_URL}img/board.jpg`} alt="" loading="lazy" /> : ph}</div>
            <span className="chip chip--start">{tag}</span><h3 className="h4">{t}</h3><p className="muted small">{d}</p>
          </div>
        ))}</div>
      </div></section>
    </>
  );
}
