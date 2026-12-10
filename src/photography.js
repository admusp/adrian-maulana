// Photography: full-width masonry (one column per 300px of window, photos dealt
// round-robin). Tiles are view-only: no click, no preview, always muted.
import { site } from "./data.js";
import { esc } from "./shell.js";
import "./gallery.css";

const ph = site.pages.photography;
const photos = ph.photos;
// Slots without a `src` render as empty frames.
const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

export const photographyPage = () => `
<div class="page photo-page">
  <div class="photo-head">
    <h1 class="gallery-title blur-fade">${esc(ph.heading)}</h1>
    <div class="photo-intro">
      ${ph.intro.map((p, i) => `<p class="intro blur-fade" style="--i:${i + 1}">${esc(p)}</p>`).join("")}
    </div>
  </div>
  <section class="gallery"></section>
  <div class="photo-foot"></div>
</div>`;

const tile = (p, i) =>
  !p.src
    ? `
      <div class="blur-fade" style="--i:${Math.min(i + 3, 14)}"><div class="photo is-empty" style="aspect-ratio:${p.ratio} / 1"><span class="photo-pending">${esc(ph.pending)}</span></div></div>`
    : `
      <div class="blur-fade" style="--i:${Math.min(i + 3, 14)}">
        <div class="photo" style="aspect-ratio:${p.ratio} / 1">
          <span class="photo-pulse"></span>
          ${
            isVideo(p.src)
              ? `<video src="${esc(p.src)}" muted loop autoplay playsinline preload="metadata" disablepictureinpicture disableremoteplayback aria-label="${esc(p.title)}"></video>`
              : `<img src="${esc(p.src)}" alt="${esc(p.title)}" loading="${i < 12 ? "eager" : "lazy"}" decoding="async">`
          }
          <span class="photo-over"><span class="photo-meta"><span class="photo-title">${esc(p.title)}</span>${
            p.location ? `<span class="photo-loc">${esc(p.location)}</span>` : ""
          }</span></span>
        </div>
      </div>`;

export function initPhotography() {
  const gallery = document.querySelector(".gallery");
  let cols = 0;
  const layout = () => {
    const n = Math.max(1, Math.floor(innerWidth / 300));
    if (n === cols) return;
    cols = n;
    if (!photos.length) {
      gallery.innerHTML = `<div class="photo-empty"><p>${esc(ph.empty)}</p></div>`;
      return;
    }
    const buckets = Array.from({ length: n }, () => []);
    photos.forEach((p, i) => buckets[i % n].push(tile(p, i)));
    gallery.innerHTML = `<div class="cols">${buckets.map((b) => `<div class="col">${b.join("")}</div>`).join("")}</div>`;
    for (const el of gallery.querySelectorAll(".photo img, .photo video")) {
      const done = () => el.closest(".photo").classList.add("is-loaded");
      const ready = el.tagName === "VIDEO" ? el.readyState >= 2 : el.complete && el.naturalWidth;
      ready ? done() : el.addEventListener(el.tagName === "VIDEO" ? "loadeddata" : "load", done, { once: true });
    }
  };
  addEventListener("resize", layout);
  layout();
}
