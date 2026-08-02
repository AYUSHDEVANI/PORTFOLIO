import type { NavLink } from "@/types";

export const SITE_CONFIG = {
  name: "AD.",
  fullName: "Ayush Devani",
  title: "Ayush Devani | Software Engineer — AI & Full-Stack",
  subtitle: "Software Engineer | AI & Full-Stack Development",
  description:
    "Computer Science undergraduate with internship experience in AI development and enterprise application development. Smart India Hackathon 2024 National Finalist (Top 5).",
  url: "https://ayushdevani.dev",
  email: "ayushdevani0018@gmail.com",
  phone: "+91-9427468554",
  location: "Vadodara, Gujarat, India",
  availabilityLabel: "AVAILABLE FOR ROLES 2026",
  copyright: "© 2026 AYUSH DEVANI. ENGINEERED FOR SCALE.",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/devani18",
  github: "https://github.com/AYUSHDEVANI",
  email: "mailto:ayushdevani0018@gmail.com",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
];

export const TRUST_BAR_ITEMS = [
  { label: "MICROSOFT_PARTNER" },
  { label: "PUREZZA_TECH" },
  { label: "SIH_2024_TOP_5" },
  { label: "GSFC_UNIVERSITY" },
] as const;
