# Señal Limpia

[![Astro 7](https://img.shields.io/badge/Astro-7.5-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Live-00F0FF?logo=github&logoColor=white)](https://espfrant.github.io/senal-limpia/)
[![Zero Trackers](https://img.shields.io/badge/Privacidad-0_Trackers-9EFF60)](https://espfrant.github.io/senal-limpia/rss.xml)

Boletín web estático de actualización semanal en español sobre **minimalismo digital y privacidad práctica**, publicado en **GitHub Pages** con estética **Neo-Tokyo Night Cyberpunk** (modo oscuro y modo claro).

**Web en producción:** [https://espfrant.github.io/senal-limpia/](https://espfrant.github.io/senal-limpia/) · [Feed RSS](https://espfrant.github.io/senal-limpia/rss.xml)

---

## Tabla de contenidos

- [🎯 Resumen ejecutivo](#-resumen-ejecutivo)
- [🏗️ Arquitectura y flujo semanal](#️-arquitectura-y-flujo-semanal)
- [🛠️ Stack técnico y decisiones](#️-stack-técnico-y-decisiones)
- [📂 Estructura del proyecto y rutas](#-estructura-del-proyecto-y-rutas)
- [🚀 Desarrollo local](#-desarrollo-local)
- [🧪 Pruebas y automatización CI/CD](#-pruebas-y-automatización-cicd)

---

## 🎯 Resumen ejecutivo

La mayoría de portales sobre tecnología y privacidad dependen de servidores dinámicos, analíticas invasivas o redes sociales para distribuir contenido. **Señal Limpia** resuelve esa contradicción ofreciendo un medio web que cambia cada semana sin base de datos, sin backend ni rastreadores en el navegador.

### Pilares del producto

| Pilar | Qué aporta | Cómo funciona |
| --- | --- | --- |
| **Edición semanal viva** | Portada distinta cada lunes sin mantenimiento manual | Rotación determinista por semana ISO (`YYYY-Www`) + cron CI |
| **Radar de actualidad** | Noticias recientes en `ES` y `EN` desde fuentes fiables | Ingesta RSS/Atom en build time con sanitización de URLs |
| **Catálogo práctico** | Apps auditables, guías breves, lecturas y retos de 7 días | Content Collections tipadas con validación Zod |
| **Privacidad por diseño** | 0 KB de trackers, 0 peticiones a Google Fonts, `no-referrer` | Fuentes autoalojadas (`@fontsource-variable`) y HTML estático |

### Competencias técnicas demostradas

| Área | Implementación concreta |
| --- | --- |
| **Frontend & Estática moderna** | Astro 7 (`astro/loaders`, `astro/zod`), 0 KB de runtime JS de frameworks, filtros ligeros en JS vanilla |
| **Sistema de diseño y theming** | Tailwind CSS v4 (`@tailwindcss/vite`) con tokens RGB dinámicos y modo oscuro/claro sin FOUC |
| **Ingeniería de datos y resiliencia** | Parser RSS/Atom con `fast-xml-parser`, sanitización estricta `http/https` y fallback ante caídas de red |
| **CI/CD y publicación continua** | Workflow semanal en GitHub Actions (`schedule` + `push`) con tests previos y deploy directo a GitHub Pages |
| **Testing sin bloat** | Suite unitaria con `node --test` nativo de Node para lógica ISO y parseo XML |

---

## 🏗️ Arquitectura y flujo semanal

<p align="center">
  <img src="docs/assets/architecture.svg" alt="Arquitectura semanal de Señal Limpia y pipeline de despliegue en GitHub Pages" width="100%" />
</p>

1. **Captura semanal de noticias (`scripts/update-weekly.ts`):** consulta en paralelo 8 fuentes RSS/Atom (`EFF Deeplinks`, `Privacy Guides`, `Proton Blog`, `Tor Project`, `Mullvad Blog`, `Derechos Digitales`, `Una al Día` y `Genbeta Privacidad`) con timeout de 10 s. Si una fuente falla, se omite sin abortar; si todas fallan, conserva el snapshot previo.
2. **Rotación determinista (`src/lib/weekly.ts`):** calcula la semana ISO y un índice monotónico continuo entre años para rotar cada lunes la app destacada, la guía práctica, la lectura recomendada y el reto semanal.
3. **Generación estática y despliegue:** valida colecciones con Zod, ejecuta pruebas unitarias, compila el sitio estático y publica en GitHub Pages.

---

## 🛠️ Stack técnico y decisiones

| Capa | Tecnología (2026) | Justificación |
| --- | --- | --- |
| Framework | **Astro 7.5** + TypeScript | Generación estática pura, Content Collections tipadas y soporte nativo de subpath `/senal-limpia` |
| Estilos | **Tailwind CSS v4** (`@tailwindcss/vite`) | Tokens RGB semánticos (`Neo-Tokyo Night` oscuro/claro) con opacidad dinámica en runtime |
| Tipografía | **Oxanium**, **Space Grotesk**, **JetBrains Mono** | Empaquetadas con `@fontsource-variable` dentro del propio build (cero CDN externos) |
| Feeds | **fast-xml-parser** + `@astrojs/rss` + `@astrojs/sitemap` | Parseo seguro en CI y feed RSS propio para lectores cronológicos |
| Tests | **Node Test Runner** (`node --test`) | Validación directa de módulos TypeScript sin dependencias de test pesadas |

---

## 📂 Estructura del proyecto y rutas

```text
senal-limpia/
├── .github/workflows/weekly-deploy.yml   # Cron semanal (Lun 07:00 UTC) + deploy Pages
├── docs/assets/architecture.svg          # Diagrama técnico de arquitectura
├── scripts/update-weekly.ts              # Agregador RSS/Atom tolerante a fallos
├── src/
│   ├── components/                       # HUD cards (App, Guide, Reading, News, Challenge)
│   ├── content/guias/*.md                # 8 guías prácticas paso a paso
│   ├── data/                             # apps.json, lecturas.json, recomendaciones.json, weekly-news.json
│   ├── layouts/BaseLayout.astro          # Header HUD, script anti-FOUC y footer
│   ├── lib/                              # weekly.ts, rss-parser.ts, url.ts
│   ├── pages/                            # Rutas estáticas + rss.xml.ts
│   └── styles/global.css                 # Tokens Neo-Tokyo Night + utilidades cyberpunk
└── tests/                                # Pruebas unitarias (weekly + rss-parser)
```

| Ruta | Contenido |
| --- | --- |
| `/` | Edición semanal activa, telemetría, reto de 7 días, trío destacado y avance del radar RSS |
| `/noticias/` | Radar completo filtrable por idioma (`ES` / `EN`) y fuente |
| `/apps/` | Directorio de 18 herramientas filtrable por categoría, plataforma y app comercial reemplazada |
| `/guias/` | Manuales breves de 5–15 min filtrables por nivel (`Básico` / `Intermedio`) |
| `/lecturas/` | Biblioteca de 12 libros, ensayos, manifiestos e investigaciones filtrables por formato, tema e idioma |
| `/recomendaciones/` | Archivo de recursos y retos semanales |
| [Feed RSS](https://espfrant.github.io/senal-limpia/rss.xml) | Suscripción RSS propia con la edición de la semana y todas las guías |

---

## 🚀 Desarrollo local

Requisitos: **Node.js >= 22.23** (probado en Node 26) y **pnpm >= 10**.

```bash
pnpm install
pnpm test
pnpm run update-weekly
pnpm dev
```

Para compilar y previsualizar localmente la salida exacta de producción bajo `/senal-limpia/`:

```bash
pnpm build
pnpm preview --host 127.0.0.1 --port 4321
```

---

## 🧪 Pruebas y automatización CI/CD

- **Pruebas unitarias (`pnpm test`):** cubren cálculo de semana ISO y cambio de año, selección cíclica determinista, fechas relativas en español, sanitización de esquemas URL (`javascript:` / `data:` bloqueados), limpieza HTML y deduplicación RSS/Atom.
- **Pipeline semanal ([weekly-deploy.yml](.github/workflows/weekly-deploy.yml)):**
  - Disparo automático cada lunes a las `07:00 UTC` (`schedule`), en `push` a `main` y bajo demanda (`workflow_dispatch`).
  - Ejecuta `pnpm test` -> `pnpm run update-weekly` -> commit automático `[skip ci]` en `main` si hay noticias nuevas -> `pnpm build` -> `actions/deploy-pages@v5`.
