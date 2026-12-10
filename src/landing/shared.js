// Pieces every page shares: side nav, footer, contact sky, sound, footer reveal and the
// route transition from the landing page into /resume/.
import { site } from "./data.js";
import { asset, esc } from "./render.js";

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t) => t * t * (3 - 2 * t);
export const smoother = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const ext = (href = "") => (/^https?:/.test(href) ? ' target="_blank" rel="noreferrer"' : "");

// ── Markup ───────────────────────────────────────────────────────────────────
export function footer(page = "home") {
  const f = site.footer;
  return `<footer class="footer-signature" aria-label="Site footer">
    <hr class="footer-signature__rule" />
    <div class="footer-signature__row">
      <a class="footer-signature__sign" href="${page === "home" ? "#top" : "/"}" aria-label="${esc(f.signatureLabel)}"><img src="${asset(f.signature)}" alt="" /></a>
      <div class="footer-signature__social">${f.social
        .map((s) => `<a href="${esc(s.href)}"${ext(s.href)} aria-label="${esc(s.label)}"><img src="${asset(s.icon)}" alt="" /></a>`)
        .join("")}</div>
    </div>
  </footer>`;
}

export function contact(extraClass = "") {
  const c = site.contact;
  return `<section class="contact${extraClass ? ` ${extraClass}` : ""} section-anchor" id="writings">
    <div class="contact__clouds" aria-hidden="true"></div>
    <div class="contact__sky-drift" aria-hidden="true"></div>
    <div class="contact__sky-stars" aria-hidden="true"></div>
    <div class="contact__sticky"><div class="contact__copy">
      <p class="contact__lede"><a class="contact__lede-strong" href="${esc(c.strongHref)}">${esc(c.strong)}</a><span class="contact__lede-muted">${esc(c.muted)}</span></p>
    </div></div>
    <div class="cloud-dialkit">
      <div class="sky-pill" data-icon="sun">
        <button class="sky-pill__dial" type="button" aria-label="Sky preview, currently live" data-state="live">
          <span class="sky-pill__dial-icon" data-icon="sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
          <span class="sky-pill__dial-icon" data-icon="moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></span>
          <span class="sky-pill__dial-spark" aria-hidden="true"><svg viewBox="0 0 10 10" fill="currentColor"><path d="M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"/></svg></span>
        </button>
        <div class="sky-pill__scale" role="slider" aria-label="Sky time" tabindex="0">
          <div class="sky-pill__ticks">${Array.from({ length: 8 }, (_, i) => `<span class="sky-pill__tick" data-i="${i}"></span>`).join("")}</div>
          <div class="sky-pill__indicator" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  </section>`;
}

export const soundToggle = () => `<button class="sound-toggle" type="button" aria-pressed="false" aria-label="${esc(site.soundLabel)}">
    <svg class="sound-toggle__icon sound-toggle__icon--normal" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5" stroke-linecap="round"/></svg>
    <svg class="sound-toggle__icon sound-toggle__icon--fill" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5M19.5 7a7 7 0 0 1 0 10" fill="none" stroke-linecap="round"/></svg>
  </button>`;

// ── Sound (tiny synthesized ticks, off by default) ───────────────────────────
let soundOn = false, audio;
export function tick(freq = 1800, dur = 0.03, gain = 0.035) {
  if (!soundOn) return;
  audio ||= new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = "triangle"; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
  o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
}

