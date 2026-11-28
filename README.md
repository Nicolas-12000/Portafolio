# ng. — Portafolio de Nicolás García Pasmiño

Desarrollador de software con foco en backend, nube y seguridad. Este es el código de mi sitio personal.

### 👉 [Ver el sitio en vivo](https://nicolas-garcia-pasmino.vercel.app)

---

## Qué encuentras ahí

- **Casos de estudio** de mis proyectos (PILO, Nítida, ECOS, PITAYA), contados desde el problema, las decisiones y el resultado.
- **Cómo trabajo**, mi método: primero entender el negocio y a la persona que usa el software, después el código, y la seguridad desde el primer commit hasta producción.
- **Contacto y CV**, listos para descargar.

## Decisiones que vale la pena mencionar

- **Contenido separado del código.** Los casos y textos viven en archivos MDX validados con esquemas, así que agregar un proyecto no toca los componentes.
- **Modo oscuro y claro** con paletas propias, no una inversión automática de colores.
- **Tipografía con intención.** Literata para titulares y lectura, Instrument Sans para la interfaz y JetBrains Mono para las etiquetas.
- **Accesible y rápido por defecto.** Contraste medido, navegación por teclado, respeto a `prefers-reduced-motion` y fuentes autoalojadas.
- **Bilingüe** (español e inglés) con rutas y metadatos por idioma.

## Stack

| Área               | Tecnología                                 |
| ------------------ | ------------------------------------------ |
| Framework          | Next.js (App Router) + TypeScript estricto |
| Estilos            | Tailwind CSS v4 con tokens de diseño       |
| Contenido          | MDX con Velite + Zod                       |
| i18n               | next-intl                                  |
| Temas              | next-themes                                |
| Animación          | Motion                                     |
| Paleta de comandos | cmdk                                       |
| Gestor de paquetes | pnpm                                       |
| Despliegue         | Vercel                                     |
| CI                 | GitHub Actions                             |

## Correrlo en local

Requisitos: Node 20 o superior y pnpm (`corepack enable`).

```bash
git clone https://github.com/Nicolas-12000/Portafolio.git
cd Portafolio
pnpm install
pnpm dev
```

Abre <http://localhost:3000>.

| Comando          | Qué hace                        |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Servidor de desarrollo          |
| `pnpm build`     | Build de producción             |
| `pnpm start`     | Sirve el build                  |
| `pnpm lint`      | Revisa el código con ESLint     |
| `pnpm typecheck` | Revisa los tipos con TypeScript |

## Calidad

Cada push y pull request pasa por GitHub Actions (lint, tipos y build). El despliegue lo hace Vercel desde `main`, con una vista previa por cada rama.

## Licencia

- **Código:** MIT, puedes tomarlo como referencia o inspiración.
- **Textos, imágenes, logo y marca "ng.":** © Nicolás García Pasmiño. Todos los derechos reservados.

## Contacto

- LinkedIn: [nicolas-garcia-pasmino](https://www.linkedin.com/in/nicolas-garcia-pasmino/)
