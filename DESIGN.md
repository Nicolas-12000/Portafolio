# DESIGN.md — Sistema visual del portafolio

> Fuente de verdad visual. La IA que construya el sitio **solo** usa lo que está aquí.
> Si falta algo, se propone y se agrega a este archivo antes de usarlo.
> Referencia viva: el lienzo "Portafolio: propuestas de primera impresión", página "Dirección final".

---

## 0. Idea en una línea

**Software que se mantiene en pie, incluso en su peor día.**
Todo el sistema transmite tres cosas: _seriedad_ (estructura limpia, serif editorial), _cercanía_ (neutros cálidos teñidos de rojo, primera persona) y _firma_ (rojo carmín usado con moderación).

Inspiración tomada, no copiada: estructura y textos largos/cortos de Linear · carrusel de Stripe · figuras técnicas de Raycast · portada de Resend · armonía de color de Josh Comeau · movimiento al hacer scroll de Maxime Heckel · tipografía gigante con metadatos de Tysha.

---

## 1. Principios

1. **Una idea por pantalla.** Cada sección tiene un foco claro.
2. **Sin huecos.** Cada encabezado de sección ocupa el ancho completo: título a la izquierda y texto o controles a la derecha (§5.2).
3. **El rojo es firma, no alarma.** Nunca se usa para errores. Poco y en lugares con intención.
4. **Nada caduca.** Ningún "nuevo", conteo ni fecha relativa en componentes.
5. **Tokens siempre.** Ningún color, tamaño, radio o sombra suelto en el código.
6. **Movimiento con propósito.** Si una animación no ayuda a entender o a orientarse, no va.
7. **No parecer plantilla.** Ver la lista de prohibidos (§12).

---

## 2. Color

### 2.1 Filosofía

- **Una sola familia:** fondos, bordes y textos llevan una pizca de rojo. Nada es negro ni blanco puro.
- **Claro y oscuro son iguales en espíritu:** misma temperatura, misma jerarquía, distinta luz. El claro no es "blanco y ya"; el oscuro no es el claro invertido.
- **Roles psicológicos:**
  - **Neutros teñidos** → comodidad y calidez sin parecer café.
  - **Carmín** → energía, decisión, firma. Usado poco.
  - **Vino** → madurez y elegancia; piezas grandes.
  - **Verde petróleo (calma)** → complementario del rojo: baja la tensión, significa "todo bien", se distingue aunque haya daltonismo.
- **Regla 60/30/10:** 60 % fondo y superficies, 30 % texto y bordes, 10 % acentos (carmín + vino + calma juntos).

### 2.2 Tokens semánticos

| Token           | Uso                                                      | Oscuro "vino nocturno" | Claro "papel rosado"   |
| --------------- | -------------------------------------------------------- | ---------------------- | ---------------------- |
| `--bg`          | Fondo de página                                          | `#110B0C`              | `#FBF4F2`              |
| `--surface`     | Tarjetas, bento, menús                                   | `#1A1113`              | `#FFFAF8`              |
| `--surface-2`   | Superficie elevada, hover, skeleton base                 | `#23171A`              | `#F4E7E5`              |
| `--line`        | Bordes y divisores                                       | `#34242A`              | `#EAD8D6`              |
| `--line-2`      | Bordes de botones secundarios, divisores fuertes         | `#46323A`              | `#DCC4C2`              |
| `--text`        | Texto principal, títulos                                 | `#F7EEEF`              | `#2A1418`              |
| `--text-2`      | Texto secundario, párrafos largos                        | `#C4B1B5`              | `#6A4F54`              |
| `--text-3`      | Metadatos, etiquetas mono                                | `#9F8A90`              | `#7D6268`              |
| `--accent`      | Firma: punto del nombre, flechas, marcas, foco, progreso | `#E8364F`              | `#B8122F`              |
| `--accent-soft` | Fondo de elementos marcados                              | `rgba(232,54,79,0.12)` | `rgba(184,18,47,0.07)` |
| `--deep`        | Vino: tarjetas grandes, piezas de color                  | `#4A0E1B`              | `#7A1428`              |
| `--paper`       | Tarjeta tono papel                                       | `#EFE3E1`              | `#FFFAF8`              |
| `--calm`        | Fondo verde petróleo                                     | `#1F3B3E`              | `#2F6F73`              |
| `--calm-ink`    | Texto/trazo sobre `--calm`                               | `#9FD3CD`              | `#D7ECEA`              |
| `--ok`          | Validaciones "✓"                                         | `#7FC4BE`              | `#2F6F73`              |
| `--ghost`       | Nombre gigante del pie (casi invisible)                  | `#1E1316`              | `#F2E4E2`              |
| `--focus`       | Anillo de foco                                           | `= --accent`           | `= --accent`           |

