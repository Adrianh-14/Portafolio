// Genera src/lib/seed-data.json y supabase/seed.sql con el contenido inicial
// (perfil, los proyectos reales del portafolio original y las tecnologías).
// Uso: node scripts/generate-seed.mjs
import * as icons from 'simple-icons';
import { writeFileSync } from 'node:fs';

const profile = {
  full_name: 'Adrian Hendrix De Jesus',
  role: 'Software Engineer',
  badge: 'Disponible para proyectos',
  hero_title: 'Creando el',
  hero_highlight: 'Futuro del Software',
  bio: 'Joven estudiante del ITLA apasionado por la tecnología y el desarrollo continuo, buscando siempre la solución a problemas complejos.',
  about:
    'Actualmente curso mis últimas materias para graduarme del ITLA. Tengo un año de experiencia en el sector financiero y me interesa aprender en más áreas para llevar mi carrera al siguiente nivel.',
  avatar_url: null,
  email: 'adrien1138@gmail.com',
  location: 'República Dominicana',
  cv_url: null,
  socials: { github: 'https://github.com/Adrianh-14' },
  available: true,
  projects_title: 'Proyectos',
  projects_subtitle: 'Una selección de mis trabajos más impactantes.',
  stack_title: 'Tech Stack',
  stack_subtitle: 'Herramientas que domino y las que estoy aprendiendo ahora mismo.',
  contact_title: '¿Tienes un proyecto?',
  contact_subtitle: 'Hagámoslo realidad juntos.',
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
    featured: true,
    published: true,
    sort_order: 1,
  },
];

// Las del carrusel original + las usadas en los proyectos.
const techSlugs = [
  ['react', 'domino'],
  ['nodedotjs', 'domino'],
  ['python', 'domino'],
  ['javascript', 'domino'],
  ['typescript', 'domino'],
  ['html5', 'domino'],
  ['css', 'domino'],
  ['dotnet', 'domino'],
  ['github', 'domino'],
  ['firebase', 'domino'],
  ['linux', 'domino'],
];

const all = Object.values(icons);
const technologies = techSlugs.map(([slug, level], i) => {
  const icon = all.find((x) => x.slug === slug);
  if (!icon) throw new Error(`Icono no encontrado: ${slug}`);
  return { slug, name: icon.title, hex: icon.hex, svg_path: icon.path, icon_url: null, level, visible: true, sort_order: i };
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
console.log('OK: seed-data.json y seed.sql generados');
