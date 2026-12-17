import { Hero, SectionHead, Chips, Board, Card } from "../components/Ui.jsx";
import { CORNERS, ZONES, QUOTES } from "../data/content.js";

const STEPS = [["01", "Read it out loud", "The player who lands on a space reads the card to the whole table."], ["02", "Everyone answers", "Each player says how their character would respond, then the active player commits."], ["03", "Compare", "The table talks about why answers were different: background, culture and how well you know the neighborhood."]];

export default function MapPage() {
  return (
    <>
      <Hero eyebrow="Multiplayer · The map" line1="Read the city," line2="space by space."
        lede="The board is a map of New York that everyone shares. Each player moves around the same loop of spaces, lands in a different part of their life, and responds to the same city in their own way. Here is how to read it.">
        <Chips items={["2+ players", "1 shared board", "4 corners", "5 life zones"]} />
      </Hero>
      <Board caption="Fig. 2 — The board: a loop of colored spaces around a lettered map of NYC neighborhoods." />

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Start here" title="The four corners." side="The corners break up the loop. Landing on one changes your traits or your position instead of drawing a card." />
        <div className="grid g4">{CORNERS.map(([e, t, d, c]) => (
          <div className="card" key={t}><span className="swatch-bar" style={{ background: c }} /><span className="label">{e}</span><h3 className="h4">{t}</h3><p className="muted small">{d}</p></div>
        ))}</div>
      </div></section>

      <section className="section section--dark"><div className="wrap">
        <SectionHead eyebrow="The spaces" title="Five life zones." side="The colored spaces repeat all the way around the board. The color you land on is the deck you draw from." />
        {ZONES.map(([k, n, d]) => (
          <div className="zone-row" key={k}><div className="tile" style={{ background: `var(--${k})` }}>{n.toUpperCase()}</div><h3 className="h4">Draw from the {n} deck</h3><p className="small soft">{d}</p></div>
        ))}
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="The center" title="The map and the compass." />
        <div className="grid g2">
          <Card label="Neighborhoods" title="A real map, lettered A to QQ." titleClass="h3"><p className="muted">The middle of the board is a map of New York divided into lettered neighborhoods. Scenario cards happen in real places, like Union Square, Herald Square, Williamsburg and Prospect Heights, so players can point to where the story happens and share what that part of the city means to them.</p></Card>
          <div className="card card--dark"><span className="label on-dark-label">The compass</span><h3 className="h3">Five ways to respond.</h3>
            <div className="compass" role="img" aria-label="Compass: Fawn at the top, Flee on the left, Freeze in the middle, Fight on the right, Flop at the bottom">
              <span className="c-fawn">FAWN</span><span className="c-flee">FLEE</span><span className="c-freeze">FREEZE</span><span className="c-fight">FIGHT</span><span className="c-flop">FLOP</span>
            </div>
            <p className="small soft">Freeze sits in the middle, the reflex most of us fall back on. Every scenario card lists what each response does to your traits.</p>
          </div>
        </div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Multiplayer" title="Same card, different answers." side="The board is shared, so every card becomes a group conversation." />
        <div className="grid g3">{STEPS.map(([n, t, d]) => <Card key={n} label={n} title={t}><p className="muted small">{d}</p></Card>)}</div>
        <blockquote className="card card--orange big-quote"><p className="quote">{QUOTES[1][0]}</p><span className="label">— {QUOTES[1][1]} · Spring 2026 cohort</span></blockquote>
      </div></section>
    </>
  );
}