### 2.3 CSS (base para `globals.css`, Tailwind v4)

```css
@import "tailwindcss";

:root {
  --bg: #fbf4f2;
  --surface: #fffaf8;
  --surface-2: #f4e7e5;
  --line: #ead8d6;
  --line-2: #dcc4c2;
  --text: #2a1418;
  --text-2: #6a4f54;
  --text-3: #7d6268;
  --accent: #b8122f;
  --accent-soft: rgba(184, 18, 47, 0.07);
  --deep: #7a1428;
  --paper: #fffaf8;
  --calm: #2f6f73;
  --calm-ink: #d7ecea;
  --ok: #2f6f73;
  --ghost: #f2e4e2;
  color-scheme: light;
}
.dark {
  --bg: #110b0c;
  --surface: #1a1113;
  --surface-2: #23171a;
  --line: #34242a;
  --line-2: #46323a;
  --text: #f7eeef;
  --text-2: #c4b1b5;
  --text-3: #9f8a90;
  --accent: #e8364f;
  --accent-soft: rgba(232, 54, 79, 0.12);
  --deep: #4a0e1b;
  --paper: #efe3e1;
  --calm: #1f3b3e;
  --calm-ink: #9fd3cd;
  --ok: #7fc4be;
  --ghost: #1e1316;
  color-scheme: dark;
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-2: var(--surface-2);
  --color-line: var(--line);
  --color-line-2: var(--line-2);
  --color-fg: var(--text);
  --color-fg-2: var(--text-2);
  --color-fg-3: var(--text-3);
  --color-accent: var(--accent);
  --color-accent-soft: var(--accent-soft);
  --color-deep: var(--deep);
  --color-paper: var(--paper);
  --color-calm: var(--calm);
  --color-calm-ink: var(--calm-ink);
  --color-ok: var(--ok);
  --color-ghost: var(--ghost);

  --font-serif: var(--font-literata), Georgia, serif;
  --font-sans: var(--font-instrument), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;

  --radius-sm: 6px; /* botones, chips de código */
  --radius-md: 8px; /* botones grandes, inputs */
  --radius-lg: 12px; /* tarjetas, bento */
}

html {
  background: var(--bg);
  color: var(--text);
  scrollbar-color: var(--line-2) var(--bg);
}
* {
  scrollbar-width: thin;
  scrollbar-color: var(--line-2) transparent;
}
::selection {
  background: var(--accent);
  color: #fff;
}
:focus-visible {
  outline: 2px solid var(--focus, var(--accent));
  outline-offset: 3px;
  border-radius: 4px;
}
```

### 2.4 Contraste verificado (WCAG 2.2)

| Par                 | Oscuro  | Claro | Uso permitido                                            |
| ------------------- | ------- | ----- | -------------------------------------------------------- |
| `--text` / `--bg`   | 17.1    | 16.0  | Todo                                                     |
| `--text-2` / `--bg` | 9.6     | 6.8   | Párrafos                                                 |
| `--text-3` / `--bg` | 6.1     | 5.1   | Metadatos (≥ 11 px)                                      |
| `--accent` / `--bg` | 4.7     | 6.1   | Marcas, flechas, texto ≥ 16 px                           |
| `--ok` / `--bg`     | 9.8     | 5.3   | Validaciones                                             |
| Blanco / `--deep`   | 15.3    | 10.7  | Títulos en tarjetas vino                                 |
| Blanco / `--accent` | **4.1** | 6.6   | En oscuro **no** poner texto pequeño blanco sobre carmín |

### 2.5 Uso del rojo (dónde sí y dónde no)

**Sí:** punto final del nombre y de los títulos de sección · flecha del botón primario · línea corta de las etiquetas · capa "Negocio · qué necesitan" de FIG_01 · barra de progreso · anillo de foco · sello "DECIDE" · elemento destacado de un diagrama · selección de texto.
**No:** fondos de botones sobre fondo oscuro · párrafos · errores (los errores usan `--text` con ícono) · más de 3 apariciones visibles en una misma pantalla.

