# adrian-maulana.vercel.app

This is my personal site. I'm Adrian Maulana Endi Syahputra, a Telecommunication Engineering student (D4) at Politeknik Negeri Semarang. I interned as an IP Network Engineer Support at Weave, where I helped migrate B2B networks at 14 station sites to Huawei and Nokia MPLS. The site collects that work, my projects, my certifications, and the clips I shoot.

Live: [https://adrian-maulana.vercel.app](https://adrian-maulana.vercel.app)

## What's on it

Three views, switched from the dock at the bottom of the screen without a full page reload.

| View | URL | Content |
|------|-----|---------|
| Home | `/` | A short intro, my principle, the network stack I work with, and Work, Experience, Education and Certifications |
| Gallery | `/photography/` | Short video clips I shot, played muted on loop |
| Resume | `/resume/` | A printable, ATS-friendly CV in Indonesian |

## Why it looks like this

The site reads like a letter, not a dashboard. The front page is a few large sentences, each with one small moving detail: a word that blurs, a hand-drawn underline, a stack of cards with the tools I use. Below them sit plain rows for Work, Experience, Education and Certifications.

| Choice | Reason |
|---|---|
| A dock instead of a menu bar | Three views and three links fit in one row that stays out of the way |
| Views swap in place | Home, Gallery and Resume open without a page reload, so moving between them feels quick |
| Black-and-white TV clip | Carries my principle, "We walk the talk, not only talk the talk", without a block of text |
| Network stack as cards | LibreNMS, Zabbix and Oxidized are the network tools I work with, shown as logos, not a list |
| Video gallery, no sound | Clips play muted on loop and cannot be clicked, so the page stays calm |
| Resume as its own plain page | Clean enough to print or pass through an ATS |

## Built with

- [Vite](https://vitejs.dev) and plain JavaScript, no framework
- [GSAP](https://gsap.com) ScrollTrigger for scroll animation
- [rough-notation](https://roughnotation.com) for the hand-drawn highlights
- Hosted on [Vercel](https://vercel.com)

## Run it locally

```bash
npm install
npm run dev      # dev server
npm run build    # production build into dist/
```

## Layout

```
index.html              front page (photography/ and resume/ hold copies so their URLs load directly)
src/
  data.js               dock, Work, Experience, Education, Certifications, CV, gallery clips
  dock.js, dock.css     bottom dock, smooth scroll and view transitions
  photography.js        gallery view
  resume.js             resume view
  gallery.css           gallery styles
  resume.css            resume and print styles
  shell.js              small shared helpers
  landing/
    data.js             front page copy
    render.js           builds the front page HTML
    main.js             animations, view router, TV and sound toggle
    shared.js           route transition helper
    style.css           front page styles
assets/                 images and videos, flat, referenced by file name
vite.config.js          multi-page build for /, /resume/ and /photography/
vercel.json             trailing-slash URLs
```

## Editing content

| To change | Look in |
|---|---|
| Front page sentences, TV caption, footer | `src/landing/data.js` |
| Network stack logos and badges | `src/landing/data.js` (`startups`, `teamBadges`) |
| Work, Experience, Education, Certifications | `src/data.js` (`work`, `experience`, `education`, `certifications`) |
| Resume text | `src/data.js` (`cv`) |
| Gallery clips | `src/data.js` (`filled`), with the video file in `assets/` |
| Dock links | `src/data.js` (`dock`) |

To add a clip, drop the `.mp4` into `assets/` and add one line to `filled`. Empty slots show "hold on".

## Notes

- No phone number appears on the site, and no CV file is served. The resume is plain text on `/resume/`.
- Videos are muted and play inline, so they autoplay on phones.
- Motion respects the system's reduced-motion setting.
- Pushing to `main` deploys to production once the repo is connected in Vercel.

## Contact

- GitHub: [@admusp](https://github.com/admusp)
- Instagram: [@admusp](https://www.instagram.com/admusp)
- Email: syahputra1124@gmail.com
