export const SOCIAL_KEYS = ['github', 'linkedin', 'instagram', 'facebook', 'tiktok', 'youtube', 'x', 'website'] as const;
export type Socials = Partial<Record<(typeof SOCIAL_KEYS)[number], string>>;

export type Profile = {
  full_name: string;
  role: string;
  badge: string;
  hero_title: string;
  hero_highlight: string;
  bio: string;
  about: string;
  /** Etiqueta pequeña sobre la foto (p. ej. "ITLA '26"). */
  photo_tag: string;
  /** Dato destacado en la tarjeta de color (p. ej. "1 año en el sector financiero"). */
  highlight: string;
  /** Número de WhatsApp para el botón de contacto (con código de país). */
  whatsapp: string;
  /** Mensaje que se escribe solo al abrir el chat. */
  whatsapp_message: string;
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
  /** Traducciones opcionales ({ en: { bio: '…' }, pt: { … } }). Columna de supabase/idiomas.sql. */
  translations?: TranslationMap | null;
};

export type TranslationMap = Partial<Record<'en' | 'pt', Partial<Record<string, string>>>>;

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
  /** Cómo se ven las capturas: de escritorio (ventana de navegador) o de móvil (teléfonos). */
  image_style: ImageStyle;
  featured: boolean;
  published: boolean;
  sort_order: number;
  translations?: TranslationMap | null;
};

export type ImageStyle = 'desktop' | 'mobile';

export type TechLevel = 'domino' | 'aprendiendo';

export const TECH_CATEGORIES = ['Frontend', 'Backend', 'Datos', 'Herramientas'] as const;
export type TechCategory = (typeof TECH_CATEGORIES)[number];

export type Technology = {
  id?: string;
  slug: string;
  name: string;
  hex: string;
  svg_path: string | null;
  icon_url: string | null;
  level: TechLevel;
  category: TechCategory;
  visible: boolean;
  sort_order: number;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  project_types: string[];
  budget: string;
  timeline: string;
  priority: string;
  read: boolean;
  created_at: string;
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  technologies: Technology[];
};
