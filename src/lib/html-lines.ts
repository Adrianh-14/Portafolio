import type { Portfolio } from './types';

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/**
 * El HTML "de mentira" que se escribe en el fondo mientras bajas.
 * Se arma con tus datos reales, así siempre coincide con lo que se ve en la página.
 */
export function buildHtmlLines({ profile, projects, technologies }: Portfolio, lang = 'es'): string[] {
  const role = profile.role.split('|')[0]?.trim() ?? '';
  const bio = wrap(profile.bio, 46);
  const L: string[] = [
    '<!DOCTYPE html>',
    `<html lang="${lang}">`,
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    `  <title>${esc(profile.full_name)} · ${esc(role)}</title>`,
    '  <link rel="stylesheet" href="styles.css">',
    '</head>',
    '<body>',
    '  <!-- navegación -->',
    '  <nav class="nav">',
    `    <a href="#inicio" class="logo">${esc(initials(profile.full_name))}</a>`,
    '    <ul>',
    '      <li><a href="#stack">Stack</a></li>',
    '      <li><a href="#proyectos">Proyectos</a></li>',
    '      <li><a href="#contacto">Contacto</a></li>',
    '    </ul>',
    '  </nav>',
    '',
    '  <main>',
    '    <!-- 01 · inicio -->',
    '    <section id="inicio" class="hero">',
    `      <span class="badge">${esc(profile.badge)}</span>`,
    `      <h1>${esc(profile.full_name)}</h1>`,
    ...bio.map((l) => `      <p>${esc(l)}</p>`),
    '      <a href="#proyectos" class="btn">Ver proyectos</a>',
    '    </section>',
    '',
    '    <!-- 02 · stack -->',
    '    <section id="stack">',
    `      <h2>${esc(profile.stack_title)}</h2>`,
    '      <ul class="tech">',
    ...technologies.map(
      (t) => `        <li data-cat="${t.category.toLowerCase()}"${t.level === 'aprendiendo' ? ' class="aprendiendo"' : ''}>${esc(t.name)}</li>`,
    ),
    '      </ul>',
    '    </section>',
    '',
    '    <!-- 03 · proyectos -->',
    '    <section id="proyectos">',
    `      <h2>${esc(profile.projects_title)}</h2>`,
  ];
  for (const p of projects) {
    L.push(
      `      <article class="proyecto" id="${p.slug}">`,
      `        <h3>${esc(p.title)}</h3>`,
      ...wrap(p.summary, 50).map((l) => `        <p>${esc(l)}</p>`),
      '        <ul class="tags">',
      ...p.tags.map((t) => `          <li>${esc(t)}</li>`),
      '        </ul>',
      '      </article>',
    );
  }
  L.push(
    '    </section>',
    '',
    '    <!-- 04 · contacto -->',
    '    <section id="contacto">',
    `      <h2>${esc(profile.contact_title)}</h2>`,
    '      <form action="/api/contacto" method="post">',
    '        <input name="nombre" placeholder="Tu nombre" required>',
    '        <input name="correo" type="email" required>',
    '        <label><input type="checkbox"> Sitio web</label>',
    '        <label><input type="checkbox"> E-commerce</label>',
    '        <label><input type="checkbox"> Personalización</label>',
    '        <select name="presupuesto">…</select>',
    '        <select name="plazo">…</select>',
    '        <textarea name="proyecto"></textarea>',
    '        <button type="submit">Enviar solicitud</button>',
    '      </form>',
    '    </section>',
    '  </main>',
    '',
    '  <footer>',
    `    <p>© ${esc(profile.full_name)}</p>`,
    '  </footer>',
    '  <script src="main.js"></script>',
    '</body>',
    '</html>',
  );
  return L;
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function wrap(text: string, width: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line && (line + ' ' + word).length > width) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out;
}
