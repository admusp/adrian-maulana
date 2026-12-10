// ─────────────────────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE. Edit this file to make the portfolio yours.
//
// • Text: replace the placeholder strings.
// • Images: drop files into /assets and reference them by file name
//   (e.g. "portrait.svg" → /assets/portrait.svg). PNG/JPG/WEBP/SVG/GIF/MP4 all work.
// • Rich lines: a line is an array of pieces. A plain string is normal text;
//   an object adds an effect to a word:
//     { fx: "corners", text }      italic outlined word with a sweeping fill
//     { fx: "blur", text }         soft glowing word
//     { fx: "mark", text, color }  hand-drawn highlighter band
//     { fx: "underline", text }    hand-drawn underline
//     { fx: "scribble", text }     scribble slides in before the words
//     { fx: "tag", text }          selection-frame with corner handles
//     { fx: "people", text }       underlined word (static)
//     { fx: "stack", text }        flip-able stack of logos (see `startups`) before the word
//     { fx: "badges" }             overlapping round badges (see `teamBadges`)
//     { fx: "tail", text }         text that drops to its own line on phones
//     { fx: "link", text, href }   underlined link
//     { fx: "activity", text, href } link with an activity-graph hover card
//     { fx: "cards", text }        button with a playing-cards hover card
// ─────────────────────────────────────────────────────────────────────────────

const EMAIL = "syahputra1124@gmail.com";

export const site = {
  meta: {
    title: "Adrian Maulana",
    description: "Placeholder description: one line about what you design and for whom.",
    themeColor: "#ffffff",
  },

  hero: {
    name: "Adrian Maulana",
    taglineFirst: "— making invisible networks",
    taglineSecond: "visible, and stories worth watching",
    portrait: "portrait.webp",
    portraitAlt: "Illustrated portrait, seated cross-legged",
    primary: { label: "Let’s chat", href: `mailto:${EMAIL}` },
    secondary: { label: "Resume", href: "/resume/" }, // goes to the full site
    angles: ["60°", "45°", "45°"],
    grid: "hero-grid.svg",
    // Soft shadow over the hero. "telecom.svg": BTS tower, microwave dishes, pole, cables and a
    // Yagi antenna (cables sway; heavier to render). "leaves.svg": dappled leaf light.
    // Set `shadowVideo` to a video file in /assets to use moving footage instead.
    shadowImage: "telecom.svg",
    shadowVideo: "",
  },

  about: [
    { variant: "headline", lines: [["I build for the network’s most curious ", { fx: "corners", text: "corners." }]] },
    {
      variant: "places",
      lines: [
        ["The places where signals, tools, and everyday"],
        ["habits ", { fx: "blur", text: "blur" }, " into one another."],
      ],
    },
    {
      variant: "consequence",
      lines: [
        ["I like networks with ", { fx: "mark", text: "intention", color: "rgba(17, 17, 17, 0.18)" }, "."],
        ["Where every packet carries weight, whether"],
        ["that is a call, teamwork, or someone’s deadline."],
      ],
    },
    {
      variant: "complexity",
      lines: [
        ["My work is about making ", { fx: "scribble", text: "hard things feel" }],
        [{ fx: "tag", text: "inviting" }, " without watering them down."],
      ],
    },
    {
      variant: "closing",
      lines: [["Usually for builders. Always for ", { fx: "people", text: "people" }, "."]],
    },
    {
      variant: "experience",
      id: "people",
      lines: [
        ["Before this, I spent the last few months"],
        ["building ", { fx: "stack", text: "networks" }, " ", { fx: "tail", text: "spanning MPLS, fiber," }],
        ["and monitoring tools, mostly steering migration,"],
        ["validation, and direction."],
      ],
    },
    {
      variant: "teams",
      lines: [
        ["Before that, I learned the craft with campus teams ", { fx: "badges" }],
        ["designing networks and systems for the"],
        ["open campus."],
      ],
    },
  ],

  // Logo cards in the "stack" effect (click to flip). The last one starts on top.
  startups: [
    { name: "LibreNMS", logo: "stack-librenms.png" },
    { name: "Zabbix", logo: "stack-zabbix.png" },
    { name: "Oxidized", logo: "stack-oxidized.png" },
  ],

  // Round badges in the "badges" effect.
  teamBadges: [
    { name: "Claude", image: "badge-claude.png" },
    { name: "Gemini", image: "badge-gemini.png" },
    { name: "Muse", image: "badge-muse.png" },
  ],

  // Scroll-zoom TV. `video` is optional (a file in /assets/landing); it plays while the TV is fully zoomed, with sound only if the sound toggle is on.
  tv: {
    image: "tv-screen.svg",
    video: "tv-speech.mp4",
    frame: "tv-frame.svg",
    captionStrong: "My objective principle",
    captionQuote: "“We walk the talk, not only talk the talk”",
  },

  profileNote: [
    ["I'm currently finishing my final-year project"],
    ["while looking for the next role."],
    ["Looking to keep building useful things"],
    ["with people I enjoy working with."],
    [
      "Reach out via ",
      { fx: "link", text: "email", href: `mailto:${EMAIL}` },
      " or dm on ",
      { fx: "link", text: "social", href: "https://www.instagram.com/admusp" },
      ".",
    ],
  ],

  work: {
    // Desk illustration under the sections. An .svg floats its shapes in layers; other images sit still.
    companion: "companion.webp",
  },

  footer: {
    signature: "signature.svg",
    signatureLabel: "admusp",
    social: [
      { label: "GitHub", href: "https://github.com/admusp", icon: "icon-github.svg" },
      { label: "Instagram", href: "https://www.instagram.com/admusp", icon: "icon-instagram.svg" },
      { label: "Email", href: `mailto:${EMAIL}`, icon: "icon-mail.svg" },
    ],
  },

  contact: {
    strong: "Get in touch",
    strongHref: `mailto:${EMAIL}`,
    muted: " — for dependable networks, visual stories, early projects, odd experiments, or internet rabbit holes. © 2026 · the network never sleeps.",
  },

  soundLabel: "Toggle sound",
};
