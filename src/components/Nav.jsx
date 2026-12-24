import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";

export const PAGES = [
  { to: "/", label: "Home" },
  { to: "/game", label: "The Game" },
  { to: "/people", label: "People" },
  { to: "/map", label: "The Map" },
  { to: "/theory", label: "Theory" },
  { to: "/experiences", label: "Experiences & Awards", short: "Experiences" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const openerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menuRef.current?.querySelector("a,button")?.focus();
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => { setOpen(false); openerRef.current?.focus(); };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="inner">
          <Link className="brand" to="/" aria-label="Desire Path home">
            <Logo /><span className="word">DESIRE PATH</span><span className="tag">VIP TEAM</span>
          </Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {PAGES.slice(1).map(p => <li key={p.to}><NavLink to={p.to}>{p.short ?? p.label}</NavLink></li>)}
            </ul>
          </nav>
          <a className="btn btn--primary nav-cta" href="#contact">Contact us</a>
          <button ref={openerRef} className="menu-btn" type="button" aria-label="Open menu" aria-controls="menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <div className={`scrim${open ? " is-open" : ""}`} onClick={close} />
      <div ref={menuRef} className={`menu${open ? " is-open" : ""}`} id="menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <div className="menu-top">
          <span className="label soft">Menu</span>
          <button className="menu-close" type="button" aria-label="Close menu" onClick={close}>✕</button>
        </div>
        <nav aria-label="Mobile">
          <ul>{PAGES.map(p => <li key={p.to}><NavLink to={p.to} end={p.to === "/"}>{p.label}</NavLink></li>)}</ul>
        </nav>
        <div className="menu-foot">
          <a className="btn" href="#contact" onClick={() => setOpen(false)}>Contact us</a>
          <span className="small soft">Play-tests, joining the VIP, research collaborations.</span>
        </div>
      </div>
    </>
  );
}
