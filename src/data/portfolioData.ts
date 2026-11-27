export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

export interface NavChapter {
  id: string;
  label: string;
  hanzi: string;
}

export interface SkillItem {
  name: string;
  iconClass?: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  legend: string;
  hanzi: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ThesisZone {
  id: string;
  label: string;
  color: string;
  xPercent: number;
  yPercent: number;
  summary: string;
}

export interface AchievementEntry {
  id: string;
  date: string;
  hanziRank: string;
  title: string;
  location?: string;
  role?: string;
  badge: string;
  description: string;
  highlight?: string;
  photos: LightboxImage[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: "2025" | "2026";
  category: string;
  image: string;
  orientation: "landscape" | "portrait";
  caption: string;
}

export interface ContactChannel {
  label: string;
  hanzi: string;
  display: string;
  href: string;
  external?: boolean;
  copyValue?: string;
}

export const NAV_CHAPTERS: NavChapter[] = [
  { id: "top", label: "Intro", hanzi: "序" },
  { id: "about", label: "About", hanzi: "伝" },
  { id: "skills", label: "Skills", hanzi: "技" },
  { id: "thesis", label: "Thesis", hanzi: "図" },
  { id: "achievements", label: "Achievements", hanzi: "武" },
  { id: "certifications", label: "Certifications", hanzi: "証" },
  { id: "contact", label: "Contact", hanzi: "縁" },
];

export const PROFILE = {
  firstName: "Renniel Khervy",
  lastName: "Lomibao",
  monogram: "RKL",
  sealChar: "仁",
  rolePrimary: "Web Developer",
  roleSecondary: "Front End Developer",
  tagline:
    "I build clean, usable interfaces and the systems behind them — mapping ideas into working software the way a cartographer maps land into legend. BS Computer Science graduate from Virgen Milagrosa University Foundation.",
  portrait: {
    src: "image/profile.jpg",
    alt: "Renniel Khervy Lomibao",
    caption: "Renniel Khervy Lomibao — BS Computer Science Graduate",
    tag: "INFINITY — PORTRAIT",
  },
  aboutLead:
    "I'm a Computer Science graduate who turned a personal frustration — not knowing where loved ones were buried in crowded cemeteries — into a full production system. That project shaped how I work: I care about software that solves a real, specific problem for a real person.",
  details: [
    {
      label: "Education",
      hanzi: "学",
      value: "BS Computer Science, Virgen Milagrosa University Foundation",
    },
    {
      label: "Focus",
      hanzi: "専",
      value: "Front End Development & Interactive Web Systems",
    },
    {
      label: "Based in",
      hanzi: "地",
      value: "Philippines",
    },
    {
      label: "Status",
      hanzi: "志",
      value: "Open to opportunities",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    legend: "PRIMARY",
    hanzi: "前",
    title: "Front End",
    subtitle: "Precision UI craftsmanship & responsive architecture",
    items: [
      { name: "HTML5", iconClass: "devicon-html5-plain colored", detail: "Semantic & accessible markup" },
      { name: "CSS3", iconClass: "devicon-css3-plain colored", detail: "Modern layouts, motion & responsive styling" },
      { name: "JavaScript", iconClass: "devicon-javascript-plain colored", detail: "Interactive DOM & async web apps" },
      { name: "React", iconClass: "devicon-react-original colored", detail: "Component-driven SPAs & hooks" },
    ],
  },
  {
    id: "backend",
    legend: "SECONDARY",
    hanzi: "後",
    title: "Back End",
    subtitle: "Reliable server logic & API foundations",
    items: [
      { name: "PHP", iconClass: "devicon-php-plain colored", detail: "Production server-side web apps" },
      { name: "Python", iconClass: "devicon-python-plain colored", detail: "Scripting, automation & backend services" },
    ],
  },
  {
    id: "general",
    legend: "FOUNDATION",
    hanzi: "基",
    title: "General Programming",
    subtitle: "Core algorithms, memory & OOP discipline",
    items: [
      { name: "C", iconClass: "devicon-c-plain colored", detail: "Systems fundamentals & data structures" },
      { name: "Java", iconClass: "devicon-java-plain colored", detail: "Object-oriented software engineering" },
    ],
  },
  {
    id: "infrastructure",
    legend: "TOOLING",
    hanzi: "器",
    title: "Infrastructure",
    subtitle: "Databases, containers & cloud deployment",
    items: [
      { name: "MySQL", iconClass: "devicon-mysql-plain colored", detail: "Relational schema design & queries" },
      { name: "Docker", iconClass: "devicon-docker-plain colored", detail: "Containerized environments & deployment" },
      { name: "Render", detail: "Cloud hosting for frontend & backend" },
      { name: "TiDB Cloud", detail: "Distributed MySQL-compatible cloud DB" },
    ],
  },
];

export const THESIS = {
  period: "PRODUCTION — FEB 2026 – APR 2026",
  title: "Grave Finder and Management System",
  description:
    "A web application that helps families locate where their loved ones are buried using an interactive 2D map, removing the guesswork of searching crowded cemetery grounds in person. The system also gives administrators full management tools for plot records and burial data.",
  mapImage: {
    src: "image/map.png",
    alt: "Grave Finder and Management System map screenshot",
    caption: "Grave Finder and Management System — 2D public map view (Zones A–E)",
  },
  zones: [
    {
      id: "A",
      label: "Zone A",
      color: "#86efac",
      xPercent: 18,
      yPercent: 76,
      summary: "South-west entrance plots with direct pathway navigation.",
    },
    {
      id: "B",
      label: "Zone B",
      color: "#7dd3fc",
      xPercent: 85,
      yPercent: 62,
      summary: "East-side clustered memorial blocks with real-time slot status.",
    },
    {
      id: "C",
      label: "Zone C",
      color: "#f0abfc",
      xPercent: 18,
      yPercent: 34,
      summary: "West wing dense multi-aisle burial rows indexed for instant search.",
    },
    {
      id: "D",
      label: "Zone D",
      color: "#fed7aa",
      xPercent: 85,
      yPercent: 21,
      summary: "North-east section plots managed via administrator record panels.",
    },
    {
      id: "E",
      label: "Zone E",
      color: "#fef08a",
      xPercent: 18,
      yPercent: 8,
      summary: "Upper perimeter plots with compass-aligned directional markers.",
    },
  ] as ThesisZone[],
  features: [
    {
      title: "Public Grave Locator",
      description:
        "Visual 2D map so visitors can find a grave's exact location without staff assistance.",
    },
    {
      title: "Admin Management",
      description:
        "Tools for managing plot records, burial information, and cemetery data.",
    },
    {
      title: "Cloud Deployment",
      description:
        "Front end and back end hosted on Render; MySQL database deployed on TiDB Cloud.",
    },
  ],
  stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Docker"],
};

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: "blockchain-workshop",
    date: "MAY 13–16, 2025",
    hanziRank: "弐位",
    title: "Fullstack Blockchain Development Workshop",
    role: "Full Stack Developer",
    badge: "2nd Place Qualifier",
    description:
      'Built with ICP and Motoko and placed 2nd, qualifying for Philippine Blockchain Week. This workshop is where "Hackatour" originated — a travel-and-earn web app where users scan QR codes at tourist sites around Pangasinan to earn points exchangeable for prizes.',
    photos: [
      {
        src: "images/1 (5).jpg",
        alt: "Fullstack Blockchain Development Workshop photo 1",
        caption:
          "Fullstack Blockchain Development Workshop — May 13–16, 2025 — Full Stack Developer, 2nd Place",
      },
      {
        src: "images/1 (4).jpg",
        alt: "Fullstack Blockchain Development Workshop photo 2",
        caption:
          "Fullstack Blockchain Development Workshop — May 13–16, 2025 — Full Stack Developer, 2nd Place",
      },
    ],
  },
  {
    id: "ithink-hackathon",
    date: "JUN 10–11, 2025",
    hanziRank: "十傑",
    title: "iThink Hackathon — Philippine Blockchain Week 2025",
    location: "SMX Convention Center, Manila",
    role: "Front End Developer",
    badge: "Top 10 of 50 Teams",
    description:
      'Presented "Hackatour," built with React and Motoko, designed to make local tours more fun and engaging. Finished as a Top 10 finalist out of 50 teams and qualified for the National Round.',
    highlight: "Top 10 finalist out of 50 teams",
    photos: [
      {
        src: "images/1 (6).jpg",
        alt: "iThink Hackathon photo 1",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
      {
        src: "images/1 (7).jpg",
        alt: "iThink Hackathon photo 2",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
      {
        src: "images/2.jpg",
        alt: "iThink Hackathon photo 3",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
    ],
  },
  {
    id: "wchl-2025",
    date: "JUL–OCT 2025",
    hanziRank: "天下",
    title: "World Computer Hacker League",
    role: "Team Representative, Philippines Qualification Round",
    badge: "Top 15 Globally (11,774 Registrations)",
    description:
      'Presented "Hackatour" and placed among the top 15 out of 11,774 registrations and 1,152 projects submitted globally, winning the Philippines\' qualification round.',
    highlight: "top 15 out of 11,774 registrations",
    photos: [
      {
        src: "images/1 (1).jpg",
        alt: "World Computer Hacker League photo 1",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "images/1 (2).jpg",
        alt: "World Computer Hacker League photo 2",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "images/1 (3).jpg",
        alt: "World Computer Hacker League photo 3",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "image/fbss.png",
        alt: "ICP Manila official announcement of WCHL 2025 Top 15 Winners featuring Hackatour",
        caption:
          "Internet Computer Protocol - ICP Manila — Official Top 15 WCHL 2025 Qualification Round Winners (#15 Hackatour)",
      },
    ],
  },
  {
    id: "skills-olympics",
    date: "NOV 21, 2025",
    hanziRank: "挑戦",
    title: "IT 14th Skills Olympics",
    location: "University of Makati",
    badge: "NCR Web Dev Competitor",
    description:
      "Competed in the web development category using only HTML and CSS against major universities across the National Capital Region. Finished unranked, but gained valuable competitive experience.",
    photos: [
      {
        src: "images/1 (10).jpg",
        alt: "IT 14th Skills Olympics photo 1",
        caption: "IT 14th Skills Olympics — Nov 21, 2025 — University of Makati",
      },
      {
        src: "images/1 (11).jpg",
        alt: "IT 14th Skills Olympics photo 2",
        caption: "IT 14th Skills Olympics — Nov 21, 2025 — University of Makati",
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "cert-blue-team",
    title: "Cyber Security Blue Teaming",
    issuer: "Makerspace Innovhub OPC · Pangasinan",
    date: "May 2025",
    year: "2025",
    category: "SECURITY",
    image: "images/1 (9).jpg",
    orientation: "landscape",
    caption:
      "Cybersecurity Blue Teaming: Your First Line of Defense Against Cyber Threats — Makerspace Innovhub OPC (May 26–30, 2025)",
  },
  {
    id: "cert-icp-workshop",
    title: "Fullstack Blockchain Development Workshop with ICP and Motoko",
    issuer: "Makerspace Innovhub OPC · 5-Day Bootcamp",
    date: "May 2025",
    year: "2025",
    category: "BLOCKCHAIN",
    image: "images/1 (8).jpg",
    orientation: "landscape",
    caption:
      "Fullstack Blockchain Development Workshop with ICP and Motoko — Makerspace Innovhub OPC (May 12–16, 2025)",
  },
  {
    id: "cert-wchl",
    title: "World Computer Hacker League National Round",
    issuer: "Internet Computer · ICP Hubs Network",
    date: "August 2025",
    year: "2025",
    category: "HACKATHON",
    image: "images/1.jpg",
    orientation: "portrait",
    caption:
      "World Computer Hacker League 2025 National Round — Qualified Participant (Hackatour), Aug 29, 2025",
  },
  {
    id: "cert-ithink",
    title: "Top 10 Finalist of iThink Hackathon @ Philippine Blockchain Week",
    issuer: "ICP Philippines · DEVCON · SMX Manila",
    date: "July 2025",
    year: "2025",
    category: "FINALIST",
    image: "images/2 (1).jpg",
    orientation: "landscape",
    caption:
      "Certificate of Recognition — Top 10 Finalist of iThink Hackathon @ Philippine Blockchain Week 2025 (Hackatour)",
  },
  {
    id: "cert-leadership",
    title: "Leadership Award",
    issuer: "Virgen Milagrosa University Foundation, Inc.",
    date: "May 2026",
    year: "2026",
    category: "AWARD",
    image: "images/2 (2).jpg",
    orientation: "landscape",
    caption:
      "Leadership Award — Extension Coordinator, Council of Student Leaders (CSL), VMUF (May 21, 2026)",
  },
  {
    id: "cert-dict-cyber",
    title:
      "Cybersecurity — Staying Safe Online and Basic Graphic Designing using Canva and Mobile Video using CapCut",
    issuer: "DICT Pangasinan · 16-Hour Seminar & Workshop",
    date: "May 2026",
    year: "2026",
    category: "MULTIMEDIA",
    image: "images/2 (3).jpg",
    orientation: "landscape",
    caption:
      "DICT Pangasinan Two-Day Multimedia Seminar & Workshop — Cybersecurity, Canva & CapCut (May 15–16, 2026)",
  },
];

export const CONTACTS: ContactChannel[] = [
  {
    label: "Email",
    hanzi: "文",
    display: "renniellomibao7@gmail.com",
    href: "mailto:renniellomibao7@gmail.com",
    copyValue: "renniellomibao7@gmail.com",
  },
  {
    label: "GitHub",
    hanzi: "剣",
    display: "github.com/Nyel75",
    href: "https://github.com/Nyel75",
    external: true,
  },
  {
    label: "LinkedIn",
    hanzi: "縁",
    display: "linkedin.com/in/renniel-khervy-lomibao",
    href: "https://linkedin.com/in/renniel-khervy-lomibao",
    external: true,
  },
];