---

## 3. Tipografía

### 3.1 Familias

| Rol                       | Familia                                                                 | Carga                                                               | Notas                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Titulares y lectura larga | **Literata** (variable, ejes `wght` 300–700 y `opsz` 7–72, con cursiva) | `next/font/google`, `variable: '--font-literata'`, `axes: ['opsz']` | Una sola serif para titular y texto largo: por eso armoniza. `font-optical-sizing: auto`.               |
| Interfaz y textos cortos  | **Instrument Sans** (400–600)                                           | `next/font/google`, `--font-instrument`                             | Menús, botones, tarjetas, leyendas.                                                                     |
| Metadatos técnicos        | **JetBrains Mono** (400, 500)                                           | `next/font/google`, `--font-jetbrains`                              | Etiquetas, FIG_xx, años, atajos, código. Nunca para titulares.                                          |
| Opcional                  | **Zodiak** (Fontshare)                                                  | `next/font/local`                                                   | Solo si se quiere más carácter en el titular del hero. Si se usa, solo ahí. No sumar una tercera serif. |

Subconjuntos `latin` y `latin-ext` (tildes y ñ). `display: 'swap'`.

### 3.2 Escala

| Token       | Familia         | Tamaño                      | Peso    | Interlínea | Tracking           | Uso                                                              |
| ----------- | --------------- | --------------------------- | ------- | ---------- | ------------------ | ---------------------------------------------------------------- |
| `display`   | Literata        | `clamp(46px, 6vw, 82px)`    | 400     | 1.03       | -0.03em            | Titular del hero                                                 |
| `section`   | Literata        | `clamp(56px, 6.4vw, 96px)`  | 400     | 0.98       | -0.035em           | Títulos de sección                                               |
| `h3-serif`  | Literata        | 32px                        | 400     | 1.2        | -0.02em            | Pie, subtítulos de caso                                          |
| `closing`   | Literata        | `clamp(32px, 2.8vw, 40px)`  | 400     | 1.15       | -0.02em            | Frase de cierre del pie                                          |
| `lead`      | Literata        | `clamp(24px, 2vw, 30px)`    | 400     | 1.45       | 0                  | Texto a la derecha de los títulos                                |
| `prose`     | Literata        | 20–22px                     | 400     | 1.6        | 0                  | Párrafos largos, casos de estudio (máx. 68 caracteres por línea) |
| `body`      | Instrument Sans | 16–18px                     | 400     | 1.55–1.6   | 0                  | Interfaz, bajadas                                                |
| `ui-strong` | Instrument Sans | 15–17px                     | 600     | 1.4        | 0                  | Botones, títulos de bento                                        |
| `small`     | Instrument Sans | 14–15px                     | 400     | 1.45       | 0                  | Pies de tarjeta, navegación                                      |
| `label`     | JetBrains Mono  | 11–12px                     | 400–500 | 1.4        | 0.06em, MAYÚSCULAS | Etiquetas de sección, metadatos                                  |
| `code`      | JetBrains Mono  | 12–13px                     | 400     | 1.5        | 0                  | Mini interfaces, código                                          |
| `giant`     | Literata        | `clamp(120px, 21vw, 300px)` | 500     | 0.8        | -0.05em            | Nombre del pie (color `--ghost`)                                 |

**Énfasis:** cursiva de Literata (ej. "_incluso en su peor día._"), nunca negrita en titulares ni color rojo en frases.

---

## 4. Espaciado, rejilla y responsive

- **Base 4 px.** Escala: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 88, 104, 120, 128.
- **Contenedor:** `max-width: 1440px; margin-inline: auto; padding-inline: clamp(20px, 3.5vw, 48px)`. No usar contenedores de 1200 px con márgenes grandes: llenar la pantalla sin pegarse al borde.
- **Ritmo vertical:** 112 px entre secciones en escritorio (el hero no suma padding inferior); 72 px en móvil; 64–112 px antes del pie. Nunca más de 128 px.
- **Rejilla de encabezados:** `grid-template-columns: minmax(0,1.35fr) minmax(0,1fr); gap: 64px; align-items: end`.

