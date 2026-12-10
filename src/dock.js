// Floating bottom dock (Home, Profile, Gallery | socials) and the progressive blur on the top
// and bottom edges. Shared by the front page (src/landing/main.js) and the gallery (src/main.js).
import "./dock.css";
import { site } from "./data.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Lucide icons (stroke 2, 24 grid); rendered at 16px in the dock.
const ICONS = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  gallery: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// A page that can show another dock target in place (the front page with its gallery view)
// passes a router; it returns true when it handled the URL without loading a page.
let router = null;

// Swap what is on screen without scrolling through the page: the old view blurs out,
// the new one blurs in. Falls back to an instant change without view transitions.
// Eased scroll to y: fast start, soft landing, short even for long distances.
// The browser's own smooth scroll is slow and linear-feeling over a long page.
let glideId = 0;
function glide(y) {
  const from = scrollY, dist = y - from;
  if (Math.abs(dist) < 2) return;
  if (reduced.matches) return scrollTo({ top: y, behavior: "instant" });
  const id = ++glideId, dur = Math.min(850, 380 + Math.abs(dist) * 0.06), t0 = performance.now();
  const stop = () => { glideId++; };
  addEventListener("wheel", stop, { once: true, passive: true });
  addEventListener("touchstart", stop, { once: true, passive: true });
  const step = (now) => {
    if (id !== glideId) return;
    const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 4); // easeOutQuart
    scrollTo({ top: from + dist * e, behavior: "instant" });
    if (t < 1) requestAnimationFrame(step);
    else { removeEventListener("wheel", stop); removeEventListener("touchstart", stop); }
  };
  requestAnimationFrame(step);
}

export function blurSwap(update) {
  if (!document.startViewTransition || reduced.matches) return update();
  const root = document.documentElement;
  root.classList.add("vt-swap");
  const t = document.startViewTransition(update);
  t.finished.finally(() => root.classList.remove("vt-swap"));
}

function dockMarkup() {
  return `<div class="dock" role="navigation" aria-label="${esc(site.dock.label)}"><div class="dock__bar">${site.dock.groups
    .map((group) =>
      group
        .map((it) => {
          const external = /^https?:/.test(it.href);
          return `<div class="dock__item"><a class="dock__link" href="${esc(it.href)}" aria-label="${esc(it.label)}"${
            external ? ' target="_blank" rel="noopener noreferrer"' : ""
          }>${icon(it.icon)}</a><span class="dock__tip" aria-hidden="true">${esc(it.label)}</span></div>`;
        })
        .join(""),
    )
    .join('<span class="dock__sep" aria-hidden="true"></span>')}</div></div>`;
}

const edges = () =>
  `<div class="edge edge--top" aria-hidden="true">${"<i></i>".repeat(4)}</div><div class="edge edge--bottom" aria-hidden="true">${"<i></i>".repeat(4)}</div>`;

// Magnification: 40px icons grow to 60px within 140px of the cursor, or of a finger on touch screens.
function magnify(bar) {
  if (reduced.matches) return;
  const items = [...bar.querySelectorAll(".dock__item")];
  const size = items.map(() => 40);
  let mouseX = Infinity, raf = 0;
  const frame = () => {
    raf = 0;
    let moving = false;
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(mouseX - (r.left + r.width / 2));
      const target = 40 + 20 * Math.max(0, 1 - d / 140);
      size[i] += (target - size[i]) * 0.25;
      if (Math.abs(target - size[i]) > 0.1) moving = true;
      else size[i] = target;
      el.style.width = `${size[i]}px`;
    });
    if (moving) raf = requestAnimationFrame(frame);
  };
  const kick = () => (raf ||= requestAnimationFrame(frame));
  let release = 0;
  const point = (e) => { clearTimeout(release); mouseX = e.clientX; kick(); };
  const leave = (e) => {
    // A tap has no hover, so hold the swell briefly before it settles back.
    clearTimeout(release);
    release = setTimeout(() => { mouseX = Infinity; kick(); }, e.pointerType === "mouse" ? 0 : 280);
  };
  bar.addEventListener("pointerdown", point);
  bar.addEventListener("pointermove", point);
  bar.addEventListener("pointerleave", leave);
  bar.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && leave(e));
  bar.addEventListener("pointercancel", leave);
}

// Same-page anchors scroll smoothly; other pages fade out with a blur, then load.
function onClick(e) {
  const a = e.target.closest(".dock__link");
  if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  e.preventDefault();
  e.stopPropagation(); // keep the front page's own route transition out of it
  if (url.pathname !== location.pathname && router?.(url)) return;
  if (url.pathname === location.pathname) {
    const target = url.hash ? document.querySelector(url.hash) : null;
    const y = target ? target.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) : 0;
    glide(y);
    history.replaceState(null, "", url.hash || url.pathname);
    return;
  }
  // Browsers with cross-document view transitions keep this page on screen and blur it out
  // while the next one loads (see dock.css); others get a short blur first.
  if (window.CSSViewTransitionRule || reduced.matches) return void (location.href = url.href);
  document.documentElement.classList.add("blur-leave");
  setTimeout(() => (location.href = url.href), 160);
}

// Prerender the other pages in the background, so a dock click shows them at once.
function prerender() {
  if (!HTMLScriptElement.supports?.("speculationrules")) return;
  const urls = site.dock.groups.flat().map((it) => it.href).filter((h) => h.startsWith("/") && !h.includes("#"));
  const s = document.createElement("script");
  s.type = "speculationrules";
  s.textContent = JSON.stringify({ prerender: [{ source: "list", urls: urls.filter((u) => u !== location.pathname), eagerness: "eager" }] });
  document.head.append(s);
}

export function initDock(options = {}) {
  router = options.router || null;
  document.body.insertAdjacentHTML("beforeend", edges() + dockMarkup());
  magnify(document.querySelector(".dock__bar"));
  // At the very end the bottom blur lifts, so footer controls (the sky dial) stay sharp.
  const bottomEdge = document.querySelector(".edge--bottom");
  const atEnd = () =>
    bottomEdge.classList.toggle("is-off", innerHeight + scrollY >= document.documentElement.scrollHeight - 240);
  addEventListener("scroll", atEnd, { passive: true });
  addEventListener("resize", atEnd);
  atEnd();
  document.querySelector(".dock").addEventListener("click", onClick);
  if (!router) prerender();
  // A prerendered page holds its entrance animation until it is actually shown.
  if (document.prerendering) {
    document.documentElement.classList.add("is-prerendering");
    document.addEventListener("prerenderingchange", () => document.documentElement.classList.remove("is-prerendering"), { once: true });
  }
  // Back/forward cache: a page left with the blur must come back visible.
  addEventListener("pageshow", (e) => e.persisted && document.documentElement.classList.remove("blur-leave"));
}
