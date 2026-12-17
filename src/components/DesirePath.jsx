import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SVGNS = "http://www.w3.org/2000/svg";

/**
 * The orange "desire path" drawn behind the page, and the walker who follows it as you scroll.
 * - The path is regenerated to fit the page on every route change and resize.
 * - The walker stays on screen: ~22% down the viewport at the top of the page, ~72% at the bottom.
 * - He faces the way he's walking, swings his arms and legs while moving, and the walked part turns solid.
 */
export default function DesirePath() {
  const layerRef = useRef(null);
  const walkerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const layer = layerRef.current, walker = walkerRef.current;
    if (!layer || !walker) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pathEl, walkedEl, lut = [], total = 0, current = 0, target = 0, facing = 1, raf = null, idle = null, rebuildT = null;

    function build() {
      const W = document.documentElement.clientWidth;
      layer.style.height = "0px";
      const H = document.documentElement.scrollHeight;
      const nav = document.querySelector(".site-nav");
      const navH = nav ? nav.offsetHeight : 80;
      const mobile = W < 640, tablet = W >= 640 && W < 1024;
      const xa = W * (mobile ? 0.7 : tablet ? 0.1 : 0.08);
      const xb = W * (mobile ? 0.93 : 0.9);
      const step = mobile ? 620 : tablet ? 760 : 900;
      const endY = H - 120;
      const pts = [{ x: xb, y: navH + 110 }];
      let y = navH + 110, right = true;
      while (y + step < endY) { y += step; right = !right; pts.push({ x: right ? xb : xa, y }); }
      pts.push({ x: right ? xa + (xb - xa) * 0.3 : xb - (xb - xa) * 0.3, y: endY });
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
      const mk = (cls, sw) => { const p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); p.setAttribute("class", cls); if (sw) p.setAttribute("stroke-width", sw); svg.appendChild(p); return p; };
      mk("path-band", mobile ? 18 : 30);
      pathEl = mk("path-dots", 3);
      walkedEl = mk("path-walked");
      layer.appendChild(svg);
      total = pathEl.getTotalLength();
      lut = [];
      for (let l = 0; l <= total; l += 6) lut.push([l, pathEl.getPointAtLength(l).y]);
      lut.push([total, pathEl.getPointAtLength(total).y]);
      walkedEl.style.strokeDasharray = `${total} ${total}`;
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
      walker.style.transform = `translate(${(pt.x - walker.offsetWidth / 2).toFixed(1)}px, ${(pt.y - walker.offsetHeight + 4).toFixed(1)}px)`;
      walkedEl.style.strokeDashoffset = String(total - current);
    }

    function tick() {
      const diff = target - current;
      if (Math.abs(diff) < 0.5) {
        current = target; place(); raf = null;
        clearTimeout(idle); idle = setTimeout(() => walker.classList.remove("is-walking"), 120);
        return;
      }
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
    };
  }, [pathname]);

  return (
    <>
      <div className="path-layer" ref={layerRef} aria-hidden="true" />
      <div className="walker" ref={walkerRef} aria-hidden="true">
        <svg viewBox="0 0 56 104" width="100%" height="100%" fill="none">
          <g className="flip"><g className="bob">
            <g className="arm-a"><path d="M28 30L18 44L15 54" stroke="#16161A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="leg-b"><path d="M25 56L16 76L6 88L10 94" stroke="#16161A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
            <rect x="10" y="26" width="14" height="22" rx="5" fill="#E8582C" />
            <path d="M29 25L25 56" stroke="#16161A" strokeWidth="8" strokeLinecap="round" />
            <circle cx="30" cy="12" r="9" fill="#16161A" />
            <g className="leg-a"><path d="M25 56L36 74L35 96L43 97" stroke="#16161A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="arm-b"><path d="M28 30L38 40L46 47" stroke="#16161A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
          </g></g>
        </svg>
      </div>
    </>
  );
}
