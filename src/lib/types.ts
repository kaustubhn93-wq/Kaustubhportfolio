export type SocialPlatform = "github" | "linkedin" | "x" | "email" | "phone";

export type IconName =
  | "code"
  | "database"
  | "plug"
  | "wrench"
  | "sparkles"
  | "layers"
  | "briefcase"
  | "graduation"
  | "bank"
  | "heart"
  | "users"
  | "school"
  | "layout"
  | "cable";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  /** Phrases cycled in the hero headline. */
  rotatingRoles: string[];
  tagline: string;
  description: string;
  location: string;
  email: string;
  phone?: string;
  /** Absolute production URL, used for metadata, sitemap and robots. */
  url: string;
  /** Path (in /public) or URL to your resume. Set to undefined to hide the button. */
  resumeUrl?: string;
  /** Path (in /public) or URL to a profile photo. Initials are shown when omitted. */
  avatar?: string;
  availableForWork: boolean;
  copyrightYear: number;
  socials: SocialLink[];
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface About {
  heading: string;
  paragraphs: string[];
  highlights: { title: string; description: string; icon: IconName }[];
  strengths: string[];
  languages: { name: string; level: string }[];
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  /** Tailwind gradient classes for the icon tile. */
  gradient: string;
  skills: string[];
  note?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  tech: string[];
  integrations?: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location?: string;
}

export type ProjectArtName = "bank" | "matrimony" | "cable" | "school" | "hrms" | "admin";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  /** Longer write-up shown on the project detail page. */
  description: string[];
  category: string;
  icon: IconName;
  tags: string[];
  role?: string;
  client?: string;
  featured?: boolean;
  /** Optional cover image (in /public or remote). A gradient cover is used when omitted. */
  image?: string;
  /** Tailwind gradient classes for the generated cover. */
  gradient: string;
  /** Illustrated mock-up drawn on the gradient cover (see project-art.tsx). */
  art?: ProjectArtName;
  liveUrl?: string;
  repoUrl?: string;
  highlights: string[];
  modules?: string[];
}