// ── Footer signature, footer reveal and contact sky ──────────────────────────
// `pageContent` is the white sheet that narrows and rounds as the fixed footer shows.
export function initChrome(pageContent) {
  const soundBtn = $(".sound-toggle");
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    tick(1200, 0.06, 0.05);
  });

  // ── Footer signature draws itself when it enters view ────────────────────────
  const sign = $(".footer-signature__sign");
  new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { sign.classList.add("is-revealed"); o.disconnect(); } }), { threshold: 0.6 }).observe(sign);

  // ── Page sheet narrows and rounds as the fixed footer is revealed ────────────
  let footerRaf = 0;
  const hasPreFooter = !!pageContent.querySelector(".pre-footer-shell");
  function footerReveal() {
    footerRaf = 0;
    if (reduced.matches) return;
    const bottom = pageContent.getBoundingClientRect().bottom;
    const start = innerHeight + 160, end = innerHeight - 280;
    const t = (start - bottom) / (start - end);
    const r = smoother(t), i = smoother((t - 0.48) / 0.52);
    const phone = matchMedia("(max-width: 640px)").matches;
    const maxClip = phone ? 8 : 36;
    const clip = `${Math.round(r * maxClip)}px`;
    pageContent.style.setProperty(hasPreFooter ? "--page-content-side-clip" : "--page-content-side-shrink", clip);
    pageContent.style.setProperty("--page-content-bottom-radius", `${Math.round(i * (phone ? 18 : 26))}px`);
  }
  const queueFooter = () => (footerRaf ||= requestAnimationFrame(footerReveal));
  addEventListener("scroll", queueFooter, { passive: true });
  addEventListener("resize", queueFooter);
  footerReveal();

  // ── Contact sky: gradient follows the local hour (or the dial) ───────────────
  const SKY = [
    { h: 4, bright: false, stops: [[0, "#070b1a"], [40, "#101938"], [75, "#1f2546"], [100, "#2a2c4a"]], glow: null },
    { h: 6.5, bright: true, stops: [[0, "#3a5187"], [30, "#6a6a9a"], [55, "#d18a5a"], [78, "#d9663d"], [100, "#a8412a"]], glow: { x: "50%", y: "78%", color: [255, 196, 130, 0.55], size: "70% 55%" } },
    { h: 10, bright: true, stops: [[0, "#2b67a8"], [30, "#5d92c8"], [60, "#a8c4dc"], [85, "#dcd0c0"], [100, "#e5cdb2"]], glow: { x: "50%", y: "92%", color: [255, 230, 200, 0.4], size: "80% 50%" } },
    { h: 13, bright: true, stops: [[0, "#1e4d92"], [35, "#5588c2"], [65, "#9cc0e0"], [88, "#d4e3ee"], [100, "#e8ecef"]], glow: { x: "50%", y: "92%", color: [255, 248, 230, 0.32], size: "85% 45%" } },
    { h: 16, bright: true, stops: [[0, "#3a5f95"], [32, "#7187b0"], [60, "#c89a78"], [82, "#dba070"], [100, "#c97a52"]], glow: { x: "25%", y: "82%", color: [255, 200, 130, 0.55], size: "60% 55%" } },
    { h: 18.5, bright: true, stops: [[0, "#2a3b6e"], [28, "#5d4a78"], [55, "#c66747"], [78, "#c84d2c"], [100, "#8f2e1c"]], glow: { x: "50%", y: "75%", color: [255, 160, 90, 0.55], size: "75% 55%" } },
    { h: 20, bright: false, stops: [[0, "#0e1230"], [35, "#27224a"], [65, "#48305c"], [88, "#5a325a"], [100, "#532e4e"]], glow: { x: "70%", y: "85%", color: [180, 90, 130, 0.3], size: "60% 50%" } },
    { h: 22.5, bright: false, stops: [[0, "#02050d"], [50, "#0a1126"], [100, "#131a38"]], glow: null },
    { h: 24, bright: false, stops: [[0, "#070b1a"], [40, "#101938"], [75, "#1f2546"], [100, "#2a2c4a"]], glow: null },
  ];
  const PRESETS = [4, 6.5, 10, 13, 16, 18.5, 20, 22.5];
  const PRESET_LABELS = ["Pre-dawn", "Sunrise", "Morning", "Midday", "Afternoon", "Sunset", "Dusk", "Night"];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (c) => "#" + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  const mixHex = (a, b, t) => toHex(hex(a).map((v, i) => lerp(v, hex(b)[i], t)));
  const stopAt = (stops, x) => {
    for (let k = 0; k < stops.length - 1; k++) {
      const [p0, c0] = stops[k], [p1, c1] = stops[k + 1];
      if (x >= p0 && x <= p1) return mixHex(c0, c1, (x - p0) / Math.max(p1 - p0, 1e-4));
    }
    return stops[x < stops[0][0] ? 0 : stops.length - 1][1];
  };
  function skyFor(hour) {
    hour = ((hour % 24) + 24) % 24;
    if (hour < 4) hour += 24;
    const k = Math.max(0, SKY.findIndex((s, j) => j < SKY.length - 1 && hour >= s.h && hour <= SKY[j + 1].h));
    const a = SKY[k], b = SKY[k + 1], t = (hour - a.h) / (b.h - a.h);
    const xs = [...new Set([...a.stops, ...b.stops].map((s) => s[0]))].sort((m, n) => m - n);
    const stops = xs.map((x) => [x, mixHex(stopAt(a.stops, x), stopAt(b.stops, x), t)]);
    let glow = null;
    if (a.glow || b.glow) {
      const ga = a.glow || { ...b.glow, color: [...b.glow.color.slice(0, 3), 0] };
      const gb = b.glow || { ...a.glow, color: [...a.glow.color.slice(0, 3), 0] };
      const c = ga.color.map((v, i) => lerp(v, gb.color[i], t));
      const pos = t > 0.5 ? gb : ga;
      glow = { x: pos.x, y: pos.y, size: pos.size, color: `rgba(${c.slice(0, 3).map(Math.round).join(", ")}, ${c[3].toFixed(3)})` };
    }
    return { bright: t < 0.5 ? a.bright : b.bright, stops, glow };
  }
  const contactEl = $(".contact");
  const cloudsEl = $(".contact__clouds");
  const pill = $(".sky-pill");
  const dial = $(".sky-pill__dial");
  const scale = $(".sky-pill__scale");
  const indicator = $(".sky-pill__indicator");
  let presetIndex = PRESETS.length; // = live
  const nowHour = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  function paintSky() {
    const hour = presetIndex >= PRESETS.length ? nowHour() : PRESETS[presetIndex];
    const s = skyFor(hour);
    const layers = [];
    if (s.glow) layers.push(`radial-gradient(ellipse ${s.glow.size} at ${s.glow.x} ${s.glow.y}, ${s.glow.color}, transparent 70%)`);
    layers.push(`linear-gradient(to bottom, ${s.stops.map(([p, c]) => `${c} ${p}%`).join(", ")})`);
    cloudsEl.style.background = layers.join(", ");
    cloudsEl.classList.toggle("has-glow", !!s.glow);
    contactEl.classList.toggle("is-bright-footer", s.bright);
    contactEl.classList.toggle("is-dark-sky", !s.bright);
    pill.dataset.icon = s.bright ? "sun" : "moon";
  }
  function setPreset(i) {
    const changed = i !== presetIndex;
    presetIndex = i;
    const live = i >= PRESETS.length;
    indicator.style.left = `${(Math.min(i, PRESETS.length) / PRESETS.length) * 100}%`;
    dial.dataset.state = live ? "live" : "preset";
    const label = live ? "Live" : PRESET_LABELS[i];
    scale.setAttribute("aria-valuenow", String(i));
    scale.setAttribute("aria-valuetext", label);
    dial.setAttribute("aria-label", `Sky preview, currently ${label}`);
    paintSky();
    if (changed) tick(2200, 0.02, 0.02);
  }
  scale.setAttribute("aria-valuemin", "0");
  scale.setAttribute("aria-valuemax", String(PRESETS.length));
  const presetFromX = (x) => { const r = scale.getBoundingClientRect(); return Math.round(clamp((x - r.left) / r.width) * PRESETS.length); };
  let dragging = false;
  scale.addEventListener("pointerdown", (e) => { dragging = true; scale.setPointerCapture?.(e.pointerId); setPreset(presetFromX(e.clientX)); e.preventDefault(); });
  scale.addEventListener("pointermove", (e) => dragging && setPreset(presetFromX(e.clientX)));
  scale.addEventListener("pointerup", () => (dragging = false));
  scale.addEventListener("pointercancel", () => (dragging = false));
  scale.addEventListener("keydown", (e) => {
    const map = { ArrowLeft: Math.max(0, presetIndex - 1), ArrowRight: Math.min(PRESETS.length, presetIndex + 1), Home: 0, End: PRESETS.length };
    if (e.key in map) { e.preventDefault(); setPreset(map[e.key]); }
  });
  dial.addEventListener("click", () => setPreset(PRESETS.length));
  setPreset(PRESETS.length);
  setInterval(() => presetIndex >= PRESETS.length && paintSky(), 30000);
}

