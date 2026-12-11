// Builds the page markup from src/data.js and src/landing/data.js.
import { site } from "./data.js";
import { site as profile } from "../data.js";
import { footer, contact, soundToggle } from "./shared.js";

const files = import.meta.glob("../../assets/landing/*", { eager: true, query: "?url", import: "default" });
export const asset = (name) => (name ? files[`../../assets/landing/${name}`] ?? name : "");

export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ext = (href = "") => (/^https?:/.test(href) ? ' target="_blank" rel="noreferrer"' : "");

const markAttrs = (color, type = "highlight") =>
  `data-highlight data-mark-type="${type}" data-color="${esc(color)}"`;

function piece(p) {
  if (typeof p === "string") return esc(p);
  const t = esc(p.text);
  switch (p.fx) {
    case "corners":
    case "blur":
      return `<span class="word-effect word--${p.fx}"><span class="word-effect__plain">${t}</span><span class="word-effect__accent" aria-hidden="true">${t}</span></span>`;
    case "mark":
      return `<mark class="word--scribble-band__mark" ${markAttrs(p.color || "rgba(17, 17, 17, 0.22)")}>${t}</mark>`;
    case "underline":
      return `<mark class="word--highlight-underline" ${markAttrs(p.color || "rgba(17, 17, 17, 0.72)", "underline")}>${t}</mark>`;
    case "scribble":
      return `<span class="scribble-run"><span class="inline-scribble" aria-hidden="true"></span><span class="scribble-run__copy">${t}</span></span>`;
    case "tag":
      return `<span class="word--tag">${t}</span>`;
    case "people":
      return `<mark class="word--highlight-underline" ${markAttrs("rgba(17, 17, 17, 0.72)", "underline")}>${t}</mark>`;
    case "stack": {
      const last = site.startups.length - 1;
      const cards = site.startups
        .map((s, i) => `<span class="startup-card" data-i="${i}" data-company="${esc(s.name)}" style="background-image:url('${asset(s.logo)}')"></span>`)
        .join("");
      return `<span class="products-run"><span class="startup-stack" role="button" tabindex="0" aria-label="Flip product logos" data-active-index="${last}" data-active-company="${esc(site.startups[last]?.name)}">${cards}</span>${t}</span>`;
    }
    case "badges":
      return `<span class="team-badges" aria-hidden="true">${site.teamBadges
        .map((b) => `<span class="team-badge" data-company="${esc(b.name)}" style="background-image:url('${asset(b.image)}')"></span>`)
        .join("")}</span>`;
    case "tail":
      return `<span class="products-line-tail">${t}</span>`;
    case "link":
      return `<a class="profile-note__link profile-note__link--highlight" href="${esc(p.href)}"${ext(p.href)}><mark class="word--highlight-underline" ${markAttrs("rgba(17, 17, 17, 0.72)", "underline")}>${t}</mark></a>`;
    case "activity":
      return `<a class="profile-note__link profile-note__link--highlight profile-note__link--activity" href="${esc(p.href)}"${ext(p.href)}><mark class="word--highlight-underline" ${markAttrs("rgba(17, 17, 17, 0.72)", "underline")}>${t}</mark><span class="activity-card" aria-hidden="true"><span class="activity-card__graph">${'<span class="activity-card__bar"></span>'.repeat(30)}</span><span class="activity-card__meta"><span>${esc(p.cardLabel)}</span><span>${esc(p.cardHandle)}</span></span></span></a>`;
    case "cards": {
      const [r1 = "A", r2 = "A"] = p.ranks || [];
      const [s1 = "♠", s2 = "♥"] = p.suits || [];
      return `<button class="profile-note__link profile-note__link--highlight profile-note__link--cards" type="button"><span class="profile-note__link-text"><mark class="word--highlight-underline" ${markAttrs("rgba(17, 17, 17, 0.72)", "underline")}>${t}</mark></span><span class="hover-cards" aria-hidden="true"><span class="hover-cards__felt"><span class="hover-cards__playing-card hover-cards__playing-card--spade"><span class="hover-cards__rank">${esc(r1)}</span><span class="hover-cards__suit">${esc(s1)}</span></span><span class="hover-cards__playing-card hover-cards__playing-card--heart"><span class="hover-cards__rank">${esc(r2)}</span><span class="hover-cards__suit">${esc(s2)}</span></span></span></span></button>`;
    }
    default:
      return t;
  }
}

const line = (pieces) => `<span class="reading-line">${pieces.map(piece).join("")}</span>`;

const sparkles = `<span class="hero__chat-sparkles" aria-hidden="true">
  <span class="hero__sparkle hero__sparkle--glint" style="--left:-12px;--top:-10px;--size:16px"></span>
  <span class="hero__sparkle hero__sparkle--rays" style="--left:-14px;--bottom:1px;--size:12px;--tilt:-62deg;--delay:60ms"></span>
  <span class="hero__sparkle hero__sparkle--ring" style="--right:7px;--top:-10px;--size:4px;--delay:110ms"></span>
  <span class="hero__sparkle hero__sparkle--glint" style="--right:-3px;--bottom:-10px;--size:12px;--delay:150ms"></span>
</span>`;

