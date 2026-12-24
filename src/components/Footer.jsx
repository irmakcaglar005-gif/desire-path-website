import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { PAGES } from "./Nav.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="top">
          <div className="stack" style={{ gap: 16 }}>
            <Link className="brand" to="/"><Logo /><span className="word">DESIRE PATH</span></Link>
            <p className="soft">Psychogeographic play for urban belonging.<br />A Vertically Integrated Project (VIP) research team at NYU.</p>
          </div>
          <div><span className="label">Explore</span><ul>{PAGES.slice(1).map(p => <li key={p.to}><Link to={p.to}>{p.label}</Link></li>)}</ul></div>
          <div><span className="label">Get involved</span><ul>{["Join next semester", "Play-test a session", "Partner with us", "Contact form"].map(t => <li key={t}><a href="#contact">{t}</a></li>)}</ul></div>
          <div><span className="label">Contact</span><ul><li>[team email]</li><li>@desirepath.vip</li><li>[Building / room]</li></ul></div>
        </div>
        <div className="bottom"><span>© {new Date().getFullYear()} Desire Path VIP · NYU Vertically Integrated Projects</span><span>Built by the Website team</span></div>
      </div>
    </footer>
  );
}
