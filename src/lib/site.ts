// Site-wide configuration. Single source of truth for identity, nav, and socials.
// Facts sourced from memory (alfred-profile) and the verified case studies.

export const site = {
  name: "Zin Min Khant",
  alias: "Alfred",
  // Short descriptor for metadata, the tab title, and the Nav subtitle. Not an
  // employer title. Never "web developer".
  role: "Software Engineer, Backend & Identity",
  // Short form for the nav bar, where the full descriptor wraps.
  navRole: "Software Engineer",
  // Official title at the current employer, used in structured data.
  jobTitle: "Full Stack Developer",
  // Mission line: the hero headline. Emphasizes what he builds over any title,
  // so it stays accurate as the title changes over time.
  tagline:
    "I move live systems off old platforms and give their products one secure login.",
  // Headline description, not an employer title. Sits under the mission in the
  // hero as the supporting line, evidence of capability, not a label.
  title: "Software engineer focused on backend and identity",  description:
    "Zin Min Khant (Alfred) is a software engineer in Bangkok focused on backend and identity. He designs secure, scalable, AI-enabled enterprise systems: identity platforms, legacy modernization, and blockchain-backed compliance.",
  location: "Bangkok, Thailand",
  email: "zinminkhant.alfred@gmail.com",
  // Live domain (Netlify); used for metadataBase and canonical URLs.
  url: "https://zinminkhant.com",
  keywords: [
    "Software Architect Thailand",
    "Software Engineer Thailand",
    "Backend Engineer Thailand",
    "Node.js Architect",
    "Identity Platform Engineer",
    "AI Software Engineer",
    "Enterprise Software Engineer",
  ],
} as const;

export type NavItem = { label: string; href: string };

// Primary navigation (top chrome + mobile menu). Six items keep the desktop
// bar uncrowded at the md breakpoint. Speaking and Resume are reachable from
// page buttons and the footer, so they are not here.
export const nav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Side projects", href: "/side-projects" },
  { label: "Architecture", href: "/architecture" },
  { label: "Articles", href: "/articles" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

// Footer section list. The full set, including Speaking, so the page stays
// reachable from every page even though it is off the primary nav.
export const footerNav: NavItem[] = [
  ...nav.slice(0, -1),
  { label: "Speaking", href: "/speaking" },
  { label: "Resume", href: "/resume" },
  nav[nav.length - 1],
];

export type SocialLink = { label: string; href: string; handle: string };

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Alfred-ZinMinKhant",
    handle: "Alfred-ZinMinKhant",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zin-min-khant-alfred/",
    handle: "zin-min-khant-alfred",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@zinminkhant.dev",
    handle: "@zinminkhant.dev",
  },
  {
    label: "Email",
    href: "mailto:zinminkhant.alfred@gmail.com",
    handle: "zinminkhant.alfred@gmail.com",
  },
];
