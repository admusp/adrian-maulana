import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { annotate } from "rough-notation";
import { site } from "./data.js";
import { render } from "./render.js";
import { initDock, blurSwap } from "../dock.js";
import { site as profile } from "../data.js";
import { resumePage, initResume } from "../resume.js";
import { photographyPage, initPhotography } from "../photography.js";
import { $, $$, clamp, smooth, lerp, reduced, tick, initChrome, initRouteTransition } from "./shared.js";

gsap.registerPlugin(ScrollTrigger);
render();

const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

// ── Side nav: smooth scroll + active section ─────────────────────────────────
const navLinks = $$(".side-nav__link");
function setActive(hash) { navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === hash)); }
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const target = $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    tick();
    target.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", a.getAttribute("href"));
    setActive(a.getAttribute("href"));
  }),
);
const sectionObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && !atBottom() && setActive(`#${e.target.id}`)),
  { rootMargin: "-32% 0px -48% 0px", threshold: 0.1 },
);
// The contact section is fixed behind the page, so it only counts once the page bottom is reached.
$$(".section-anchor:not(.contact)").forEach((s) => sectionObserver.observe(s));
function atBottom() { return innerHeight + scrollY >= document.documentElement.scrollHeight - 40; }
addEventListener("scroll", () => atBottom() && setActive("#writings"), { passive: true });

// ── Hero buttons: label blink on hover ───────────────────────────────────────
$$(".hero__actions > .button > .button__label").forEach((label) => {
  const btn = label.parentElement;
  btn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch" || !finePointer.matches || reduced.matches) return;
    const n = Math.random();
    label.style.setProperty("--button-blink-count", String(n < 0.15 ? 1 : n < 0.9 ? 2 : 3));
    label.setAttribute("data-blinking", "");
  });
  btn.addEventListener("pointerleave", () => label.removeAttribute("data-blinking"));
});

// ── Reading lines: text fills left→right as you scroll; effects pop at the end ─
const annotations = new WeakMap();
function showMarks(lineEl) {
  $$("mark[data-highlight]", lineEl).forEach((m) => {
    if (annotations.has(m)) return;
    const underline = m.dataset.markType === "underline";
    const a = annotate(m, {
      type: underline ? "underline" : "highlight",
      color: m.dataset.color,
      strokeWidth: underline ? 1.6 : undefined,
      padding: underline ? [0, 2, 2, 2] : [2, 4],
      iterations: underline ? 2 : 1,
      animationDuration: underline ? 520 : 680,
      multiline: true,
    });
    a.show();
    annotations.set(m, a);
  });
}
function hideMarks(lineEl) {
  $$("mark[data-highlight]", lineEl).forEach((m) => { annotations.get(m)?.remove(); annotations.delete(m); });
}
function setLine(el, p) {
  const n = clamp(p), pop = smooth(clamp((n - 0.48) / 0.52));
  el.style.setProperty("--line-fill", `${(n * 100).toFixed(2)}%`);
  el.style.setProperty("--line-pop", pop.toFixed(3));
  el.classList.toggle("is-line-active", n > 0.08 && n < 0.98);
  el.classList.toggle("is-line-past", n >= 0.98);
  el.classList.toggle("has-line-pop", pop >= 0.001);
  n >= 0.55 ? showMarks(el) : hideMarks(el);
}
function spread(lines, p) {
  const step = 1 / lines.length;
  lines.forEach((el, i) => setLine(el, smooth(clamp((p - i * step) / step))));
}
const editorialEl = $("[data-editorial]");
const editorialLines = $$(".reading-line", editorialEl);
const noteEl = $(".profile-note__paragraph");
const noteLines = $$(".reading-line", noteEl);
const edge = (t) => Math.min(smooth(clamp(t / 0.08)), smooth(clamp((1 - t) / 0.08)));

let readingTriggers = [];
function setupReading() {
  readingTriggers.forEach((t) => t.kill());
  readingTriggers = [];
  if (reduced.matches) {
    spread(editorialLines, 1); spread(noteLines, 1);
    editorialEl.classList.remove("is-engaged"); noteEl.classList.remove("is-engaged");
    return;
  }
  readingTriggers.push(
    ScrollTrigger.create({
      trigger: editorialEl, start: "top 62%", end: "bottom 22%", scrub: 0.45, invalidateOnRefresh: true,
      onUpdate: (s) => { spread(editorialLines, s.progress); editorialEl.classList.toggle("is-engaged", edge(s.progress) > 0.12); },
      onLeave: () => { spread(editorialLines, 1); editorialEl.classList.remove("is-engaged"); },
      onLeaveBack: () => { spread(editorialLines, 0); editorialEl.classList.remove("is-engaged"); },
    }),
    ScrollTrigger.create({
      trigger: noteEl, start: "top 82%", end: "bottom 28%", scrub: 0.45, invalidateOnRefresh: true,
      onUpdate: (s) => { spread(noteLines, s.progress); noteEl.classList.toggle("is-engaged", smooth(clamp(s.progress / 0.18)) > 0.12 && s.progress < 0.995); },
      onLeave: () => { spread(noteLines, 1); noteEl.classList.remove("is-engaged"); },
      onLeaveBack: () => { spread(noteLines, 0); noteEl.classList.remove("is-engaged"); },
    }),
  );
}
setupReading();
reduced.addEventListener("change", () => { setupReading(); setupTv(); });
let remarkTimer;
addEventListener("resize", () => {
  clearTimeout(remarkTimer);
  remarkTimer = setTimeout(() => $$(".reading-line.is-line-active, .reading-line.is-line-past").forEach((l) => { hideMarks(l); showMarks(l); }), 160);
});