| Punto de corte | Ancho     | Cambios                                                                                                                                                                                                       |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sm`           | < 640     | Una columna. Encabezados se apilan (texto derecho pasa debajo). Nav se reduce a nombre + ⌘K + menú. Carrusel muestra 1,15 tarjetas. Bento en una columna. Ocultar FIG_01 o mostrarla debajo del texto a 80 %. |
| `md`           | 640–1023  | Carrusel 2,2 tarjetas. Hero apilado. Bento en una columna.                                                                                                                                                    |
| `lg`           | 1024–1439 | Diseño completo; carrusel 3,2 tarjetas.                                                                                                                                                                       |
| `xl`           | ≥ 1440    | Carrusel 3,5 tarjetas (con 4 casos todo cabría y las flechas no harían nada).                                                                                                                                 |

Probar siempre en 390, 768, 1024, 1440 y 1920 px.

---

## 5. Componentes

### 5.1 Header

- Alto 68 px, borde inferior `--line`, fondo `--bg` (al hacer scroll: `--bg` al 85 % + `backdrop-filter: blur(10px)`; sticky).
- Izquierda: solo "Nicolás García" en Literata 19 px / 500 + punto `--accent` (sin wordmark ni ícono).
- Derecha: enlaces (`small`, opacidad 0.8 → 1 en hover) · botón "Ir a… `⌘K`" · interruptor de tema (ícono sol/luna 16 px, botón 40×40, borde `--line`) · ES/EN (mono 12 px) · "CV" (botón secundario chico).
- **Sección activa (solo home):** línea de 2 px `--accent` en el borde inferior; se desplaza bajo el nombre en el hero o bajo el enlace de navegación vigente (300 ms, `transform` + ancho). El nombre sigue siempre `--text` con punto `--accent`.
- **Scroll:** barra nativa oculta (`scrollbar-width: none`); el scroll sigue funcionando con rueda, trackpad y teclado.

### 5.2 SectionHeader (patrón obligatorio)

```
[ — ETIQUETA ]
[ Título grande con punto rojo. ]     [ Texto lead 24px, 1–2 frases ]
                                      [ controles opcionales (flechas) ]
```

- Etiqueta: guion de 18×2 px `--accent` + texto `label` `--text-3`.
- Título: `section`, termina en punto `--accent`.
- Derecha: `lead` en `--text-2`, centrado verticalmente contra el título (no contra etiqueta + título). Si hay controles, van debajo del texto; la columna va pegada al borde derecho para no chocar con títulos largos. En "Casos" las flechas van en una fila sobre el carrusel, a la derecha, y "Ver todos los proyectos" debajo de las tarjetas, alineado al borde izquierdo.
- **Nunca** dejar la columna derecha vacía.

### 5.3 Botones

| Variante       | Estilo                                                                                                                                          | Uso                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| **Primario**   | Fondo `--text`, texto `--bg`, 600, alto 46 px, padding 0 22 px, radio 8, flecha "→" en `--accent`. Hover: la flecha se mueve 3 px a la derecha. | Una acción principal por vista. |
| **Secundario** | Transparente, borde `--line-2`, texto `--text`. Hover: fondo `--surface`.                                                                       | Acciones alternativas.          |
| **Enlace**     | Texto `--text` al 80 %, sin subrayado; hover 100 % + flecha "→" en `--accent`.                                                                  | "Lee el caso", "Ver todos".     |
| **Ícono**      | 40–44 px cuadrado, borde `--line`, `aria-label` obligatorio.                                                                                    | Tema, flechas del carrusel.     |

El primario **no** es carmín relleno: el rojo saturado sobre el fondo vino vibra y se ve fuera de lugar.

### 5.4 Etiquetas, chips y `Kbd`

- Etiqueta de sección: ver §5.2.
- Chip de tecnología: mono 12 px, borde `--line`, fondo `--bg`, radio 6, padding 4×10.
- `Kbd`: mono 11 px, borde `--line-2`, radio 4, padding 2×6.

### 5.5 Tarjeta de caso (carrusel)

- Contenedor de arte: alto 340 px (280 en móvil), radio 12, borde `--line`, fondo según `tone`.
- Esquina superior izquierda: año en mono 11 px. Esquina inferior izquierda: nombre en Literata 28 px.
- Debajo: `oneLiner` en `small`/16 px `--text-2` y "Lee el caso →".
- Hover: el arte escala a 1.04 en 600 ms; nada más.

**Tonos (`tone`):**

| Tono     | Fondo       | Trazo (`ink`)             | Título                         |
| -------- | ----------- | ------------------------- | ------------------------------ |
| `vino`   | `--deep`    | `rgba(255,255,255,.55)`   | `#FFFFFF`                      |
| `papel`  | `--paper`   | `--text-2` del tema claro | `#2A1418`                      |
| `calma`  | `--calm`    | `--calm-ink`              | `#FFFFFF`                      |
| `neutro` | `--surface` | `--text-3`                | `--text`                       |
| `rojo`   | `--accent`  | `#FFFFFF`                 | `#FFFFFF` (solo en tema claro) |

