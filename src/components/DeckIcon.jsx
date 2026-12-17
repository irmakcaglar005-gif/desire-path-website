const W = { stroke: "#fff", strokeWidth: 5, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
export default function DeckIcon({ kind }) {
  switch (kind) {
    case "subway": return <svg viewBox="0 0 120 120" aria-hidden="true"><g {...W}><path d="M20 110V55a40 40 0 0 1 80 0v55" /><rect x="38" y="40" width="44" height="50" rx="10" /><path d="M38 66h44M50 90l-10 16M70 90l10 16" /></g></svg>;
    case "apartment": return <svg viewBox="0 0 120 120" aria-hidden="true"><g {...W}><rect x="25" y="20" width="70" height="90" /><path d="M15 110h90M52 110V90h16v20M38 34h10v10H38zM55 34h10v10H55zM72 34h10v10H72zM38 54h10v10H38zM55 54h10v10H55zM72 54h10v10H72z" /></g></svg>;
    case "campus": return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 25 10 48l50 23 50-23z" fill="#fff" /><path d="M32 60v24c0 8 56 8 56 0V60L60 73z" fill="#fff" /><path d="M100 52v30" {...W} /></svg>;
    case "career": return <svg viewBox="0 0 120 120" aria-hidden="true"><g {...W}><rect x="15" y="38" width="90" height="64" rx="6" /><path d="M45 38V28h30v10M15 62h90" /><rect x="52" y="56" width="16" height="12" rx="2" /></g></svg>;
    case "sociability": return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M12 30h56a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H36l-16 14V70h-8a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill="#fff" opacity=".85" /><path d="M52 50h56a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6h-8v14L84 90H52a6 6 0 0 1-6-6V56a6 6 0 0 1 6-6z" fill="#fff" /></svg>;
    default: return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M38 42a22 22 0 1 1 32 19c-7 4-10 8-10 15v4" stroke="#fff" strokeWidth="16" fill="none" strokeLinecap="round" /><circle cx="60" cy="104" r="9" fill="#fff" /></svg>;
  }
}
