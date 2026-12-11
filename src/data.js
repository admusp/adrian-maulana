// Strings and media for the resume rows, CV, dock and gallery (src/landing/data.js holds the front page copy).

// Keep asset files flat in /assets: the build resolves this pattern one level deep.
const asset = (name) => new URL(`../assets/${name}`, import.meta.url).href;

// Filled gallery slots, in order; the rest stay empty frames.
const filled = [
  { title: "Hanna Montana", location: "Stasiun Bandung", src: asset("hanna-montana.mp4"), ratio: 16 / 9 },
  { title: "Golden Kick", src: asset("golden-kick.mp4"), ratio: 16 / 9 },
  { title: "Captured Chaos", src: asset("captured-chaos.mp4"), ratio: 16 / 9 },
  { title: "Noon Shadows", src: asset("noon-shadows.mp4"), ratio: 16 / 9 },
  { title: "Bazaar Trickster", src: asset("bazaar-trickster.mp4"), ratio: 16 / 9 },
  { title: "Heavy Grace", src: asset("heavy-grace.mp4"), ratio: 480 / 854 },
  { title: "Chosen Kin", src: asset("chosen-kin.mp4"), ratio: 16 / 9 },
  { title: "Intertwined", src: asset("intertwined.mp4"), ratio: 16 / 9 },
  { title: "Falling", src: asset("falling.mp4"), ratio: 16 / 9 },
  { title: "Fading Frame", src: asset("fading-frame.mp4"), ratio: 16 / 9 },
  { title: "Catalyst", src: asset("catalyst.mp4"), ratio: 16 / 9 },
];
const photoRatios = [1.152, 1.152, 1.5, 1.152, 1.5, 0.667, 1.5, 1.152, 0.75, 1.5, 1.152, 0.8, 1.5, 1.152, 0.667, 1.5, 1.152, 1.5, 0.75, 1.152, 1.5, 0.667, 1.152, 1.5];