// ── Startup stack: click/Enter flips to the next logo ────────────────────────
$$(".startup-stack").forEach((stack) => {
  const cards = $$(".startup-card", stack);
  let i = Number(stack.dataset.activeIndex) || 0, tipTimer;
  const order = () => cards.forEach((c, k) => { c.dataset.slot = String((k - i + cards.length) % cards.length); });
  order();
  const flip = () => {
    stack.classList.remove("is-click-flipping", "is-tooltip-visible");
    void stack.offsetWidth;
    i = (i + 1) % cards.length;
    stack.dataset.activeIndex = String(i);
    stack.dataset.activeCompany = cards[i].dataset.company;
    order();
    stack.classList.add("is-click-flipping", "is-tooltip-visible");
    tick(1500);
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => stack.classList.remove("is-tooltip-visible"), 1450);
    setTimeout(() => stack.classList.remove("is-click-flipping"), 980);
  };
  stack.addEventListener("click", flip);
  stack.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
});

// ── TV: scroll zooms the set until the screen fills the viewport ─────────────
const tvSection = $("[data-tv]");
const tvSticky = $(".tv-scroll-experience__sticky");
const tvWrap = $(".tv-scroll-experience__frame-wrap");
const tvFrame = $(".tv-frame");
const tvVideo = $(".tv-frame__video");
const TV = { initialWidth: 720, finalScale: 1.22, sectionHeight: 190, rampIn: 0.42, holdUntil: 0.72, maxProgress: 0.82, radius: 72 };
tvSection.style.setProperty("--tv-section-height", `${TV.sectionHeight}svh`);
tvSection.style.setProperty("--tv-initial-width", `${TV.initialWidth}px`);
let tvSize = { w: 720, h: 598.57 };
function tvMeasure() {
  const vw = innerWidth;
  const w = vw <= 720 ? vw * 0.92 : vw <= 1024 ? vw * 0.8 : Math.min(TV.initialWidth, vw - 56);
  tvSize = { w, h: w / (720 / 598.57) };
  tvWrap.style.setProperty("--tv-base-width", `${w}px`);
}
tvMeasure();
addEventListener("resize", tvMeasure);
if (tvVideo) tvVideo.addEventListener("loadeddata", () => tvFrame.classList.add("is-video-ready"));
// The sound toggle (shared.js) owns the on/off state; its aria-pressed is the source of truth.
const soundIsOn = () => $(".sound-toggle")?.getAttribute("aria-pressed") === "true";
// Runs before the toggle flips its state, so read it on the next task.
$(".sound-toggle")?.addEventListener("click", () => setTimeout(() => { if (tvVideo) tvVideo.muted = !soundIsOn(); }));
let tvPlaying = false;
function tvUpdate(progress) {
  if (reduced.matches) {
    tvSection.style.setProperty("--tv-cinematic-progress", "0");
    tvWrap.style.setProperty("--tv-scale-live", "1");
    return;
  }
  const d = clamp(progress);
  const f = d <= TV.rampIn ? clamp(d / TV.rampIn) : d <= TV.holdUntil ? 1 : clamp(1 - (d - TV.holdUntil) / (1 - TV.holdUntil));
  const p = smooth(f) * TV.maxProgress;
  const vh = tvSticky.clientHeight || innerHeight;
  const scale = lerp(1, Math.max(innerWidth / tvSize.w, vh / tvSize.h) * TV.finalScale, p);
  tvSection.style.setProperty("--tv-scroll-progress", d.toFixed(4));
  tvSection.style.setProperty("--tv-cinematic-progress", p.toFixed(4));
  tvWrap.style.setProperty("--tv-scale-live", scale.toFixed(4));
  tvWrap.style.setProperty("--tv-screen-radius", `${lerp(TV.radius, 0, p).toFixed(2)}px`);
  const active = f >= 0.98 && d <= TV.holdUntil;
  if (tvVideo && active !== tvPlaying) {
    tvPlaying = active;
    if (active) { tvVideo.muted = !soundIsOn(); tvVideo.play().catch(() => {}); }
    else { tvVideo.pause(); tvVideo.currentTime = 0; }
  }
}
let tvTrigger;
function setupTv() {
  tvTrigger?.kill();
  tvUpdate(0);
  if (reduced.matches) return;
  tvTrigger = ScrollTrigger.create({
    trigger: tvSection, start: "top top", end: () => `bottom ${tvSticky.clientHeight}px`, invalidateOnRefresh: true,
    onUpdate: (s) => tvUpdate(s.progress), onRefresh: (s) => tvUpdate(s.progress),
    onLeaveBack: () => tvUpdate(0), onLeave: () => tvUpdate(1),
  });
}
setupTv();

