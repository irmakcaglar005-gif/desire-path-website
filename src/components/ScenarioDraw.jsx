import { useState } from "react";
import SCENARIOS from "../data/scenarios.json";

const ORDER = ["Fight", "Flee", "Fawn", "Freeze", "Flop", "Comply"];
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Draw a real scenario card written by the team, pick a response, see what it does to your traits.
export default function ScenarioDraw() {
  const [deck, setDeck] = useState(() => shuffle(SCENARIOS.map(s => s.id)));
  const [pos, setPos] = useState(0);
  const [choice, setChoice] = useState(null);
  const card = SCENARIOS[deck[pos]];
  const responses = ORDER.filter(k => card.moves[k]);

  const draw = () => {
    setChoice(null);
    if (pos + 1 >= deck.length) { setDeck(shuffle(SCENARIOS.map(s => s.id))); setPos(0); }
    else setPos(p => p + 1);
  };

  return (
    <section className="section section--tight" id="draw" aria-labelledby="draw-h">
      <div className="wrap">
        <div className="section-head">
          <div className="stack"><span className="eyebrow">Try it yourself</span><h2 className="h2" id="draw-h">Draw a card.</h2></div>
          <p className="lede">{SCENARIOS.length} real scenarios written by our team. Read one, choose how you’d respond, and see what it does to your traits.</p>
        </div>
        <div className="draw">
          <div className="draw-card">
            <div className="top"><span>SCENARIO CARD</span><span>{pos + 1} / {deck.length}</span></div>
            <p className="draw-text">{card.scenario}</p>
            <button type="button" className="btn btn--secondary" onClick={draw}>Draw another card</button>
          </div>
          <div className="responses">
            <span className="label">How do you respond?</span>
            {responses.map((k, i) => {
              const chosen = choice === k;
              return (
                <button key={k} type="button" className={`response response-btn${chosen ? " is-chosen" : ""}${choice && !chosen ? " is-dim" : ""}`} onClick={() => setChoice(k)} aria-pressed={chosen}>
                  <span className="key">{String.fromCharCode(65 + i)}</span>
                  <div>
                    <strong>{k}</strong>
                    {chosen && <p className="small">{card.moves[k]}</p>}
                  </div>
                  {chosen && (
                    <span className="traits">
                      {card.cons[k]?.length ? card.cons[k].map(c => <span key={c.trait} className={`pts ${c.delta < 0 ? "neg" : ""}`}>{c.delta > 0 ? "+" : "−"}{Math.abs(c.delta)} {c.trait.toUpperCase()}</span>) : <span className="pts zero">NO CHANGE</span>}
                    </span>
                  )}
                </button>
              );
            })}
            {choice && <p className="muted small">Now the real question: is that what you’d actually do? Talk it over with whoever you’re playing with.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