function hero() {
  const h = site.hero;
  const shadow = h.shadowVideo
    ? `<video class="hero__sunny-video" src="${asset(h.shadowVideo)}" autoplay muted loop playsinline></video>`
    : `<img class="hero__sunny-video" src="${asset(h.shadowImage)}" alt="" />`;
  return `<section class="hero section-anchor" id="top">
    <div class="hero__grid" aria-hidden="true" style="background-image:url('${asset(h.grid)}')"></div>
    <div class="hero__content">
      <div class="hero__portrait-frame"><img class="hero__portrait" src="${asset(h.portrait)}" alt="${esc(h.portraitAlt)}" /></div>
      <div class="hero__intro-card">
        <h1 class="hero__intro">
          <span class="hero__intro-line"><span class="hero__intro-name">${esc(h.name)}</span><span class="hero__intro-muted">&nbsp;${esc(h.taglineFirst)}</span></span>
          <span class="hero__intro-line hero__intro-muted">${esc(h.taglineSecond)}</span>
        </h1>
        <div class="hero__actions">
          <a class="button button--dark hero__chat" href="${esc(h.primary.href)}"><span class="button__label">${esc(h.primary.label)}</span>${sparkles}</a>
          <a class="button button--soft button--resume" href="${esc(h.secondary.href)}"><span class="button__label">${esc(h.secondary.label)}</span></a>
        </div>
      </div>
    </div>
    ${h.angles.map((a, i) => `<span class="hero__angle hero__angle--${["left", "mid", "right"][i]}" aria-hidden="true">${esc(a)}</span>`).join("")}
    <div class="hero__shadow-map" aria-hidden="true" style="--shadow-map:url('${asset(h.shadowImage)}')">${shadow}<div class="hero__sunny-wash"></div></div>
  </section>`;
}

function editorial() {
  return `<section class="editorial" id="information" data-editorial>
    <div class="about-canvas">
      ${site.about
        .map(
          (g) =>
            `<section class="about-group about-group--${g.variant}${g.id ? " section-anchor" : ""}"${g.id ? ` id="${g.id}"` : ""}>${g.lines.map(line).join("")}</section>`,
        )
        .join("")}
    </div>
  </section>`;
}

function tv() {
  const t = site.tv;
  return `<section class="tv-scroll-experience" data-tv>
    <div class="tv-scroll-experience__sticky">
      <div class="tv-scroll-experience__backdrop" aria-hidden="true"></div>
      <div class="tv-scroll-experience__frame-wrap">
        <div class="quote-card"><div class="tv-frame"><div class="tv-frame__stage">
          <img class="tv-frame__image" src="${asset(t.image)}" alt="" />
          ${t.video ? `<div class="tv-frame__screen"><video class="tv-frame__video" src="${asset(t.video)}" muted loop playsinline preload="metadata"></video></div>` : ""}
          <div class="tv-frame__scanlines" aria-hidden="true"></div>
          <p class="tv-frame__caption"><strong>${esc(t.captionStrong)}</strong><span>${esc(t.captionQuote)}</span></p>
          <div class="tv-frame__vignette" aria-hidden="true"></div>
          <div class="tv-frame__grain" aria-hidden="true"></div>
          <div class="tv-frame__glass" aria-hidden="true"></div>
          <img class="tv-frame__shell" src="${asset(t.frame)}" alt="" aria-hidden="true" />
        </div></div></div>
      </div>
    </div>
  </section>`;
}

// A row with no real link ("#" or empty) renders as a plain block, so clicking it stays put.
const hasLink = (href) => href && href !== "#";
const tagFor = (w) => (hasLink(w.href) ? ["a", ` href="${esc(w.href)}"${ext(w.href)}`] : ["div", ""]);

function row(w) {
  const [tag, attrs] = w.items ? ["button", ' type="button" aria-expanded="false" data-row-toggle'] : tagFor(w);
  return `<${tag} class="resume-row${w.date ? " dated" : ""}${w.items ? " resume-row--group" : ""}"${attrs}>
        <span class="resume-icon"><img src="${esc(w.icon)}" alt="" width="26" height="26" /></span>
        <span class="resume-text">
          <span class="resume-name">${esc(w.name)}</span>
          <span class="resume-slash">/</span>
          <span class="resume-desc">${esc(w.text)}</span>${w.items ? '<span class="resume-chevron" aria-hidden="true"></span>' : ""}
        </span>${w.date ? `<span class="resume-date">${esc(w.date)}</span>` : ""}
      </${tag}>${w.items ? `<div class="resume-sublist" hidden>${w.items.map(row).join("")}</div>` : ""}`;
}

function rowSection(sec) {
  return `<section class="resume-section">
    <p class="resume-label">${esc(sec.label)}</p>
    <div class="resume-list">${sec.items.map(row).join("")}</div>
  </section>`;
}

function panel() {
  const divider = '<hr class="resume-divider" aria-hidden="true" />';
  return `<section class="panel section-anchor" id="work">
    <div class="resume-sections">
      ${[
        rowSection(profile.education),
        rowSection(profile.experience),
        rowSection(profile.certifications),
        rowSection(profile.work),
      ].join(divider)}
    </div>
    <aside class="teams-companion" aria-hidden="true"><img class="teams-companion__image" src="${asset(site.work.companion)}" alt="" /></aside>
  </section>`;
}

export function render() {
  document.title = site.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", site.meta.description);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", site.meta.themeColor);

  document.body.innerHTML = `
  <main class="page-shell">
    ${hero()}
    <div class="page-content">
      <div class="page-content__main">
        ${editorial()}
        <section class="profile-note">
          ${tv()}
          <p class="profile-note__paragraph" id="profile">${site.profileNote.map(line).join("")}</p>
        </section>
      </div>
      <div class="pre-footer-shell"><div class="pre-footer-shell__inner">
        ${panel()}
        ${footer()}
      </div></div>
    </div>
    ${contact()}
  </main>
  ${soundToggle()}`;
}
