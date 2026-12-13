# Señal Limpia

Sitio estático semanal en español sobre **minimalismo digital y privacidad práctica**, publicado en GitHub Pages con estética **Neo-Tokyo Night Cyberpunk** (tema oscuro y claro).

## Qué incluye

- **Edición semanal (`/`):** rotación automática cada semana ISO (`YYYY-Www`) del reto de 7 días, una app destacada, una guía práctica y una lectura/recurso.
- **Radar de noticias (`/noticias/`):** agregador cronológico semanal desde fuentes RSS/Atom de privacidad y derechos digitales (`ES` y `EN`), filtrable por idioma y fuente.
- **Directorio de apps (`/apps/`):** catálogo curado de herramientas abiertas y privadas filtrable por categoría, plataforma y servicio comercial que reemplazan.
- **Guías prácticas (`/guias/`):** tutoriales breves en Markdown sobre DNS privado, contraseñas, alias de correo, notificaciones y sincronización local.
- **Recomendaciones y feed (`/recomendaciones/`, `/rss.xml`):** biblioteca de recursos con reto semanal y feed RSS propio.

## Stack

- **Astro 7** + TypeScript (`astro/loaders` y `astro/zod`)
- **Tailwind CSS v4** (`@tailwindcss/vite`) con variables CSS RGB semánticas (**Neo-Tokyo Night Cyberpunk** oscuro y claro)
- **Oxanium**, **Space Grotesk** y **JetBrains Mono** autoalojadas (`@fontsource-variable`)
- **fast-xml-parser**, `@astrojs/rss`, `@astrojs/sitemap`
- **GitHub Actions** (`cron: '0 7 * * 1'`) para refrescar `src/data/weekly-news.json` y desplegar en GitHub Pages

## Desarrollo local

```bash
pnpm install
pnpm test
pnpm run update-weekly
pnpm dev
```

Para probar la compilación exacta de producción y previsualizar bajo `/senal-limpia/`:

```bash
pnpm build
pnpm preview --host 127.0.0.1 --port 4321
```