// ── Teams companion: inline the SVG and float its shapes in layers ───────────
(async () => {
  const img = $(".teams-companion__image");
  if (!/\.svg(\?|$)/i.test(img.getAttribute("src"))) return;
  try {
    const text = await (await fetch(img.currentSrc || img.src)).text();
    const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
    if (svg.nodeName.toLowerCase() !== "svg") return;
    svg.classList.add("teams-companion__image", "teams-companion__svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const shapes = [...svg.children].filter((c) => c.tagName.toLowerCase() !== "defs");
    const layers = 6, per = Math.ceil(shapes.length / layers);
    for (let l = 0; l < layers; l++) {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.classList.add("teams-companion__layer");
      g.style.setProperty("--layer-index", l);
      shapes.slice(l * per, (l + 1) * per).forEach((s) => g.append(s));
      svg.append(g);
    }
    img.replaceWith(document.importNode(svg, true));
  } catch { /* keep the plain <img> */ }
})();

// ── Grouped resume rows (CCNA): open the course list in place ─────────────────
$$("[data-row-toggle]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.nextElementSibling.hidden = !open;
    tick(open ? 1400 : 1000);
    ScrollTrigger.refresh();
  }),
);

initChrome($(".page-content"));

// ── In-page views (gallery, resume): shown in place of the page, like client-side routes ──
// The URL still changes to /photography/ or /resume/, so refresh and links keep working.
const VIEWS = [
  { match: "/photography", cls: "gallery-view", body: "is-gallery-view", title: profile.pages.photography.title,
    render: photographyPage, init: () => initPhotography() },
  { match: "/resume", cls: "resume-view", body: "is-resume-view", title: profile.title,
    render: resumePage, init: (el) => initResume(el) },
];
for (const v of VIEWS) {
  v.el = document.createElement("div");
  v.el.className = v.cls;
  v.el.hidden = true;
  document.body.append(v.el);
}
let landingY = 0;
const viewFor = (path) => VIEWS.find((v) => path.startsWith(v.match));
const openView = () => VIEWS.find((v) => !v.el.hidden);

function showView(url) {
  const next = viewFor(url.pathname), prev = openView();
  if (next === prev) return;
  if (!prev) landingY = scrollY;
  if (prev) {
    prev.el.hidden = true;
    document.body.classList.remove(prev.body);
  }
  if (next) {
    if (!next.el.firstChild) {
      next.el.innerHTML = next.render();
      next.init(next.el);
    }
    document.body.classList.add(next.body);
    next.el.hidden = false;
    document.title = next.title;
    scrollTo({ top: 0, behavior: "instant" });
  } else {
    document.title = site.meta.title;
    ScrollTrigger.refresh();
    const target = url.hash && $(url.hash);
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else scrollTo({ top: url.restore ? landingY : 0, behavior: "instant" });
  }
}
// Old view blurs out while the new one blur-fades in (same keyframes as page navigations).
const swap = (url) => blurSwap(() => showView(url));
if (viewFor(location.pathname)) showView({ pathname: location.pathname }); // opened at /photography/ or /resume/

function router(url) {
  if (url.pathname !== "/" && !viewFor(url.pathname)) return false;
  history.pushState({ view: true }, "", url.pathname + url.hash);
  swap(url);
  tick(900, 0.05);
  return true;
}
history.scrollRestoration = "manual"; // showView restores the front page position itself
addEventListener("popstate", () => swap({ pathname: location.pathname, hash: location.hash, restore: true }));
// The resume's Back button returns to where the visitor was on the front page.
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-resume-back]") || !history.state?.view) return;
  e.preventDefault();
  e.stopImmediatePropagation(); // the route transition would push "/" again
  history.back();
});

// ── Page enter + route transition ────────────────────────────────────────────
initDock({ router });
initRouteTransition({ router });
requestAnimationFrame(() => ScrollTrigger.refresh());
addEventListener("load", () => {
  ScrollTrigger.refresh();
  // Arriving from another page with an anchor (e.g. /#writings): the page is built by JS, so jump now.
  if (location.hash) $(location.hash)?.scrollIntoView({ behavior: "auto" });
});
