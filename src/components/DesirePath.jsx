import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { LANDMARKS } from "../data/landmarks.js";

const SVGNS = "http://www.w3.org/2000/svg";
// Boxes around the actual lines of text (and each chip/button), not the full-width blocks around them,
// so the road only breaks right where words are.
function tightRects(els) {
  const out = [];
  const range = document.createRange();
  for (const el of els) {
    if (el.matches(".chips, .btn-row, .legend, .filters, .compass")) {
      for (const c of el.children) { const r = c.getBoundingClientRect(); if (r.width && r.height) out.push(r); }
      continue;
    }
    range.selectNodeContents(el);
    for (const r of range.getClientRects()) if (r.width > 2 && r.height > 2) out.push(r);
  }
  return out;
}
const SOLID_PARENTS = ".card, .section--dark, .section--orange, .board, .form, .scenario-card, .draw-card, .response, .person, .table, .site-footer";
const TEXT_BLOCKS = "main h1, main h2, main h3, main p, main li, main .label, main .eyebrow, main .num, main .link-arrow, main .chips, main .btn-row, main .legend, main .filters, main .figcap, main .compass, main blockquote";
const OBSTACLES = "main h1, main h2, main h3, main p, main .card, main .btn, main img, main .chip, main table, main .legend, main .person, main .placeholder, main .num, main .eyebrow, main .label, main blockquote, main .zone-row, main .station, main .compass, main .circle, main form, main .scenario-card, main .response, main li, main .filters, main .chapter-nav, main .section--dark, main .section--orange, main .board, main .deck-art, main .badge, main .stats, main .link-arrow";

/**
 * The orange "desire path" drawn behind the page, and the walker who follows it as you scroll.
 * - The path is regenerated to fit the page on every route change and resize.
 * - The walker stays on screen: ~22% down the viewport at the top of the page, ~72% at the bottom.
 * - He faces the way he's walking, swings his arms and legs while moving, and the walked part turns solid.
 * - Every turn of the path is a "stop" with an NYC landmark. On laptops the stops sit in the empty side
 *   margins; a short trail of footprints follows him so the road reads even where it passes behind cards.
 */
