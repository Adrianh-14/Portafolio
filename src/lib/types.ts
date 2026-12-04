export type Socials = Partial<Record<'github' | 'linkedin' | 'x' | 'instagram' | 'website', string>>;

export type Profile = {
  full_name: string;
  role: string;
  badge: string;
  hero_title: string;
  hero_highlight: string;
  bio: string;
  about: string;
  avatar_url: string | null;
  email: string;
  location: string;
  cv_url: string | null;
  socials: Socials;
  available: boolean;
  projects_title: string;
  projects_subtitle: string;
  stack_title: string;
  stack_subtitle: string;
  contact_title: string;
  contact_subtitle: string;
};

export type Project = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  images: string[];
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
};

export type TechLevel = 'domino' | 'aprendiendo';

export type Technology = {
  id?: string;
  slug: string;
  name: string;
  hex: string;
  svg_path: string | null;
  icon_url: string | null;
  level: TechLevel;
  visible: boolean;
  sort_order: number;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  technologies: Technology[];
};
