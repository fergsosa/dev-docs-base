# 003 — Organización del contenido

## Spec

### Qué cubre esta etapa

La etapa 03 del proyecto: crear las cinco categorías principales de contenido como
carpetas de `content/`, conservar los documentos existentes como ejemplos, sumar un
documento de ejemplo por categoría, definir las convenciones de archivos y metadatos,
y conectar esa estructura con el generador.

Categorías:

- `lenguajes-y-sintaxis`
- `frontend-y-frameworks`
- `backend-y-servidores`
- `bases-de-datos`
- `herramientas-de-desarrollo`

### Por qué

El generador ya detecta carpetas y documentos, pero el contenido está en áreas antiguas
(`programacion`, `tecnologias`, `herramientas`) que no coinciden con la estructura de
documentación definida. Sin categorías claras ni convenciones explícitas, el contenido
crece sin orden y la navegación muestra nombres con guiones.

### Decisiones tomadas

- Los dos documentos existentes se conservan:
  - `content/herramientas/documentacion.md` → `content/herramientas-de-desarrollo/documentacion.md`.
  - `content/programacion/IDEAS-proyectos.md` → `content/ideas-proyectos.md` (contenido
    transversal, fuera de las cinco categorías).
- Metadatos mediante convención, sin frontmatter: título = primer `# H1`; descripción =
  primer párrafo; orden = prefijo numérico del archivo; slug = nombre sin prefijo.
- Subcarpetas y navegación jerárquica quedan para la etapa 05. En esta etapa el contenido
  es plano dentro de cada categoría.
- El orden de las categorías en la navegación sigue la lista indicada arriba, declarado en
  `scripts/build.js`. La estructura de `dist/` replica la de `content/`.

### Resultado esperado comprobable

- `pnpm build` termina sin errores y genera una página por cada documento.
- Cada documento de categoría genera `dist/<categoría>/<slug>.html`; los documentos de la
  raíz generan `dist/<slug>.html` y la portada sigue en `dist/index.html`.
- La navegación muestra las cinco categorías en el orden indicado y con nombres legibles
  (`lenguajes-y-sintaxis` → «Lenguajes y sintaxis»), sin guiones.
- Cada categoría tiene al menos un documento de ejemplo con `# H1`, descripción y
  contenido mínimo.
- `content/` ya no contiene `programacion/`, `tecnologias/` ni `herramientas/`, y no se
  perdió ningún documento existente.
- Los enlaces a CSS y JS son relativos correctos: `css/...` desde la raíz y `../css/...`
  desde una categoría.

### Casos límite y fuera de alcance

- Solo se soporta un nivel de carpetas; las subcarpetas no se generan.
- Los nombres de archivo y carpeta se escriben sin acentos ni espacios, en kebab-case.
- Sin `# H1`, el título de reserva sigue siendo `Documentación`.
- Fuera de alcance: frontmatter, búsqueda, índice lateral, navegación jerárquica y rediseño
  visual.
- La navegación actual se mantiene; solo cambia la etiqueta y el orden de las áreas.

## Plan

- `specs/003-organizacion-contenido.md` (nuevo): guardar esta especificación.
- `content/lenguajes-y-sintaxis/`, `content/frontend-y-frameworks/`,
  `content/backend-y-servidores/`, `content/bases-de-datos/`,
  `content/herramientas-de-desarrollo/`: crear las categorías.
- `content/herramientas-de-desarrollo/documentacion.md`: mover desde `content/herramientas/`.
- `content/ideas-proyectos.md`: mover desde `content/programacion/IDEAS-proyectos.md`.
- `content/<categoría>/01-<tema>.md`: cinco documentos de ejemplo.
- `scripts/build.js`: agregar `formatArea()` y `AREA_ORDER`; mantener el resto del flujo.
- `README.md`: actualizar categorías y convenciones de contenido.
- `AGENTS.md`: actualizar estructura y convenciones solo con lo comprobado.
- `MEMORY.md`: registrar la spec 003 y sus pendientes.

## Tareas

1. Crear las cinco carpetas y reubicar los dos documentos existentes; eliminar las carpetas
   antiguas vacías.
   - Comprobación: existen las cinco categorías, los dos documentos siguen accesibles y no
     quedan `programacion/`, `tecnologias/` ni `herramientas/`.
2. Crear un documento de ejemplo por categoría con `# H1`, descripción y dos o tres
   secciones.
   - Comprobación: cada categoría tiene al menos un `.md` con título y primer párrafo.
3. Documentar las convenciones y metadatos en `README.md`.
   - Comprobación: el README lista categorías, formato de nombre, H1, descripción, orden,
     slug y ausencia de frontmatter.
4. Ajustar `scripts/build.js` para etiquetas legibles y orden de categorías.
   - Comprobación: la navegación muestra «Lenguajes y sintaxis», «Frontend y frameworks»,
     «Backend y servidores», «Bases de datos» y «Herramientas de desarrollo», en ese orden.
5. Ejecutar `pnpm build` y verificar rutas, títulos y recursos.
   - Comprobación: se generan todas las páginas, con `css/...` en la raíz y `../css/...`
     en las categorías.
6. Actualizar `AGENTS.md` y `MEMORY.md` con lo comprobado.
   - Comprobación: la estructura documentada coincide con `content/` y `dist/`.
