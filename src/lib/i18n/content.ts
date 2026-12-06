import type { Portfolio, Profile, Project, TranslationMap } from '@/lib/types';
import type { Locale } from './config';

/** Campos del perfil que se pueden traducir desde el admin. */
export const PROFILE_I18N_FIELDS = [
  'role',
  'badge',
  'bio',
  'photo_tag',
  'highlight',
  'location',
  'whatsapp_message',
  'stack_title',
  'stack_subtitle',
  'projects_title',
  'projects_subtitle',
  'contact_title',
  'contact_subtitle',
] as const satisfies readonly (keyof Profile)[];

/** Campos de un proyecto que se pueden traducir desde el admin. */
export const PROJECT_I18N_FIELDS = ['title', 'summary', 'description'] as const satisfies readonly (keyof Project)[];

/**
 * Traducciones de los textos iniciales. Si en el admin no hay traducción para
 * un campo y el texto en español sigue igual que este, se usa esta versión.
 */
const KNOWN: Record<string, Partial<Record<Exclude<Locale, 'es'>, string>>> = {
  'Software Engineer | Full-stack .NET + React | Estudiante ITLA': {
    en: 'Software Engineer | Full-stack .NET + React | ITLA student',
    pt: 'Software Engineer | Full-stack .NET + React | Estudante do ITLA',
  },
  'Disponible para proyectos': { en: 'Available for projects', pt: 'Disponível para projetos' },
  'Software Engineer en formación en el ITLA. Construyo sistemas reales: e-commerce, nómina y reconocimiento facial. Un año de experiencia en el sector financiero.':
    {
      en: 'Software engineer finishing my degree at ITLA. I build real systems: e-commerce, payroll and facial recognition. One year of experience in the financial sector.',
      pt: 'Engenheiro de software em formação no ITLA. Construo sistemas reais: e-commerce, folha de pagamento e reconhecimento facial. Um ano de experiência no setor financeiro.',
    },
  '1 año en el sector financiero': { en: '1 year in the financial sector', pt: '1 ano no setor financeiro' },
  'Hola Adrian, quiero cotizar un proyecto.': { en: 'Hi Adrian, I would like a quote for a project.', pt: 'Olá Adrian, quero um orçamento para um projeto.' },
  'Proyectos seleccionados': { en: 'Selected projects', pt: 'Projetos selecionados' },
  '¿Tienes un proyecto? Hablemos.': { en: "Have a project? Let's talk.", pt: 'Tem um projeto? Vamos conversar.' },
  'Cuéntame qué necesitas, tu presupuesto y para cuándo, y te respondo con una propuesta.': {
    en: "Tell me what you need, your budget and your timeline, and I'll reply with a proposal.",
    pt: 'Conte o que você precisa, seu orçamento e prazo, e eu respondo com uma proposta.',
  },
  'Higüey, La Altagracia, RD': { en: 'Higüey, La Altagracia, Dominican Republic', pt: 'Higüey, La Altagracia, República Dominicana' },
  'Santo Domingo, RD': { en: 'Santo Domingo, Dominican Republic', pt: 'Santo Domingo, República Dominicana' },
  'E-commerce SaaS de cosméticos, perfumes y electrodomésticos para el hogar.': {
    en: 'E-commerce SaaS for cosmetics, perfumes and home appliances.',
    pt: 'E-commerce SaaS de cosméticos, perfumes e eletrodomésticos para o lar.',
  },
  'Sistema de gestión humana empresarial con nómina automatizada, ponche por reconocimiento facial y arquitectura en microservicios.': {
    en: 'Enterprise HR management system with automated payroll, facial-recognition time tracking and a microservices architecture.',
    pt: 'Sistema empresarial de gestão de pessoas com folha de pagamento automatizada, ponto por reconhecimento facial e arquitetura de microsserviços.',
  },
};

function pick<T extends { translations?: TranslationMap | null }, K extends keyof T & string>(item: T, fields: readonly K[], lang: Locale): T {
  if (lang === 'es') return item;
  const own: Partial<Record<string, string>> = item.translations?.[lang] ?? {};
  const out = { ...item };
  for (const f of fields) {
    const es = item[f];
    if (typeof es !== 'string') continue;
    const value = own[f]?.trim() || KNOWN[es]?.[lang];
    if (value) (out as Record<string, unknown>)[f] = value;
  }
  return out;
}

export const localizeProfile = (p: Profile, lang: Locale) => pick(p, PROFILE_I18N_FIELDS, lang);
export const localizeProject = (p: Project, lang: Locale) => pick(p, PROJECT_I18N_FIELDS, lang);

export const localizePortfolio = (portfolio: Portfolio, lang: Locale): Portfolio => ({
  ...portfolio,
  profile: localizeProfile(portfolio.profile, lang),
  projects: portfolio.projects.map((p) => localizeProject(p, lang)),
});
