/* Desire Path VIP — site behaviour
   1. Sticky nav + mobile/tablet menu
   2. The desire path and the walking figure that follows it as you scroll
   3. Theory chapter nav, People team filters
   4. Contact form (validation, "sent" state, optional Google Forms submission) */

// ---- Contact form settings: see README.md → "Connect the Google Form" ----
const DP_CONFIG = {
  // Public link to the Google Form (shown as a fallback link). Example: "https://forms.gle/abc123"
  googleFormUrl: "",
  // Optional: submit straight into the Google Form from this site.
  // Use the form's ".../formResponse" URL and the entry IDs of each question.
  googleFormAction: "",
  entries: { name: "", email: "", interest: "", message: "" }
};

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. nav + menu ---------- */
  const nav = document.querySelector(".site-nav");
  const onScrollNav = () => nav && nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  const menu = document.getElementById("menu");
  const scrim = document.querySelector(".scrim");
  const openers = document.querySelectorAll("[data-menu-open]");
  const closers = document.querySelectorAll("[data-menu-close]");
  let lastFocus = null;
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    scrim && scrim.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    openers.forEach(b => b.setAttribute("aria-expanded", String(open)));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { lastFocus = document.activeElement; menu.querySelector("a,button").focus(); }
    else if (lastFocus) lastFocus.focus();
  }
  openers.forEach(b => b.addEventListener("click", () => setMenu(true)));
  closers.forEach(b => b.addEventListener("click", () => setMenu(false)));
  scrim && scrim.addEventListener("click", () => setMenu(false));
  menu && menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu && menu.classList.contains("is-open")) setMenu(false); });

  /* ---------- 2. desire path + walker ---------- */
  const layer = document.querySelector(".path-layer");
  const walker = document.querySelector(".walker");
  const SVGNS = "http://www.w3.org/2000/svg";
  let pathEl, walkedEl, lut = [], total = 0, current = 0, target = 0, lastScroll = window.scrollY, facing = 1, rafId = null, idleTimer = null;

  function buildPath() {
    if (!layer) return;
    const W = document.documentElement.clientWidth;
    const footer = document.querySelector(".site-footer");
    const H = document.documentElement.scrollHeight;
    const endY = H - 120; // the walk continues over the footer so he never leaves the screen
    const navH = nav ? nav.offsetHeight : 80;
    const mobile = W < 640, tablet = W >= 640 && W < 1024;
    const xa = W * (mobile ? 0.70 : tablet ? 0.10 : 0.08);
    const xb = W * (mobile ? 0.93 : tablet ? 0.90 : 0.90);
    const step = mobile ? 620 : tablet ? 760 : 900;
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
    // lookup table: length along the path -> page y (the path always heads down the page)
    lut = [];
    for (let l = 0; l <= total; l += 6) lut.push([l, pathEl.getPointAtLength(l).y]);
    lut.push([total, pathEl.getPointAtLength(total).y]);
    walkedEl.style.strokeDasharray = `${total} ${total}`;
    computeTarget();
    current = target;
    place();
  }

  // Keep the walker inside the viewport: he sits ~22% down the screen at the top of
  // the page and drifts to ~72% by the bottom, always standing on the path.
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
    if (!pathEl || !walker) return;
    const pt = pathEl.getPointAtLength(current);
    const ahead = pathEl.getPointAtLength(Math.min(total, current + 6));
    const dx = ahead.x - pt.x;
    const goingDown = target >= current;
    if (Math.abs(dx) > 0.4) facing = (dx > 0) === goingDown ? 1 : -1;
    walker.classList.toggle("facing-left", facing < 0);
    const w = walker.offsetWidth, h = walker.offsetHeight;
    walker.style.transform = `translate(${(pt.x - w / 2).toFixed(1)}px, ${(pt.y - h + 4).toFixed(1)}px)`;
    walkedEl.style.strokeDashoffset = String(total - current);
  }

  function tick() {
    const diff = target - current;
    if (Math.abs(diff) < 0.5) { current = target; place(); rafId = null; stopWalking(); return; }
    current += reduceMotion ? diff : diff * 0.14;
    place();
    rafId = requestAnimationFrame(tick);
  }
  function stopWalking() { clearTimeout(idleTimer); idleTimer = setTimeout(() => walker && walker.classList.remove("is-walking"), 120); }
  function onScroll() {
    computeTarget();
    if (walker) walker.classList.add("is-walking");
    lastScroll = window.scrollY;
    if (!rafId) rafId = requestAnimationFrame(tick);
  }
  if (layer && walker) {
    window.addEventListener("scroll", onScroll, { passive: true });
    let t; const rebuild = () => { clearTimeout(t); t = setTimeout(buildPath, 120); };
    window.addEventListener("resize", rebuild);
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(document.body);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildPath);
    window.addEventListener("load", buildPath);
    buildPath();
  }

  /* ---------- 3a. Theory chapter nav ---------- */
  const chapterLinks = document.querySelectorAll(".chapter-nav a");
  if (chapterLinks.length && "IntersectionObserver" in window) {
    const map = new Map();
    chapterLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) map.set(s, a); });
    const groups = document.querySelectorAll("[data-chapter]");
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const ch = en.target.getAttribute("data-chapter");
        chapterLinks.forEach(a => { const on = a.dataset.chapter === ch; a.classList.toggle("is-active", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    groups.forEach(g => io.observe(g));
  }

  /* ---------- 3b. People filters ---------- */
  const filterBtns = document.querySelectorAll(".filters button");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    const team = btn.dataset.team;
    filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    document.querySelectorAll(".team-block").forEach(bl => { bl.hidden = team !== "all" && bl.dataset.team !== team; });
  }));

  /* ---------- 4. contact form ---------- */
  document.querySelectorAll("form.form").forEach(form => {
    const fallback = form.querySelector("[data-form-link]");
    if (fallback && DP_CONFIG.googleFormUrl) { fallback.href = DP_CONFIG.googleFormUrl; fallback.hidden = false; }
    form.addEventListener("submit", async e => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[data-required]").forEach(f => {
        const input = f.querySelector("input,textarea");
        const group = f.querySelectorAll("input[type=radio]");
        let valid = group.length ? [...group].some(r => r.checked) : input.value.trim() !== "" && (input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
        f.classList.toggle("invalid", !valid);
        if (!valid && ok) { (group[0] || input).focus(); ok = false; }
      });
      if (!ok) return;
      const data = new FormData(form);
      if (DP_CONFIG.googleFormAction) {
        const body = new FormData();
        for (const [k, entry] of Object.entries(DP_CONFIG.entries)) if (entry) body.append(entry, data.get(k) || "");
        try { await fetch(DP_CONFIG.googleFormAction, { method: "POST", mode: "no-cors", body }); } catch (err) { /* still show confirmation */ }
      }
      form.classList.add("is-sent");
      const sent = form.querySelector(".sent"); sent && sent.focus();
    });
  });
  document.querySelectorAll("[data-form-reset]").forEach(b => b.addEventListener("click", () => {
    const form = b.closest("form"); form.reset(); form.classList.remove("is-sent");
  }));

  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