export const site = {
  title: "Adrian Maulana",

  back: { text: "Back", href: "/", label: "Back to the front page" },

  // Floating dock on the front page and the gallery; groups are split by a thin line.
  dock: {
    label: "Dock",
    groups: [
      [
        { label: "Home", icon: "home", href: "/" },
        { label: "Profile", icon: "profile", href: "/#profile" },
        { label: "Gallery", icon: "gallery", href: "/photography/" },
      ],
      [
        { label: "GitHub", icon: "github", href: "https://github.com/admusp" },
        { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/admusp" },
        { label: "Email", icon: "mail", href: "mailto:syahputra1124@gmail.com" },
      ],
    ],
  },

  // Work, Experience, Education and Certifications share one row layout; `date` (optional) sits on the right.
  work: {
    label: "Work",
    items: [
      { name: "Campus Netmap", text: "Real-time digital twin for campus network management", icon: asset("work-1.svg"), href: "#" },
      { name: "Fogponic Lettuce", text: "IoT system to monitor and control a fogponic garden", icon: asset("work-2.png"), href: "#" },
      { name: "Microstrip Antenna", text: "Antenna design for the transmission lines course", icon: asset("work-3.png"), href: "#" },
      { name: "Water Usage Web", text: "Website to monitor and control water usage online", icon: asset("work-4.png"), href: "#" },
    ],
  },

  experience: {
    label: "Experience",
    items: [
      { name: "Weave", text: "IP Network Engineer Support", date: "Feb – Sep 2026", icon: asset("exp-1.png"), href: "#" },
      { name: "Rumah Langit Industees", text: "Mockup Designer, Photographer", date: "Jan – Jun 2023", icon: asset("exp-5.png"), href: "#" },
      { name: "LPM Dimensi", text: "Videography Coordinator", date: "2024 – 2025", icon: asset("exp-2.png"), href: "#" },
      { name: "POLINES TV", text: "Creative Staff", date: "2024 – 2025", icon: asset("exp-3.png"), href: "#" },
      { name: "OSIS", text: "Head of Fitness, Health and Nutrition", date: "2021 – 2023", icon: asset("exp-4.png"), href: "#" },
    ],
  },

  education: {
    label: "Education",
    items: [
      { name: "Politeknik Negeri Semarang", text: "D4 Telecommunication Engineering", date: "2023 – Present", icon: asset("edu-1.png"), href: "#" },
      { name: "SMK Negeri 1 Wonosari", text: "Multimedia", date: "2020 – 2023", icon: asset("edu-2.png"), href: "#" },
    ],
  },

  certifications: {
    label: "Certifications",
    items: [
      // `items` makes a row that opens a list of its courses in place.
      {
        name: "CCNA",
        text: "Cisco NetAcad, 3 courses",
        date: "2024 – 2026",
        icon: asset("cert-ccna-1.png"),
        items: [
          { name: "ENSA", text: "Enterprise Networking, Security, and Automation", date: "24.Feb.2026", icon: asset("cert-ccna-1.png"), href: "#" },
          { name: "SRWE", text: "Switching, Routing, and Wireless Essentials", date: "26.Jun.2025", icon: asset("cert-ccna-2.png"), href: "#" },
          { name: "ITN", text: "Introduction to Networks", date: "19.Dec.2024", icon: asset("cert-ccna-3.png"), href: "#" },
        ],
      },
      { name: "BNSP", text: "Radio Frequency Engineer, KKNI Level IV", date: "2025", icon: asset("cert-bnsp.png"), href: "#" },
      { name: "BNSP", text: "Office Application, KKNI Level II", date: "2023", icon: asset("cert-bnsp.png"), href: "#" },
    ],
  },

  // Full ATS CV displayed on /resume/ (populated from CV without personal phone number).
  cv: {
    name: "ADRIAN MAULANA ENDI SYAHPUTRA",
    email: "syahputra1124@gmail.com",
    location: "Semarang, Jawa Tengah",
    links: [
      { text: "github.com/admusp", href: "https://github.com/admusp" },
      { text: "@admusp", href: "https://www.instagram.com/admusp" },
    ],
    summary:
      "Mahasiswa D4 Teknik Telekomunikasi di Politeknik Negeri Semarang dengan pengalaman magang sebagai IP Network Engineer di Weave. Terlibat dalam migrasi jaringan B2B ke MPLS Huawei dan Nokia di 14 lokasi, dengan keahlian pada MPLS, routing & switching, VLAN, dan fiber optic menggunakan perangkat Huawei, Nokia, Cisco, dan MikroTik. Kompetensi teknis didukung sertifikasi Cisco CCNA dan BNSP Radio Frequency Engineer, serta pengalaman mengembangkan Campus Netmap, digital twin untuk manajemen jaringan kampus secara real-time. Komunikatif, terbiasa berkoordinasi dalam tim, dan adaptif terhadap teknologi baru di industri telekomunikasi.",
    education: {
      heading: "Pendidikan",
      items: [
        { school: "Politeknik Negeri Semarang", program: "D4 - Teknik Telekomunikasi", dates: "2023 - Sekarang" },
        { school: "SMK Negeri 1 Wonosari", program: "Multimedia", dates: "2020 - 2023" },
      ],
    },
    experience: {
      heading: "Pengalaman Kerja",
      items: [
        {
          org: "Weave",
          role: "IP Network Engineer Support",
          dates: "Feb - Sep 2026",
          bullets: [
            "Memigrasi jaringan B2B Viberlink di 14 lokasi stasiun (Jabodetabek, Surabaya Raya, Malang, Jember) dari MikroTik CRS326/H3C ke MPLS Huawei dan Nokia, dengan cutover pada jendela pemeliharaan pukul 00.00-04.00 WIB.",
            "Melaksanakan ATP, tracing, dan validasi link core fiber optic antarstasiun, serta alokasi port FWA MPLS.",
          ],
        },
      ],
    },
    projects: {
      heading: "Pengalaman Proyek",
      items: [
        {
          lead: "Campus Netmap",
          text: "merancang dan mengimplementasikan digital twin untuk manajemen jaringan komputer kampus secara real-time, dengan pemantauan status perangkat berbasis SNMP dan visualisasi peta jaringan antar-gedung.",
        },
        {
          text: "Merancang serta membangun situs web untuk pengendalian penggunaan debit air secara daring pada mata kuliah Pemrograman Web dan Database.",
        },
        {
          text: "Melakukan perencanaan dan desain topologi jaringan yang efisien pada mata kuliah Jaringan Komputer.",
        },
        {
          text: "Merancang dan membangun sistem IoT untuk pemantauan serta pengendalian tanaman selada dengan metode Fogponik pada mata kuliah Internet of Things.",
        },
        {
          text: "Membuat dan merancang desain antena mikrostrip pada mata kuliah Antena dan Saluran Transmisi.",
        },
        {
          text: "Bertindak sebagai sutradara, kamerawan, dan editor dalam produksi acara gelar wicara (talkshow) edukatif secara kolaboratif pada mata kuliah Broadcasting.",
        },
      ],
    },
    organizations: {
      heading: "Pengalaman Organisasi",
      items: [
        {
          org: "Organisasi Siswa Intra Sekolah (OSIS)",
          role: "Ketua Bidang Kualitas Jasmani, Kesehatan, dan Gizi",
          dates: "2021 - 2023",
          bullets: ["Mengkoordinasi program kesehatan siswa dan edukasi diversifikasi gizi sekolah."],
        },
        {
          org: "Lembaga Pers Mahasiswa | LPM Dimensi",
          role: "Koordinator Videografi",
          dates: "2024 - 2025",
          bullets: [
            "Mengkoordinasi tim videografi dalam seluruh tahapan produksi konten visual, mulai dari praproduksi hingga pascaproduksi.",
          ],
        },
        {
          org: "POLINES TV",
          role: "Staff Kreatif",
          dates: "2024 - 2025",
          bullets: ["Merancang konsep dan naskah kreatif untuk berbagai program siaran serta konten media sosial."],
        },
      ],
    },
    skills: {
      heading: "Keahlian",
      items: [
        {
          label: "Jaringan",
          text: "MPLS, Routing & Switching, VLAN, Fiber Optic, desain FTTH, Cyber Security.",
          extraLabel: "Perangkat",
          extraText: "Huawei, Nokia, Cisco, MikroTik.",
        },
        {
          label: "Teknis lain",
          text: "Radio Frequency Engineering, virtualisasi sistem operasi, penggunaan alat ukur serat optik.",
        },
        {
          label: "Soft Skill",
          text: "komunikasi efektif, pengambilan keputusan, adaptabilitas, serta kepemimpinan dan koordinasi tim yang bertanggung jawab.",
        },
        {
          label: "Bahasa",
          text: "Indonesia (Native), Inggris (Intermediate).",
        },
      ],
    },
    certifications: {
      heading: "Sertifikasi",
      groups: [
        {
          issuer: "Sertifikasi CCNA - Cisco NetAcad",
          items: [
            "Enterprise Networking, Security, and Automation (24 Februari 2026)",
            "Switching, Routing, and Wireless Essentials (26 Juni 2025)",
            "Introduction to Networks (19 Desember 2024)",
          ],
        },
        {
          issuer: "Sertifikasi BNSP",
          items: ["Radio Frequency Engineer - KKNI Level IV (2025); Office Application - KKNI Level II (2023)"],
        },
      ],
    },
    actions: { print: "Cetak / Simpan PDF", email: "Kirim Email" },
  },

  pages: {
    photography: {
      title: "Gallery | Adrian Maulana",
      heading: "Gallery",
      intro: [
        "By day I trace signals through fiber and keep networks alive, but I've always carried a camera too. On a map, I make invisible networks visible. Here, I do the same thing with moments: the ones that only last a second, and only exist if someone is paying attention.",
        "What you'll find here are the seconds I stopped for. Nothing staged, nothing planned, just what I saw, kept, and shaped in the edit until it felt like the second I stood in it.",
      ],
      empty: "No photos yet",
      pending: "hold on",
      // Empty slots show "hold on". To fill one, add it to `filled` above (a file in /assets, .jpg or .mp4).
      photos: photoRatios.map((ratio, i) => filled[i] ?? { title: "", src: "", ratio }),
    },
  },
};
