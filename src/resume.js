// ATS CV: the /resume/ page and the resume view inside the front page.
import { site } from "./data.js";
import { esc, ext } from "./shell.js";
import "./dock.css";
import "./resume.css";

const { cv } = site;

const cvMeta = () => {
  const parts = [
    `<a href="mailto:${esc(cv.email)}">${esc(cv.email)}</a>`,
    ...cv.links.map((l) => `<a href="${esc(l.href)}"${ext(l.href)}>${esc(l.text)}</a>`),
  ];
  return parts.join(' <span aria-hidden="true">|</span> ');
};

const cvEntry = (title, role, dates, bullets = []) => `
        <div class="cv-entry">
          <div class="cv-entry__head">
            <div>
              <p class="cv-entry__org">${esc(title)}</p>
              ${role ? `<p class="cv-entry__role">${esc(role)}</p>` : ""}
            </div>
            <p class="cv-entry__dates">${esc(dates)}</p>
          </div>
          ${bullets.length ? `<ul class="cv-bullets">${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
        </div>`;

export const resumePage = () => `
    <div class="cv-page">
      <div class="cv-wrap">
        <div class="cv-topbar blur-fade" style="--i:0">
          <a class="back" data-resume-back href="${esc(site.back.href)}" aria-label="${esc(site.back.label)}"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3m4.5-4.5L3 8l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(site.back.text)}</a>
        </div>
        <article class="cv-sheet cv-ats blur-fade" style="--i:1" aria-labelledby="cv-title">
          <header class="cv-header">
            <h1 id="cv-title" class="cv-name">${esc(cv.name)}</h1>
            <p class="cv-meta">${cvMeta()}</p>
            <p class="cv-location">${esc(cv.location)}</p>
          </header>
          <p class="cv-summary">${esc(cv.summary)}</p>
          <section class="cv-section">
            <h2>${esc(cv.education.heading)}</h2>
            ${cv.education.items.map((it) => cvEntry(it.school, it.program, it.dates)).join("")}
          </section>
          <section class="cv-section">
            <h2>${esc(cv.experience.heading)}</h2>
            ${cv.experience.items.map((it) => cvEntry(it.org, it.role, it.dates, it.bullets)).join("")}
          </section>
          <section class="cv-section">
            <h2>${esc(cv.projects.heading)}</h2>
            <ul class="cv-bullets">
              ${cv.projects.items
                .map((p) => `<li>${p.lead ? `<strong>${esc(p.lead)}</strong> ` : ""}${esc(p.text)}</li>`)
                .join("")}
            </ul>
          </section>
          <section class="cv-section">
            <h2>${esc(cv.organizations.heading)}</h2>
            ${cv.organizations.items.map((it) => cvEntry(it.org, it.role, it.dates, it.bullets)).join("")}
          </section>
          <section class="cv-section">
            <h2>${esc(cv.skills.heading)}</h2>
            <ul class="cv-bullets">
              ${cv.skills.items
                .map(
                  (s) =>
                    `<li><strong>${esc(s.label)}:</strong> ${esc(s.text)}${
                      s.extraLabel ? ` <strong>${esc(s.extraLabel)}:</strong> ${esc(s.extraText)}` : ""
                    }</li>`,
                )
                .join("")}
            </ul>
          </section>
          <section class="cv-section">
            <h2>${esc(cv.certifications.heading)}</h2>
            ${cv.certifications.groups
              .map(
                (g) => `
            <div class="cv-cert-group">
              <h3>${esc(g.issuer)}</h3>
              <ul class="cv-bullets">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
            </div>`,
              )
              .join("")}
          </section>
        </article>
        <div class="cv-actions blur-fade" style="--i:2">
          <button type="button" class="cv-btn cv-btn--dark" data-cv-print>${esc(cv.actions.print)}</button>
          <a class="cv-btn cv-btn--soft" href="mailto:${esc(cv.email)}">${esc(cv.actions.email)}</a>
        </div>
      </div>
    </div>`;

export const initResume = (root = document) => {
  root.querySelector("[data-cv-print]")?.addEventListener("click", () => window.print());
};