Regla: en el carrusel, no repetir el mismo tono en tarjetas vecinas; máximo una tarjeta `rojo`.

**Arte (`art`), todo SVG/CSS generado, sin imágenes:**

- `rings` — círculo con dos halos concéntricos (mezclas).
- `doc` — hoja con tres líneas y sello "DECIDE" en `--accent`, rotado -8°.
- `chain` — tres cuadrados unidos por líneas; el último en `--accent` con `--accent-soft`.
- `waves` — cuatro curvas paralelas (brotes, tendencias).
- `grid` — retícula 4×4 con una celda marcada (datos, infraestructura).
- `nodes` — tres nodos y aristas, uno marcado (redes, eventos).

### 5.6 Bento "Cómo trabajo"

- Dos celdas iguales dentro de un contenedor con borde `--line`, radio 12, fondo `--surface`; divisor vertical `--line`.
- Cada celda: padding 40, arriba una **mini interfaz** de 216 px de alto, abajo título `ui-strong` y descripción `--text-2`.
- Mini interfaces con filas de código (mono 13 px, borde `--line`, fondo `--bg`, radio 6). La fila decisiva lleva borde `--accent` y fondo `--accent-soft`. Validaciones en `--ok`.

### 5.7 "Fuera del código"

- SectionHeader con título "Mucho gusto, soy Nicolás."
- Columna derecha: párrafo `prose` + tres tarjetas pequeñas (padding 20, borde `--line`, fondo `--surface`, radio 10): etiqueta mono + valor. Una de ellas: "Color favorito · Rojo" con un cuadrito `--accent`.
- Sin foto.

### 5.8 Pie

- Frase en `closing`, centrada verticalmente con la columna de enlaces, + "Hablemos" con punto `--accent`.
- Columna de enlaces: wordmark `Logo` (iniciales + punto, ~28 px alto) encima de la lista; direcciones sin protocolo con "↗". Hover: texto al 100 % y la flecha pasa a `--accent` y se mueve 3 px en diagonal (160 ms).
- Cada enlace lleva un botón copiar de ícono (44×44, `aria-label`); al copiar, el ícono pasa a "✓" en `--ok` 2 s y se anuncia "Copiado".
- Nombre gigante "Nicolás." en `giant`, color `--ghost`, punto `--accent`, recortado por el borde inferior (overflow hidden). Aquí vive Text Pressure (§7.3).

### 5.9 Paleta ⌘K

- Modal centrado, ancho 560 px (100 % − 32 px en móvil), radio 12, fondo `--surface`, borde `--line-2`, sombra `0 24px 64px rgba(0,0,0,.35)` (única sombra del sistema).
- Input sin borde, Instrument Sans 16 px, placeholder `--text-3` "Buscar un caso o una acción…".
- Grupos con `label`: Casos · Secciones · Acciones · Preferencias. Ítem activo: fondo `--surface-2` + barra izquierda de 2 px `--accent`.
- Fondo detrás: `--bg` al 60 % con blur 4 px. Abre con escala 0.98 → 1 y opacidad en 160 ms.

### 5.10 Página de caso

- Columna de lectura de máx. 68 caracteres (`prose`), índice sticky a la izquierda (`small`, ítem activo con guion `--accent`).
- `<Figure>`: marco con borde `--line`, radio 12, etiqueta "FIG_0n · descripción" en mono arriba a la izquierda, texto alternativo largo debajo.
- `<Callout tone="decision">` borde izquierdo no; usar fondo `--surface` + etiqueta "DECISIÓN" en mono con guion `--accent`. `tone="limit"`: etiqueta "LÍMITE" con guion `--text-3`.
- Cierre: contacto a la izquierda y siguiente caso a la derecha (`justify-between`), alineados en Y (`items-center`, `py` simétrico ~40 px). Respiro antes del pie (`pb` en artículo ~40–48 px; pie sin `border-top` duplicado, `padding-top` ~48 px).

