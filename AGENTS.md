# Documentación técnica

Sitio estático de documentación para organizar conocimientos de programación,
tecnologías y herramientas. El contenido se escribe en Markdown y se publica como HTML
en GitHub Pages.

## Stack

- Lenguaje: JavaScript con módulos ES; Node.js 20+ para el generador.
- Framework / runtime: Node.js + Marked (Markdown → HTML); HTML5, CSS3 y JavaScript vanilla en la salida.
- Base de datos: No aplica; el contenido vive en archivos Markdown.
- API externa: No aplica.
- Tests: Sin tests automatizados por ahora.

## Comandos

- `pnpm install` — Instala `marked` y genera `pnpm-lock.yaml`.
- `pnpm build` — Genera el sitio completo en `dist/`.
- `pnpm dev` — Reconstruye al cambiar el contenido y sirve `dist/` en local.
- `pnpm serve` — Sirve `dist/` sin reconstruir.

## Estructura del proyecto

```text
.
├─ content/                      # Fuente Markdown (única fuente de contenido)
│  ├─ index.md                   # Portada → dist/index.html
│  ├─ ideas-proyectos.md         # Documento transversal → dist/ideas-proyectos.html
│  ├─ 01-lenguajes-y-sintaxis/
│  ├─ 02-frontend-y-frameworks/
│  ├─ 03-backend-y-servidores/
│  ├─ 04-bases-de-datos/
│  └─ 05-herramientas-de-desarrollo/
├─ public/                       # Recursos públicos/identidad (favicons, manifest) → raíz de dist/
│  ├─ favicon.ico
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png
│  ├─ android-chrome-192x192.png
│  ├─ android-chrome-512x512.png
│  └─ site.webmanifest
├─ src/                          # Assets que se copian tal cual a dist/
│  ├─ css/
│  │  ├─ base-styles.css         # Tokens, reset y estilos globales
│  │  └─ styles.css              # Layout, navegación, contenido e índice
│  ├─ font/                       # WOFF2 publicados y TTF de origen → dist/font/
│  ├─ img/                       # Iconos y portadas que se copian a dist/img/
│  ├─ js/
│  │  ├─ main.js                 # Punto de entrada
│  │  └─ modules/                # Interactividad reutilizable
│  └─ templates/
│     └─ page.html               # Layout compartido de las páginas
├─ scripts/
│  ├─ build.js                   # content/ + plantilla → dist/
│  ├─ dev.js                     # Rebuild + servidor local
│  └─ serve.js                   # Servidor estático de dist/
├─ .github/workflows/deploy.yml  # Build y deploy a GitHub Pages
├─ dist/                         # Generado; ignorado por Git
│  ├─ index.html                 # Portada en la raíz del sitio publicado
│  └─ search-index.json          # Índice de títulos para el buscador, generado por el build
├─ specs/                        # Especificaciones de etapas aprobadas
│  ├─ 001-init-proyecto.md
│  ├─ 010-buscador-documentos.md
│  └─ 026-subsecciones-navegacion.md
├─ MEMORY.md                     # Estado de la feature activa
├─ package.json
├─ pnpm-lock.yaml
├─ .gitignore
└─ README.md
```

- `content/`: una carpeta por categoría; los documentos de la raíz se publican en la raíz.
- `src/`: estilos, scripts, imágenes y plantilla; el build los copia sin transformarlos.
- `scripts/`: generación del sitio y servidor local; sin lógica de contenido.
- `dist/`: salida efímera; nunca se edita ni se versiona. GitHub Actions publica
  esta carpeta como raíz del sitio, por lo que `dist/index.html` es el `index.html`
  que exige GitHub Pages. También contiene `search-index.json`, el índice que consume
  el buscador del sidebar.
- No crees archivos o carpetas sin una responsabilidad concreta.

## Convenciones

- Categorías: una carpeta de `content/` por categoría, con el nombre en kebab-case y un prefijo
  numérico opcional que fija el orden (`01-lenguajes-y-sintaxis`). Crear la carpeta y agregar
  sus `.md` basta; no hay que registrar la categoría. El nombre visible se deriva de la carpeta
  sin el prefijo, con mayúsculas tipo título. Dentro de una categoría se pueden crear
  subcarpetas con la misma convención; cada una se muestra como subsección del sidebar.
- Archivo: `NN-slug.md`, en kebab-case y sin acentos ni espacios; el prefijo numérico define
  el orden.
- Título de página: primer `# H1` del Markdown.
- Descripción: primer párrafo del documento.
- Sin frontmatter: los metadatos salen del nombre del archivo, el `# H1` y el primer párrafo.
- Orden: prefijo numérico (`01-intro.md`); los archivos sin prefijo van después, en orden alfabético.
- URL: `dist/<área>/<subárea>/<slug>.html`, donde área y subárea son los nombres de carpeta sin
  prefijo y el slug es el nombre del archivo sin prefijo, en minúsculas y con guiones. Los
  documentos de la raíz de `content/` siguen publicándose en la raíz de `dist/`.
  `content/index.md` se renderiza como `dist/index.html`.