// ── Route transition: fade out, navigate, fade the next page in ──────────────
const ROUTES = ["/", "/resume/"];
const KEY = "portfolio:route-transition";
const norm = (p) => (p === "/index.html" ? "/" : p.endsWith("/") ? p : `${p}/`);
let leaving = false;
function arrival() {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return null;
    const t = JSON.parse(raw);
    return Date.now() - t.createdAt > 5000 ? null : t.direction === "back" ? "back" : "forward";
  } catch { return null; }
}
function resetTransition() {
  leaving = false;
  document.documentElement.classList.remove("page-transition-pending", "page-transition-from-route");
  document.body.classList.remove("page-transition-enter", "page-transition-first", "page-transition-route", "page-transition-exit");
  delete document.body.dataset.pageTransitionDirection;
}
export function initRouteTransition({ router } = {}) {
  if (!$(".page-transition-layer")) {
    const layer = document.createElement("div");
    layer.className = "page-transition-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);
  }
  const dir = arrival();
  if (dir) document.body.dataset.pageTransitionDirection = dir;
  document.body.classList.add("page-transition-ready", "page-transition-enter", dir ? "page-transition-route" : "page-transition-first");
  document.documentElement.classList.remove("page-transition-pending", "page-transition-from-route");
  setTimeout(
    () => document.body.classList.remove("page-transition-enter", "page-transition-first", "page-transition-route"),
    reduced.matches ? 0 : dir ? 500 : 660,
  );
  addEventListener("pageshow", (e) => { if (e.persisted) { resetTransition(); document.body.classList.add("page-transition-ready"); } });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || leaving || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (a.target || a.hasAttribute("download") || url.origin !== location.origin || !ROUTES.includes(norm(url.pathname))) return;
    if (norm(url.pathname) === norm(location.pathname)) return; // same page: anchors scroll in place
    e.preventDefault();
    if (router?.(url)) return; // shown in place, no page load
    const from = ROUTES.indexOf(norm(location.pathname)), to = ROUTES.indexOf(norm(url.pathname));
    const direction = from === -1 || to > from ? "forward" : "back";
    leaving = true;
    try { sessionStorage.setItem(KEY, JSON.stringify({ direction, createdAt: Date.now() })); } catch {}
    tick(900, 0.05);
    document.body.dataset.pageTransitionDirection = direction;
    document.body.classList.add("page-transition-exit");
    setTimeout(() => (location.href = url.href), reduced.matches ? 0 : 300);
  });
}
