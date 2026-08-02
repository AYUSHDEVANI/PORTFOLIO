// ─── Project Types ────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  stat?: string;
  techStack: string[];
  variant: "hero" | "split" | "dark-full" | "editorial";
  image?: string;
  github?: string;
  live?: string;
}

// ─── Experience Types ─────────────────────────────────────────────────────────
export interface Experience {
  year: string;
  isCurrent?: boolean;
  company: string;
  companyInitials: string;
  companyColor: string;
  role: string;
  roleColor?: string;
  description: string;
  tags: string[];
}

// ─── Skill Types ──────────────────────────────────────────────────────────────
export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface SkillCluster {
  id: string;
  title: string;
  badge?: string;
  skills: Skill[];
  variant: "main" | "dark" | "emerald" | "plain";
  icon?: string;
  description?: string;
}

// ─── Nav Types ────────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

// ─── Contact Form Types ───────────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export type FormStatus = "idle" | "loading" | "success" | "error";

// ─── Architecture Node Types ──────────────────────────────────────────────────
export interface ArchNode {
  id: string;
  label: string;
  x: string;
  y?: string;
  variant?: "default" | "primary" | "secondary" | "glass" | "emerald";
}
