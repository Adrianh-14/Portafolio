# Portafolio de Adrian Hendrix De Jesus

Portafolio dinámico hecho con **Next.js 16**, **Supabase** (datos y login del admin) y **Vercel Blob** (imágenes), desplegado en **Vercel**.

- Sitio público (diseño "bento editorial"): fondo estilo editor de código donde se va escribiendo un HTML con tus datos mientras bajas, hero en tarjetas con tu foto, banda de logos, stack filtrable por categoría (Frontend, Backend, Datos, Herramientas), proyectos como casos (capturas de escritorio o de móvil) con página de detalle, y formulario de solicitud (tipo de proyecto, presupuesto, plazo, prioridad) con confeti al enviar. Animaciones con [Motion](https://motion.dev). Totalmente responsive.
- Panel en `/admin`: perfil y foto, textos de cada sección, redes, CV, proyectos (imágenes, links, tags, orden, publicar/ocultar), catálogo de más de 3.000 tecnologías de [Simple Icons](https://simpleicons.org) y bandeja de **Solicitudes** donde llega todo lo que envían desde el formulario.

Los cambios del admin aparecen en el sitio al guardar, sin redeploy.

## Puesta en marcha (una sola vez)

1. **Supabase**: en Vercel, *Storage → Supabase*, crea la base y conéctala al proyecto. Eso agrega `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.
2. **Tablas**: en Supabase → *SQL Editor*, ejecuta [`supabase/schema.sql`](supabase/schema.sql) y luego [`supabase/seed.sql`](supabase/seed.sql). El seed carga tu perfil, tus proyectos (Mis Gustos Shop y KamilaRRHH) y tus tecnologías actuales.
   - ¿Ya habías corrido `schema.sql` y `seed.sql` antes del rediseño? Ejecuta solo [`supabase/rediseno.sql`](supabase/rediseno.sql): agrega las columnas nuevas (categoría del stack, campos del formulario, tipo de capturas) sin borrar nada.
3. **Tu usuario admin**: en Supabase → *Authentication → Users → Add user*, crea tu correo y contraseña (marca *Auto confirm*). En *Authentication → Sign In / Providers* desactiva *Allow new users to sign up*.
4. **Vercel Blob**: en Vercel, *Storage → Create → Blob* con acceso **público**, conéctalo al proyecto. Vercel agrega `BLOB_STORE_ID` y `BLOB_WEBHOOK_PUBLIC_KEY` (o `BLOB_READ_WRITE_TOKEN` en stores antiguos); el código funciona con cualquiera de las dos formas.
5. **ADMIN_EMAIL**: en Vercel → *Settings → Environment Variables*, agrega `ADMIN_EMAIL` con el correo del paso 3.
6. Redeploy. Entra a `https://tu-dominio/admin`.

## Desarrollo local

```bash
pnpm install
vercel env pull .env.local   # o copia .env.example a .env.local y llénalo
pnpm dev
```

Sin variables de Supabase el sitio muestra el contenido inicial de `src/lib/seed-data.json` (el admin queda deshabilitado).

## Estructura

```
src/app/page.tsx                 Página principal
src/app/proyectos/[slug]         Detalle de proyecto con galería
src/app/admin/login              Login (Supabase Auth)
src/app/admin/(panel)/...        Panel: perfil, proyectos, tecnologías, mensajes
src/app/admin/actions.ts         Server Actions (validan admin y escriben con service role)
src/app/api/upload/route.ts      Token para subir imágenes a Vercel Blob desde el navegador
src/lib/data.ts                  Lectura pública cacheada (se invalida al guardar)
src/proxy.ts                     Protege /admin y refresca la sesión
supabase/schema.sql, seed.sql    Esquema, políticas RLS y contenido inicial
supabase/rediseno.sql            Migración del rediseño para bases ya creadas
scripts/generate-seed.mjs        Regenera seed.sql y seed-data.json
```

## Seguridad

- RLS activado: el público solo puede **leer** perfil, proyectos publicados y tecnologías visibles.
- Toda escritura pasa por Server Actions que verifican la sesión de Supabase y que el correo sea `ADMIN_EMAIL`.
- Las subidas a Blob solo se autorizan a un admin con sesión, con tipos de archivo y tamaño limitados (10 MB).
