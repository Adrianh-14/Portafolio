// Genera src/lib/seed-data.json y supabase/seed.sql con el contenido inicial
// (perfil, los proyectos reales del portafolio original y las tecnologías).
// Uso: node scripts/generate-seed.mjs
import * as icons from 'simple-icons';
import { readFileSync, writeFileSync } from 'node:fs';

const profile = {
  full_name: 'Adrian Hendrix De Jesus',
  role: 'Software Engineer | Full-stack .NET + React | Estudiante ITLA',
  badge: 'Disponible para proyectos',
  hero_title: '',
  hero_highlight: '',
  bio: 'Software Engineer en formación en el ITLA. Construyo sistemas reales: e-commerce, nómina y reconocimiento facial. Un año de experiencia en el sector financiero.',
  about:
    'Actualmente curso mis últimas materias para graduarme del ITLA. Tengo un año de experiencia en el sector financiero y me interesa aprender en más áreas para llevar mi carrera al siguiente nivel.',
  photo_tag: "ITLA '26",
  highlight: '1 año en el sector financiero',
  whatsapp: '',
  whatsapp_message: 'Hola Adrian, quiero cotizar un proyecto.',
  avatar_url: null,
  email: 'adrien1138@gmail.com',
  location: 'Santo Domingo, RD',
  cv_url: null,
  socials: { github: 'https://github.com/Adrianh-14' },
  available: true,
  projects_title: 'Proyectos seleccionados',
  projects_subtitle: '',
  stack_title: 'Stack',
  stack_subtitle: '',
  contact_title: '¿Tienes un proyecto? Hablemos.',
  contact_subtitle: 'Cuéntame qué necesitas, tu presupuesto y para cuándo, y te respondo con una propuesta.',
};

const projects = [
  {
    slug: 'misgustos-shop',
    title: 'Mis Gustos Shop',
    summary: 'E-commerce SaaS de cosméticos, perfumes y electrodomésticos para el hogar.',
    description: 'E-commerce SaaS de cosméticos, perfumes y electrodomésticos para el hogar.',
    tags: ['E-commerce', 'SaaS'],
    images: ['/projects/misgustosshop.png'],
    live_url: null,
    repo_url: null,
    image_style: 'desktop',
    featured: true,
    published: true,
    sort_order: 0,
  },
  {
    slug: 'kamila-rrhh',
    title: 'KamilaRRHH',
    summary:
      'Sistema de gestión humana empresarial con nómina automatizada, ponche por reconocimiento facial y arquitectura en microservicios.',
    description:
      'Sistema de gestión humana empresarial con nómina automatizada, ponche por reconocimiento facial y arquitectura en microservicios.',
    tags: ['HR', '.NET', 'TS'],
    images: [
      '/projects/kamila-dashboard.jpeg',
      '/projects/kamila-payroll.jpeg',
      '/projects/kamila-facial-recognition.jpeg',
      '/projects/kamila-employees.jpeg',
      '/projects/kamila-login.jpeg',
    ],
    live_url: null,
    repo_url: null,
    image_style: 'mobile',
    featured: true,
    published: true,
    sort_order: 1,
  },
];

// Las del carrusel original + las usadas en los proyectos, con su categoría.
export const techSlugs = [
  ['react', 'domino', 'Frontend'],
  ['javascript', 'domino', 'Frontend'],
  ['typescript', 'domino', 'Frontend'],
  ['html5', 'domino', 'Frontend'],
  ['css', 'domino', 'Frontend'],
  ['nodedotjs', 'domino', 'Backend'],
  ['python', 'domino', 'Backend'],
  ['dotnet', 'domino', 'Backend'],
  ['firebase', 'domino', 'Datos'],
  ['github', 'domino', 'Herramientas'],
  ['linux', 'domino', 'Herramientas'],
  ['nextdotjs', 'aprendiendo', 'Frontend'],
  ['supabase', 'aprendiendo', 'Datos'],
  ['docker', 'aprendiendo', 'Herramientas'],
];

const all = Object.values(icons);
const technologies = techSlugs.map(([slug, level, category], i) => {
  const icon = all.find((x) => x.slug === slug);
  if (!icon) throw new Error(`Icono no encontrado: ${slug}`);
  return { slug, name: icon.title, hex: icon.hex, svg_path: icon.path, icon_url: null, level, category, visible: true, sort_order: i };
});

writeFileSync(
  new URL('../src/lib/seed-data.json', import.meta.url),
  JSON.stringify({ profile, projects, technologies }, null, 2) + '\n',
);

const q = (v) =>
  v === null || v === undefined
    ? 'null'
    : typeof v === 'boolean' || typeof v === 'number'
      ? String(v)
      : Array.isArray(v)
        ? `array[${v.map(q).join(', ')}]::text[]`
        : typeof v === 'object'
          ? `${q(JSON.stringify(v))}::jsonb`
          : `'${String(v).replaceAll("'", "''")}'`;

const insert = (table, row, conflict) => {
  const cols = Object.keys(row);
  return `insert into public.${table} (${cols.join(', ')})\nvalues (${cols.map((c) => q(row[c])).join(', ')})\non conflict (${conflict}) do nothing;\n`;
};

let sql = `-- Contenido inicial del portafolio (generado por scripts/generate-seed.mjs).\n-- Ejecútalo en Supabase > SQL Editor DESPUÉS de schema.sql.\n-- No sobrescribe nada que ya exista.\n\n`;
sql += insert('profile', { id: 1, ...profile }, 'id') + '\n';
for (const p of projects) sql += insert('projects', p, 'slug') + '\n';
for (const t of technologies) sql += insert('technologies', t, 'slug') + '\n';
writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql);

// Para quien ya corrió el seed anterior: pone la categoría a las tecnologías que ya existen.
let migration = `-- Rediseño: ejecútalo en Supabase > SQL Editor si ya habías corrido schema.sql y seed.sql antes.\n-- (Si es una instalación nueva, basta con schema.sql + seed.sql.)\n\n`;
migration += readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8')
  .split('\n')
  .filter((l) => l.startsWith('alter table') || l.startsWith('  check ('))
  .join('\n') + '\n\n';
for (const t of technologies) {
  migration += `update public.technologies set category = ${q(t.category)} where slug = ${q(t.slug)};\n`;
}
migration += `\nupdate public.projects set image_style = 'mobile' where slug = 'kamila-rrhh';\n`;
migration += `update public.profile set photo_tag = ${q(profile.photo_tag)}, highlight = ${q(profile.highlight)} where id = 1 and highlight = '';\n\n`;
for (const t of technologies.filter((t) => t.level === 'aprendiendo')) migration += insert('technologies', t, 'slug') + '\n';
writeFileSync(new URL('../supabase/rediseno.sql', import.meta.url), migration);
console.log('OK: seed-data.json, seed.sql y rediseno.sql generados');
