# Reglas de estilo — CSS

- Objetivo: reproducir esta forma de escribir CSS en cualquier proyecto.
- Alcance: el proyecto manda; aplica estas reglas solo si no hay convención local.
- Origen: proyecto personal y plantilla base propia, 2026-10-26.

## 1. Principios generales

- Lo global (tokens, reset, etiquetas) va separado de los componentes.
- Todo valor que se repite pasa a una variable.
- CSS plano con nesting nativo, sin preprocesador.
- Sin código comentado ni la misma propiedad declarada dos veces en una regla.
- Nada preventivo: sin estados, animaciones, optimizaciones ni utilities que no se pidieron.
- Sin `!important` ni selectores por `id`; no subir la especificidad sin necesidad.

## 2. Archivos y estructura

- Dos archivos en `css/`; `styles.css` empieza importando `base-styles.css`.
- Secciones fijas, en este orden; toda regla va dentro de una de ellas:
  - `base-styles.css`: `Font`, `Custom Properties`, `Reset CSS`.
  - `styles.css`: `Utilities`, `Optimizer`, `Components UI`, `Animations`.
- No se crean hojas extra por componente o página.
- Encabezado de sección `/* ********** Nombre ********** */` y de subsección `/*? ********** nombre */`.
- `styles.css` no redefine tokens, fuentes ni reset de `base-styles.css`; solo los usa.
- `@keyframes` y clases `a-` en `Animations`; la `transition` de un componente se queda en el componente.

## 3. Valores compartidos

- Tokens semánticos con nombre fijo; en cada proyecto cambian los valores, no los nombres:
  - Color: `--color-primary`, `--color-secondary` (con `-hover`), `--color-success`, `--color-error`, `--color-background`, `--color-surface`, `--color-border`, `--color-text`, `--color-text-muted`.
  - Escala: `--radius-s|m|l|full`, `--space-xs…xl`, `--shadow-s|m`, `--transition-s|m`, `--max-width`.
  - Letra: `--font-base` y `--font-<px>` (`--font-16`); `clamp()` en los tamaños grandes.
- Tema oscuro solo si el proyecto lo pide; por defecto, solo tema claro.
  - Si se pide: los mismos tokens redefinidos en `html[data-theme="dark"]`, con `color-scheme`.
  - Respaldo con `prefers-color-scheme: dark` solo si no hay `data-theme`.
- Solo se usan variables que existen; si falta un token, se crea en `:root`.
- Unidades: `rem` para la letra, `px` para detalles fijos (bordes, `letter-spacing`) y `clamp()` para lo fluido.

## 4. Nomenclatura

- Clases y variables en kebab-case; clases con la forma `bloque-elemento`: `.card-title`.
- Una raíz por responsabilidad de la interfaz, no una por cada pieza visual.
- Variantes como clase hermana: `.btn-outline`.
- Estados externos con `is-`: `.card.is-active`.
- Prefijo `a-` solo para clases reutilizables que aplican una animación: `.a-fade-in`.

## 5. Agrupación

- Raíz = la clase del bloque; lo de dentro va anidado siguiendo el HTML.
  - Los hijos simples se seleccionan por etiqueta (`p`, `small`, `strong`).
  - Una clase solo si el elemento necesita estilos propios, un estado, una variante o que el JS lo encuentre.
- Orden dentro de la raíz: variables locales (solo para valores propios), propiedades, hijos, estados con `&` y media queries.
- `&` solo para pseudos (`&:hover`, `&::before`) y estados; los descendientes van sin `&`.
- Media queries locales anidadas al final de la raíz; primero reasignan las variables locales.
- Una media query que afecta a dos componentes o más va fuera de las raíces, dentro de `Components UI`.
- Utilities: solo clases reutilizables, que no dependen de un padre; nunca para un valor que se usa una vez.
- Layout según el contenido: flujo normal si basta, `grid` para dos dimensiones y `flex` para una.

## 6. Estilo de escritura

- Comentarios en español y breves:
  - Al final de la línea para explicar un valor: `contain: content; /* layout + paint */`.
  - Una línea encima de un grupo de reglas: `/* estado final */`.
- `transition` lista cada propiedad con un token; nunca `all`.
- Colores en hex; con transparencia, hex con alfa (`#0003`).

## 7. Propio de CSS

- Media queries mobile-first con sintaxis de rango: `@media (width > 48rem)`.
- `dvh` solo cuando el componente depende de la altura disponible.
- Si una animación se reutiliza con tiempos distintos, se parametriza con `var(--duration, 0.5s)` y `var(--delay, 0s)`.
- `@keyframes` con un solo extremo (`to` o `from`) cuando el otro es el estado de la regla.
- Fuentes en `Font`: solo los pesos que se usan, `woff2` y `font-display: swap`.
- `text-wrap: balance` en títulos y `text-wrap: pretty` en párrafos.
- Reset:
  - `border-box` heredado; `margin: 0` en títulos, `p` y `figure`; listas sin viñetas.
  - `font: inherit` en `button`, `input`, `textarea` y `select`.
  - `img`, `svg` y `video` como bloque, con `max-width: 100%` y `height: auto`.
  - Enlaces sin subrayado y con hover `opacity: 0.75`.
  - Sin `overflow-x: hidden` global para tapar problemas de layout.
- Optimizer solo con una necesidad medida (`content-visibility`, `contain`, `will-change`); nunca global.
- `:focus-visible` en lo interactivo que lo necesite.
- Si hay animaciones, `@media (prefers-reduced-motion: reduce)` las reduce, incluido `scroll-behavior: auto`.
