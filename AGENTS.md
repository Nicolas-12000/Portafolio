<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Reglas del proyecto

Portafolio personal de Nicolás García. Next.js (App Router) + TypeScript estricto + Tailwind v4 + pnpm.

## Fuentes de verdad

- **Visual:** [`DESIGN.md`](DESIGN.md). Si algo no está ahí, se propone y se agrega a `DESIGN.md` antes de usarlo.
- **Alcance y fases:** `plan.md` (local, no versionado). Si no existe, las reglas de abajo bastan.
- Ante conflicto, `DESIGN.md` manda en lo visual y este archivo en lo técnico.

## Arquitectura (dependencias en una sola dirección)

```
content/ · messages/      → datos (MDX, JSON, TS)
src/lib/                  → lógica pura: lectura de contenido, SEO, i18n (sin JSX, testeable sin I/O)
src/components/ui/        → piezas atómicas sin conocimiento del dominio (Button, Tag, Kbd…)
src/components/<área>/    → secciones que componen ui/ (layout, home, case, art, fx)
src/app/                  → rutas: solo leen de lib/ y componen componentes
```

- `app/` → `components/` → `lib/` → datos. Nunca al revés (un componente `ui/` no importa de `home/`).
- Un componente por archivo, nombre en PascalCase igual al archivo.
- Agregar un caso de estudio = agregar archivos en `content/cases/`. Si exige tocar un componente, el diseño está mal.

## Reglas

- **Tokens siempre:** ningún color, tamaño, radio o sombra suelto. Solo clases que mapean a tokens de `DESIGN.md` (`bg-bg`, `text-fg-2`, `border-line`, `rounded-lg`…). Nada de `#hex` ni `[valor]` arbitrario salvo que el valor esté definido en `DESIGN.md`.
- **Server Components por defecto.** `'use client'` solo en: interruptor de tema, selector de idioma, paleta ⌘K, carrusel, Text Pressure, scroll-spy del header (home), revelado al hacer scroll, botón copiar, frase del pie (cambia en los casos), índice del caso, nombre gigante del pie, script anti-parpadeo del tema. Cada uno en su propio archivo y lo más pequeño posible.
- **Todo estático (SSG).** Sin fetch en el cliente ni APIs que solo existan en un servidor; el sitio debe poder exportarse con `output: 'export'`.
- **Textos:** nada de texto visible duro en componentes; sale de `messages/*.json` o `content/`.
- **Movimiento:** solo `transform` y `opacity`, solo los efectos del catálogo de `DESIGN.md` §7, siempre respetando `prefers-reduced-motion`.
- **Accesibilidad:** un `h1` por página, foco visible, botones de ícono con `aria-label`, áreas táctiles ≥ 44 px.
- **Dependencias:** ninguna nueva sin justificarla en el commit/PR. Antes de usar una API, leer su documentación actual (Next: `node_modules/next/dist/docs/`).
- **Prohibidos de diseño:** ver `DESIGN.md` §12.

## Flujo

- Una fase o cambio coherente por commit; mensajes en español, imperativo (`Agrega…`, `Corrige…`).
- Antes de cada commit: `pnpm check` (lint, formato, tipos, build) en verde.
- Commits sin co-autores de IA.
- Revisar cada componente nuevo en tema claro y oscuro, y en 390 / 768 / 1024 / 1440 px.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