- Navegación: se genera desde las carpetas de `content/`; las categorías y subcarpetas se ordenan
  por el prefijo de la carpeta y, sin prefijo, alfabéticamente. Se muestran como acordeones
  expandibles en el sidebar; las subcarpetas aparecen como acordeones anidados dentro de su
  categoría. El documento activo se resalta y se abren su categoría y todas sus carpetas
  ancestoras. No se mantiene un índice manual.
- Buscador: se coloca encima de la navegación, en lugar de su título. El build genera
  `dist/search-index.json` con `title`, `area`, `areaTitle` y `url` de cada documento (la `url`
  incluye las subcarpetas);
  el cliente lo descarga una vez al buscar. Filtra los enlaces de la navegación por nombre
  (título), sin distinguir mayúsculas ni acentos. Con el campo vacío se muestra la navegación
  completa; las categorías sin coincidencias se ocultan y las coincidentes se abren.
- Subsecciones: una subcarpeta dentro de una categoría se publica en su propia carpeta de
  `dist/` y aparece como acordeón anidado; admite el mismo prefijo numérico opcional para
  ordenar, que no aparece en el título ni en la URL.
- Enlaces y assets: siempre relativos a la página en la salida, para funcionar bajo `/<repo>/` en GitHub Pages.
  En Markdown, las imágenes de `src/img/` se escriben de forma canónica como `../img/...` (en cualquier nivel);
  el build ajusta automáticamente la ruta según la profundidad de la página (`../img/...` en categoría, `../../img/...` en subcarpeta, etc.).
- Layout: header, sidebar con buscador y navegación, contenido e índice; tres columnas por
  encima de `64rem` y apilado por debajo.
- Índice derecho: se genera con los `h2` y `h3` del documento y se oculta si no hay. Los ids
  de los encabezados salen del texto, sin acentos y con sufijo numérico si se repiten.
- JavaScript solo para interactividad (buscador, índice de la página, tema); el contenido se
  renderiza en el build y solo `search-index.json` se descarga con `fetch`.
- CSS: seguir la skill `my-css` y leer `references/reglas.md` antes de escribir estilos.
  Como excepción verificada, `page.html` enlaza `base-styles.css` y `styles.css` por
  separado (sin `@import`) y los `@font-face` prueban `local()` antes que `url()`.
- Fuentes: Inter se publica en WOFF2 y `page.html` precarga sus dos caras. Se mantiene
  `@font-face` "Inter Fallback" con métricas ajustadas; los TTF de `src/font/` son solo
  la fuente de conversión. `serve.js` responde `.woff2` como `font/woff2`.
- JavaScript: seguir la skill `my-js-v2`; aplicar la sección **7. DOM** de
  `references/reglas.md` a toda interacción:
  - Nodos del DOM guardados una vez al inicio de cada función, con prefijo `$`.
  - Un listener por contenedor y `closest()` para menús y listas.
  - Controles semánticos (`<button>`, `<a>`); nunca `click` sobre un `<div>`.
  - Estado visual con `classList` (`is-open`, `is-active`), sin estilos inline.
  - Ganchos HTML ↔ JS con `data-*` y `dataset` (`data-search`, `data-search-input`,
    `data-toc-link`).
  - Texto con `textContent`; `innerHTML` solo con HTML propio.
  - Listas repetidas con `<template>` + `cloneNode(true)` o `DocumentFragment`;
    nunca `innerHTML +=` en bucles. Lista vacía → mensaje de estado vacío.
- Gestor de paquetes: pnpm exclusivamente; versionar `pnpm-lock.yaml`.
- Skills aplicables: `my-css`, `my-js-v2`.

## No hagas

- No agregues dependencias fuera del Stack sin consultar.
- No subas secretos ni archivos `.env` con credenciales.
- No versionar `dist/` ni `node_modules/`.
- No usar npm ni yarn; no crear `package-lock.json` ni `yarn.lock`.
- No introducir frameworks (React, Vue) ni bundlers para el sitio.
- No editar a mano el HTML de `dist/`; es salida generada.
- No usar rutas absolutas (`/css/...`) en enlaces o assets.
- No manipular el DOM con `innerHTML` a partir de datos externos ni con estilos inline.

## Flujo de trabajo

- Antes de tareas no triviales, propone un plan y espera aprobación.
- Inspecciona y reutiliza lo existente antes de crear archivos o código.
- Implementa una tarea a la vez, sin cambios fuera de su alcance.
- Pregunta solo ante ambigüedades importantes; asume detalles secundarios razonables.
- Al finalizar, verifica y resume los cambios, separando lo comprobado de lo pendiente.

## Documentación

- `README.md`: cómo agregar contenido, comandos disponibles y publicación.
- `content/`: cada archivo es documentación; no duplicar la misma información en otros archivos.
