# 005 — Layout visual

## Spec

### Qué cubre esta etapa

Implementar la estructura visual compartida de todas las páginas: header, sidebar izquierdo,
contenido central, índice derecho, footer y distribución de tres columnas. Incluye una base de
tipografía, colores y espaciados coherente con el resto del sitio.

### Por qué

Las etapas anteriores dejaron el contenido organizado y generado, pero la plantilla solo tenía
un header con la navegación y un bloque de contenido. Falta una estructura de lectura estable
que separe navegación, documento e índice, y que sirva de base para las etapas 05 y 06.

### Decisiones tomadas

- El header muestra solo la marca del sitio, enlazada a la portada.
- El sidebar izquierdo reutiliza la navegación plana actual; la jerarquía con acordeones y el
  resaltado del documento activo quedan para la etapa 05.
- El índice derecho se genera con los encabezados `h2` y `h3` de cada documento. El `h1` del
  título no se incluye.
- Los anclajes de los encabezados se generan desde su texto, sin acentos, en kebab-case y con
  sufijo numérico si se repiten.
- Si un documento no tiene `h2` ni `h3`, el índice se oculta y la tercera columna se colapsa.
- En escritorio, por encima de `64rem`, se muestran tres columnas. En pantallas menores las
  regiones se apilan en el orden header, sidebar, contenido, índice y footer.
- El responsive se resuelve solo con CSS: no se agrega JavaScript ni un menú desplegable.

### Resultado esperado comprobable

- Todas las páginas generadas tienen header, sidebar, contenido, índice y footer.
- En escritorio se ven tres columnas: navegación a la izquierda, contenido al centro e índice a
  la derecha.
- El índice derecho lista los `h2` y `h3` del documento y sus enlaces saltan al encabezado
  correspondiente.
- Los encabezados repetidos generan anclajes distintos.
- En pantallas angostas las columnas se apilan sin desplazamiento horizontal.
- `pnpm build` sigue generando todas las páginas y los enlaces relativos funcionan bajo la ruta
  del repositorio.

### Casos límite y fuera de alcance

- Las subcategorías siguen sin soportarse.
- No se implementan acordeones, resaltado del enlace activo ni menú móvil desplegable; quedan
  para las etapas 05 y 08.
- No se agrega búsqueda, tema oscuro, resaltado de sintaxis ni navegación entre documentos.
- No se rediseña el contenido Markdown ni se cambian sus URLs.

## Plan

- `specs/005-layout-visual.md` (nuevo): guardar esta especificación.
- `src/templates/page.html`: layout compartido con header, sidebar, contenido, índice y footer.
- `scripts/build.js`: generar la navegación del sidebar, anclajes únicos en los encabezados y el
  índice derecho de cada página.
- `src/css/base-styles.css`: ampliar tokens de tipografía, color y espaciado, y resetear el
  margen del `body`.
- `src/css/styles.css`: grilla de tres columnas, estilos de header, sidebar, contenido, índice y
  footer, y adaptación responsive.
- `AGENTS.md`: actualizar solo la estructura y las convenciones que cambien.
- `MEMORY.md`: registrar la spec 005 y sus pendientes.

## Tareas

1. Crear la plantilla compartida con header, sidebar, contenido, índice y footer.
   - Comprobación: `pnpm build` genera las cinco regiones en todas las páginas.
2. Generar anclajes y el índice derecho desde `h2`/`h3`.
   - Comprobación: los enlaces del índice apuntan a encabezados existentes y los repetidos
     tienen ids distintos.
3. Implementar la grilla de tres columnas y los estilos visuales.
   - Comprobación: en escritorio se ven tres columnas; en ancho reducido se apilan sin desborde.
4. Verificar el build completo y la navegación.
   - Comprobación: las páginas y sus enlaces relativos siguen funcionando.
5. Actualizar `AGENTS.md` y `MEMORY.md`.
   - Comprobación: la estructura documentada coincide con lo implementado y la spec queda
     registrada.