export default function DesirePath() {
  const layerRef = useRef(null);
  const walkerRef = useRef(null);
  const trailRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const layer = layerRef.current, walker = walkerRef.current, trail = trailRef.current;
    if (!layer || !walker || !trail) return;
    const steps = [...trail.children];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pathEl, walkedEl, lut = [], total = 0, current = 0, target = 0, facing = 1, raf = null, idle = null, rebuildT = null, stops = [], dir = 1, zones = [], mode = "walk", holeRects = [], pieces = [], riverPieces = () => "", riverBoxes = () => [];

    function build() {
      const W = document.documentElement.clientWidth;
      layer.style.height = "0px";
      const H = document.documentElement.scrollHeight;
      const nav = document.querySelector(".site-nav");
      const navH = nav ? nav.offsetHeight : 80;
      const mobile = W < 640, tablet = W >= 640 && W < 1024;
      // Laptop: turn in the middle of the empty side margins so landmarks never sit on content.
      const contentLeft = Math.max(120, (W - 1200) / 2);
      const xa = mobile ? W * 0.1 : tablet ? 34 : contentLeft / 2;
      const xb = mobile ? W * 0.9 : tablet ? W - 34 : W - contentLeft / 2;
      const lmW = mobile ? 64 : tablet ? 84 : Math.min(150, contentLeft - 26);
      const lmH = lmW * 160 / 120 + (mobile ? 0 : 48);
      const step = mobile ? 560 : tablet ? 760 : 900;

      // Everything a landmark must not cover: text, cards, images and colored sections.
      const obstacles = [...document.querySelectorAll(OBSTACLES)].map(el => {
        const r = el.getBoundingClientRect();
        return { l: r.left + window.scrollX, t: r.top + window.scrollY, r: r.right + window.scrollX, b: r.bottom + window.scrollY };
      }).filter(o => o.r > o.l && o.b > o.t);
      const isFree = (x, y) => {
        const box = { l: x - lmW / 2 - 6, r: x + lmW / 2 + 6, t: y - lmH - 6, b: y + 12 };
        if (box.l < -lmW * 0.25 || box.r > W + lmW * 0.25 || box.t < navH) return false;
        return !obstacles.some(o => o.l < box.r && o.r > box.l && o.t < box.b && o.b > box.t);
      };
      // The empty spot nearest to where the turn would naturally be (phones/iPads may also slide sideways).
      const findStop = (x0, y0, onRight) => {
        const xs = mobile || tablet
          ? Array.from({ length: 12 }, (_, i) => onRight ? W * 0.55 + (W * 0.45 - lmW / 2) * (i / 11) : lmW / 2 + (W * 0.45 - lmW / 2) * (i / 11))
          : [x0];
        const cands = [];
        for (let dy = -step * 0.4; dy <= step * 0.4; dy += 20) for (const x of xs) cands.push({ x, y: y0 + dy, d: Math.abs(dy) + Math.abs(x - x0) * 0.6 });
        cands.sort((a, b) => a.d - b.d);
        return cands.find(c => isFree(c.x, c.y)) || null;
      };

      const endY = H - 120;
      const pts = [{ x: xb, y: navH + 110, lm: false }];
      const startSpot = findStop(xb, navH + 170, true);
      const beside = sp => ({ x: sp.x + (sp.x < W / 2 ? 1 : -1) * lmW * 0.62, y: sp.y, lmX: sp.x, lm: true });
      if (startSpot && startSpot.y < navH + 330) Object.assign(pts[0], beside(startSpot));
      let y = pts[0].y, right = true;
      while (y + step < endY) {
        y += step; right = !right;
        const x0 = right ? xb : xa;
        const spot = findStop(x0, y, right);
        if (spot && spot.y < endY - 200 && spot.y > y - step * 0.4) { pts.push(beside(spot)); y = spot.y; }
        else pts.push({ x: x0, y, lm: false });
      }
      pts.push({ x: right ? xa + (xb - xa) * 0.3 : xb - (xb - xa) * 0.3, y: endY, lm: false });
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dy = b.y - a.y;
        d += ` C ${a.x.toFixed(1)} ${(a.y + dy * 0.55).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - dy * 0.55).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }
      layer.style.height = H + "px";
      layer.innerHTML = "";
      const svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("preserveAspectRatio", "none");
      // The road slips under text and comes back on the other side. It's drawn as separate pieces that skip
      // any text sitting on the page background, so nothing overlays the page and scrolling stays cheap.
      const pad = mobile ? 8 : 14;
      const toBoxes = rects => rects.map(r => ({ l: r.left + window.scrollX - pad, t: r.top + window.scrollY - pad, r: r.right + window.scrollX + pad, b: r.bottom + window.scrollY + pad }));
      const pageText = tightRects([...document.querySelectorAll(TEXT_BLOCKS)].filter(el => !el.closest(SOLID_PARENTS)));
      const boxes = toBoxes(pageText);
      holeRects = boxes;
      const guide = document.createElementNS(SVGNS, "path");
      guide.setAttribute("d", d);
      guide.setAttribute("fill", "none"); guide.setAttribute("stroke", "none");
      svg.appendChild(guide); // kept in the DOM so length measurements work in every browser
      const guideLen = guide.getTotalLength();
      // visible pieces of the path: [{from, to, d}]
      pieces = (holes => {
        const out = []; let cur = null;
        for (let l = 0; l <= guideLen + 4; l += 4) {
          const L = Math.min(l, guideLen), q = guide.getPointAtLength(L);
          const hidden = holes.some(h => q.x > h.l && q.x < h.r && q.y > h.t && q.y < h.b);
          if (!hidden) { if (!cur) { cur = { from: L, pts: [] }; out.push(cur); } cur.pts.push(q); cur.to = L; }
          else cur = null;
          if (L === guideLen) break;
        }
        return out.filter(pc => pc.pts.length > 14).map(pc => ({ from: pc.from, to: pc.to, d: "M" + pc.pts.map(q => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("L") }));
      })(boxes);
      const mkPiece = (pc, cls, sw) => { const e = document.createElementNS(SVGNS, "path"); e.setAttribute("d", pc.d); e.setAttribute("class", cls); if (sw) e.setAttribute("stroke-width", sw); svg.appendChild(e); return e; };
      pieces.forEach(pc => mkPiece(pc, "path-band", mobile ? 18 : 30));
      pieces.forEach(pc => mkPiece(pc, "path-dots", 3));
      pieces.forEach(pc => { pc.el = mkPiece(pc, "path-walked"); pc.len = pc.el.getTotalLength(); pc.el.style.strokeDasharray = `${pc.len} ${pc.len}`; pc.el.style.strokeDashoffset = String(pc.len); });
      pathEl = guide;
      walkedEl = null;
      const tmpPath = guide; const total0 = () => guideLen;
      // same idea for rivers, in each dark section's own coordinates
      riverPieces = holes => (() => {
        const out = []; let cur = null;
        for (let l = 0; l <= guideLen + 4; l += 4) {
          const L = Math.min(l, guideLen), q = guide.getPointAtLength(L);
          const hidden = holes.some(h => q.x > h.l && q.x < h.r && q.y > h.t && q.y < h.b);
          if (!hidden) { if (!cur) { cur = []; out.push(cur); } cur.push(q); } else cur = null;
          if (L === guideLen) break;
        }
        return out.filter(p => p.length > 14).map(p => "M" + p.map(q => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("L")).join(" ");
      })();
      riverBoxes = toBoxes;
      layer.appendChild(svg);

      // Rivers: the road is hidden behind dark sections, so he crosses them by boat on the East / Hudson River.
      document.querySelectorAll(".river").forEach(r => r.remove());
      zones = [];
      let riverN = 0;
      document.querySelectorAll("main .section--dark, main .section--orange").forEach(sec => {
        const r = sec.getBoundingClientRect();
        const top = r.top + window.scrollY, bottom = top + r.height;
        const dark = sec.classList.contains("section--dark");
        zones.push({ top, bottom, mode: dark ? "boat" : "chute" });
        if (!dark) return;
        const river = document.createElement("div");
        river.className = "river";
        river.setAttribute("aria-hidden", "true");
        const name = riverN++ % 2 === 0 ? "East River" : "Hudson River";
        const secText = tightRects([...sec.querySelectorAll(TEXT_BLOCKS)].filter(el => !el.closest(".card, .river")));
        const rd = riverPieces(riverBoxes(secText));
        river.innerHTML = `<svg viewBox="0 ${top.toFixed(1)} ${W} ${r.height.toFixed(1)}" preserveAspectRatio="none"><path d="${rd}" class="river-water" stroke-width="${mobile ? 46 : 84}"/><path d="${rd}" class="river-waves"/><path d="${rd}" class="river-waves river-waves--2"/></svg><span>${name}</span>`;
        sec.prepend(river);
        // label near where the path enters the section
        let ly = top + 24, lx = W / 2;
        for (let l = 0; l <= total0(); l += 8) { const q = tmpPath.getPointAtLength(l); if (q.y >= top + 40) { lx = q.x; ly = q.y; break; } }
        const lab = river.querySelector("span");
        lab.style.left = Math.min(W - 140, Math.max(12, lx + 30)) + "px";
        lab.style.top = (ly - top) + "px";
      });

      // a landmark at every stop that found empty space, in order down the page
      stops = [];
      let n = 0;
      pts.forEach(p => {
        if (!p.lm) return;
        const lm = LANDMARKS[n++ % LANDMARKS.length];
        const el = document.createElement("div");
        el.className = "landmark";
        el.style.width = lmW + "px";
        el.innerHTML = `${mobile ? "" : `<span>${lm.name}</span>`}<svg viewBox="0 0 120 160" fill="none" role="img" aria-label="${lm.name}">${lm.svg}</svg>`;
        el.style.transform = `translate(${(p.lmX - lmW / 2).toFixed(1)}px, ${(p.y - lmH + 10).toFixed(1)}px)`;
        layer.appendChild(el);
        stops.push({ el, y: p.y });
      });
      total = pathEl.getTotalLength();
      lut = [];
      for (let l = 0; l <= total; l += 6) lut.push([l, pathEl.getPointAtLength(l).y]);
      lut.push([total, pathEl.getPointAtLength(total).y]);
      stops.forEach(st => { st.len = 0; for (const [l, y] of lut) { if (y > st.y) break; st.len = l; } });
      computeTarget();
      current = target;
      place();
    }

    function computeTarget() {
      if (!lut.length) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const wantY = window.scrollY + window.innerHeight * (0.22 + 0.5 * p);
      let lo = 0, hi = lut.length - 1;
      if (wantY <= lut[0][1]) { target = 0; return; }
      if (wantY >= lut[hi][1]) { target = total; return; }
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (lut[mid][1] < wantY) lo = mid; else hi = mid; }
      const [l0, y0] = lut[lo], [l1, y1] = lut[hi];
      target = l0 + (l1 - l0) * ((wantY - y0) / Math.max(0.001, y1 - y0));
    }

    function place() {
      if (!pathEl) return;
      const pt = pathEl.getPointAtLength(current);
      const ahead = pathEl.getPointAtLength(Math.min(total, current + 6));
      const dx = ahead.x - pt.x;
      if (Math.abs(dx) > 0.4) facing = (dx > 0) === (target >= current) ? 1 : -1;
      walker.classList.toggle("facing-left", facing < 0);
      const z = zones.find(z => pt.y > z.top + 10 && pt.y < z.bottom - 10);
      const m = z ? z.mode : "walk";
      if (m !== mode) { walker.classList.remove(`mode-${mode}`); walker.classList.add(`mode-${m}`); mode = m; }
      walker.style.transform = `translate(${(pt.x - walker.offsetWidth / 2).toFixed(1)}px, ${(pt.y - walker.offsetHeight + 4).toFixed(1)}px)`;
      for (const pc of pieces) pc.el.style.strokeDashoffset = String(pc.len - Math.max(0, Math.min(pc.len, current - pc.from)));
      // footprints behind him (above the content, so the road shows across cards)
      steps.forEach((dot, k) => {
        const l = current - dir * (k + 1) * 15;
        if (l < 0 || l > total || mode !== "walk") { dot.style.opacity = "0"; return; }
        const q = pathEl.getPointAtLength(l);
        if (holeRects.some(h => q.x > h.l && q.x < h.r && q.y > h.t && q.y < h.b)) { dot.style.opacity = "0"; return; }
        dot.style.opacity = String(0.75 - k * 0.11);
        dot.style.transform = `translate(${(q.x - 3).toFixed(1)}px, ${(q.y - 3).toFixed(1)}px)`;
      });
      // light up the landmark he's standing at
      stops.forEach(st => st.el.classList.toggle("is-here", Math.abs(st.len - current) < 70));
    }

    function tick() {
      const diff = target - current;
      if (Math.abs(diff) < 0.5) {
        current = target; place(); raf = null;
        clearTimeout(idle); idle = setTimeout(() => walker.classList.remove("is-walking"), 120);
        return;
      }
      dir = diff >= 0 ? 1 : -1;
      current += reduceMotion ? diff : diff * 0.14;
      place();
      raf = requestAnimationFrame(tick);
    }

    const onScroll = () => { computeTarget(); walker.classList.add("is-walking"); if (!raf) raf = requestAnimationFrame(tick); };
    const rebuild = () => { clearTimeout(rebuildT); rebuildT = setTimeout(build, 120); };

    build();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", rebuild);
    window.addEventListener("load", rebuild);
    const ro = "ResizeObserver" in window ? new ResizeObserver(rebuild) : null;
    ro && ro.observe(document.getElementById("main"));
    document.fonts?.ready.then(rebuild);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", rebuild);
      window.removeEventListener("load", rebuild);
      ro && ro.disconnect();
      cancelAnimationFrame(raf); clearTimeout(idle); clearTimeout(rebuildT);
      document.querySelectorAll(".river").forEach(r => r.remove());
    };
  }, [pathname]);

  return (
    <>
      <div className="path-layer" ref={layerRef} aria-hidden="true" />
      <div className="footprints" ref={trailRef} aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(i => <span key={i} />)}</div>
      <div className="walker" ref={walkerRef} aria-hidden="true">
        <svg viewBox="0 0 56 104" width="100%" height="100%" fill="none" overflow="visible">
          <g className="flip"><g className="bob">
            <g className="chute">
              <path d="M28 28L-8 -16M28 28L64 -16M28 28L14 -22M28 28L42 -22" stroke="#16161A" strokeWidth="1.4" />
              <path d="M-14 -14C-10 -58 66 -58 70 -14C61 -20 53 -20 49 -14C42 -21 35 -21 28 -14C21 -21 14 -21 7 -14C3 -20 -5 -20 -14 -14Z" fill="#FBF8F2" stroke="#16161A" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M7 -14C8 -40 14 -50 28 -52M49 -14C48 -40 42 -50 28 -52" stroke="#E8582C" strokeWidth="5" />
            </g>
            <g className="arm-a"><path d="M28 30L18 44L15 54" stroke="#16161A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="leg-b"><path d="M25 56L16 76L6 88L10 94" stroke="#16161A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
            <rect x="10" y="26" width="14" height="22" rx="5" fill="#E8582C" />
            <path d="M29 25L25 56" stroke="#16161A" strokeWidth="8" strokeLinecap="round" />
            <circle cx="30" cy="12" r="9" fill="#16161A" />
            <g className="leg-a"><path d="M25 56L36 74L35 96L43 97" stroke="#16161A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="arm-b"><path d="M28 30L38 40L46 47" stroke="#16161A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="boat">
              <path d="M44 46L58 104" stroke="#16161A" strokeWidth="3" strokeLinecap="round" /><path d="M54 92l6 14" stroke="#16161A" strokeWidth="6" strokeLinecap="round" />
              <path d="M-10 72H66L56 92H0Z" fill="#C2410C" stroke="#16161A" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M-4 80H60" stroke="#FBF8F2" strokeWidth="2" />
              <path d="M-16 98c6-4 10 4 16 0s10 4 16 0 10 4 16 0 10 4 16 0 10 4 16 0" stroke="#7FB2E5" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g></g>
        </svg>
      </div>
    </>
  );
}