---

## 6. Iconografía e ilustración

- **Íconos:** SVG en línea, trazo 1.6, `stroke="currentColor"`, sin relleno, 16–20 px. Nada de emoji ni librerías de íconos genéricas.
- **Figuras técnicas (estilo Raycast):** isométricas, solo trazos de 1 px, sin degradados. Etiquetas en JetBrains Mono 10–11 px con tracking 0.06em y líneas guía finas. Colores: estructura `--text-3`/`--line-2`, superficies `--surface`, capa protagonista `--accent` + `--accent-soft`, punteadas `stroke-dasharray: 4 4` para lo opcional o externo.
- **FIG_01 (hero):** cuatro planos isométricos apilados (geometría fija): arriba `CÓDIGO · LO QUE LO CUMPLE`; plano intermedio izquierda `PERSONAS · QUIÉN LO USA`; capa carmín `NEGOCIO · QUÉ NECESITAN`; base punteada `SEGURIDAD · LO QUE LO PROTEGE`. Etiqueta superior: "FIG_01 · cómo construyo un sistema". `role="img"` + `aria-label` descriptivo.
- Cada caso puede tener su FIG en la página del caso con el mismo lenguaje.

---

## 7. Movimiento

### 7.1 Reglas generales

- Duraciones: 160 ms (micro), 300 ms (UI), 600–900 ms (entradas).
- Curva por defecto: `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Solo `transform` y `opacity`.
- `@media (prefers-reduced-motion: reduce)`: todo instantáneo, sin flotación, sin Text Pressure.

### 7.2 Catálogo (no agregar otras)

| Efecto                   | Dónde                                         | Detalle                                                                                                                                              |
| ------------------------ | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entrada escalonada       | Hero (etiqueta, titular, bajada, botones)     | `translateY(16px)` → 0 y opacidad, 900 ms, desfase 150 ms. Solo al cargar.                                                                           |
| Revelado al hacer scroll | Encabezados de sección y tarjetas             | Una vez, al entrar al 20 % del viewport; `translateY(12px)` → 0, 600 ms.                                                                             |
| Flotación                | FIG_01                                        | `translateY(0 → -8px)` en 7 s, `ease-in-out`, infinito. Pausar fuera de pantalla.                                                                    |
| Parallax leve            | FIG_01 al hacer scroll (estilo Maxime, sutil) | Máximo 24 px de desplazamiento. Desactivado en móvil.                                                                                                |
| Hover de tarjeta         | Arte del caso                                 | `scale(1.04)`, 600 ms.                                                                                                                               |
| Hover de flecha          | Botón primario y enlaces                      | Flecha `translateX(3px)`, 160 ms.                                                                                                                    |
| Cambio de tema (ícono)   | Botón claro/oscuro del header                 | Sol y luna se cruzan con `opacity` + `rotate(±90°)` + `scale(.85→1)`, 160 ms. Hover: ícono `scale(1.08)`; al pulsar, botón `scale(.96)`.             |
| Cambio de idioma         | Botón EN/ES del header                        | Misma cáscara que ícono (borde, 44 px). Hover: el código se desplaza `translateY(-50%)` y aparece `↔` en `--accent` debajo; al pulsar, `scale(.96)`. |
| Sección activa (header)  | Header en home                                | Línea `--accent` 2 px bajo el ítem activo (nombre o nav); `transform` + ancho, 300 ms; detección con `requestAnimationFrame`.                        |
| Text Pressure            | Nombre del pie                                | Ver §7.3.                                                                                                                                            |

### 7.3 React Bits · Text Pressure (adaptado)

- Componente original: `reactbits.dev/text-animations/text-pressure`. Por defecto usa la fuente variable Compressa con ejes de ancho; **Literata no tiene eje de ancho**, así que se adapta a los ejes que sí tiene: `wght` (300 → 700) y `opsz`, y opcionalmente `ital` por letra.
- Props sugeridas: `text="Nicolás."`, `width={false}`, `weight={true}`, `italic={true}`, `flex={true}`, `textColor="var(--ghost)"`, el punto final siempre `--accent`.
- Solo en escritorio con `(hover: hover) and (pointer: fine)`. Carga diferida cuando el pie entra en pantalla. Desactivado con movimiento reducido.
- No usar otros componentes de React Bits salvo que se agreguen aquí. Candidato futuro aceptado: un fondo de líneas suaves (tipo _Floating Lines_) **solo** detrás de FIG_01 y en tonos `--line`, nunca a pantalla completa.

---

## 8. Estados de carga y skeletons

El sitio es estático, así que casi no hay carga. Skeletons solo donde haya espera real:

- **Paleta ⌘K** (carga diferida): 4 filas de 40 px.
- **Imágenes de casos** (si se agregan capturas): bloque con la proporción final.
- **Text Pressure** (carga diferida): el nombre estático en `giant` mientras carga, sin salto de diseño.

Estilo de skeleton: fondo `--surface-2`, radio igual al elemento final, brillo con un degradado lineal de `--surface-2` → `--line` → `--surface-2` que se desplaza en 1.4 s. Con movimiento reducido, sin brillo. Nunca mostrar spinners.

---

## 9. Temas e idioma

**Tema**

- Estándar del sitio: **oscuro**. Primera visita sin elección guardada: claro solo si el sistema reporta `prefers-color-scheme: light`; si no, oscuro.
- Tras usar el interruptor: elección en `localStorage` (clave `theme`) y manda sobre sistema y estándar.

**Idioma**

- Estándar: **español** en `/` (`localePrefix: as-needed`). El middleware de next-intl puede negociar inglés según `Accept-Language` del navegador y llevar a `/en/…` en la primera visita.
- Tras usar EN/ES: la ruta conserva la elección (cookie/URL); no se fuerza renegociación en cada navegación.

**Implementación del tema**

- Script propio con `next/script` y `beforeInteractive` (`src/lib/theme.ts`) para que no parpadee; sin dependencia (next-themes).
- Transición de tema: sin animar colores (evita parpadeos raros); el cambio es instantáneo.
- `color-scheme` correcto en cada tema (barras de scroll y controles nativos).
- `<meta name="theme-color">` con `--bg` de cada tema.
- Toda ilustración usa tokens, así que cambia sola. Verificar cada componente nuevo en ambos temas.

---

## 10. Contenido y tono de los textos

- Primera persona, frases cortas, verbos concretos ("Construí", "Decidí", "Lideré").
- Problema antes que tecnología.
- Números solo si se pueden defender en una entrevista.
- Sin adjetivos de autoelogio ("apasionado", "experto", "rockstar").
- Español neutro; inglés natural (no traducción literal).

---

## 11. Accesibilidad visual

- Contrastes de §2.4. Antes de agregar un color nuevo, medir su contraste en ambos temas.
- Foco visible con anillo `--accent` de 2 px y separación de 3 px.
- Áreas táctiles ≥ 44 px.
- Información nunca solo por color: validaciones con "✓" además de `--ok`.
- Diagramas con descripción textual completa.

---

## 12. Prohibido (lo que hace ver un sitio "hecho por IA")

- Inter como única fuente; degradados morados o "aurora"; brillos de neón.
- Pills tipo "✨ Nuevo: …" o insignias de anuncio en el hero.
- Tarjetas con sombra difusa en rejilla de 3 columnas con ícono + título + texto.
- Emoji como íconos.
- Dashboards falsos o métricas inventadas.
- Contenedores estrechos con márgenes laterales enormes.
- Columnas vacías junto a títulos.
- Botón relleno de rojo saturado sobre fondo oscuro.
- Textos genéricos que podrían estar en el portafolio de cualquiera.
- Animaciones en todo; cursores personalizados; scroll-jacking.

---

## 13. Checklist por componente nuevo

- [ ] Usa solo tokens de este archivo.
- [ ] Se ve bien en claro y oscuro.
- [ ] Funciona en 390, 768, 1024 y 1440 px.
- [ ] Contraste AA medido.
- [ ] Usable con teclado; foco visible.
- [ ] Respeta movimiento reducido.
- [ ] Ningún texto duro: viene de `messages/` o `content/`.
- [ ] No cae en ninguno de los prohibidos de §12.
