// Small building blocks shared by every page.
export function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>;
}

export function SectionHead({ eyebrow, title, side, id }) {
  return (
    <div className="section-head">
      <div className="stack">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="h2" id={id}>{title}</h2>
      </div>
      {side && <p className="lede">{side}</p>}
    </div>
  );
}

export function Hero({ eyebrow, line1, line2, lede, children }) {
  return (
    <section className="section hero">
      <div className="wrap stack" style={{ gap: 32 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="display">{line1}<br /><span className="accent">{line2}</span></h1>
        <p className="lede">{lede}</p>
        {children}
      </div>
    </section>
  );
}

export function Chips({ items, light }) {
  return <div className="chips">{items.map(i => <span key={i} className={`chip${light ? " chip--light" : ""}`}>{i}</span>)}</div>;
}

const DECKS = [["subway", "Subway"], ["apartment", "Apartment"], ["career", "Career"], ["campus", "Campus"], ["sociability", "Sociability"]];

export function Board({ caption }) {
  return (
    <section className="section section--tight">
      <figure className="wrap" style={{ margin: "0 auto" }}>
        <div className="board">
          <img src={`${import.meta.env.BASE_URL}img/board.jpg`} width="1800" height="1351" loading="lazy"
            alt="The Desire Path board: a loop of colored spaces (Subway, Apartment, Career, Campus, Sociability) around a lettered map of New York neighborhoods, with Start, Power Up, Switch and Power Down corners and a Fight/Flee/Fawn/Freeze/Flop compass in the center." />
        </div>
        <div className="legend">
          <span className="label">Key</span>
          {DECKS.map(([k, n]) => <span key={k}><i className="sw" style={{ background: `var(--${k})` }} />{n} deck</span>)}
          <span className="muted">Corners: Start · Power Up · Switch · Power Down</span>
          <span className="muted">Center: Fight · Flee · Fawn · Freeze · Flop</span>
        </div>
        <figcaption className="figcap"><span>{caption}</span><span className="label">Current prototype · Fall 2026</span></figcaption>
      </figure>
    </section>
  );
}

export function Card({ label, title, children, className = "", titleClass = "h4" }) {
  return (
    <div className={`card ${className}`}>
      {label && <span className="label">{label}</span>}
      {title && <h3 className={titleClass}>{title}</h3>}
      {children}
    </div>
  );
}

export function SessionZero({ title }) {
  const tools = [["Lines", "Topics that never enter the story."], ["Veils", "Moments that happen “off-camera.”"], ["X-Card", "Stop any scene, no questions asked."], ["Luxton Technique", "Say exactly what you need in the moment."]];
  return (
    <section className="section section--tight">
      <div className="wrap card outline-card">
        <span className="label">{title}</span>
        {title.startsWith("Before") && <h3 className="h3">Every group sets its own norms first. Safety is what makes it possible to be honest at the table.</h3>}
        <div className="grid g4" style={{ gap: 20 }}>
          {tools.map(([t, d]) => <div key={t}><strong>{t}</strong><p className="muted small">{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}
