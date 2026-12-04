# 008 — Sidebar minimalista

## Spec

### Qué cubre esta etapa

Rediseñar visualmente la barra lateral izquierda y sus acordeones: conservar el borde derecho del sidebar, eliminar los bordes internos, usar el mismo fondo de la página, resaltar el enlace activo con `--color-primary` y mostrar el icono `arrow.svg` con giro al abrir cada categoría.

### Por qué

La barra actual usa borde derecho, bordes y fondos propios en los acordeones, y resalta el activo con fondo y borde izquierdo. El objetivo es reducir ruido visual y reutilizar el icono existente.

### Decisiones tomadas

- Se conserva `border-right` en `.site-sidebar` como separador con el contenido.
- Se eliminan el borde de `.nav-category`, el `border-top` de `.nav-category-list`, el `border-bottom` del acordeón abierto y el `border-left` del enlace activo.
- Los fondos de sidebar, acordeones y enlaces quedan transparentes; hover y activo cambian solo el color.
- El enlace activo usa `--color-primary`, sin fondo ni borde lateral.
- El icono se agrega con `::after` en `.nav-category-summary`, usando `mask` y `currentColor` para heredar el color del texto.
- El chevron gira 90° con `transition` cuando el `details` está abierto y vuelve al cerrar.
- El build copia `src/img` a `dist/img`, porque el CSS referencia `../img/icon/arrow.svg`. Esto también habilita las portadas pendientes de la spec 007.
- No se modifica el JavaScript: la rotación se controla con `[open]`.

### Resultado esperado comprobable

- El sidebar conserva solo su borde derecho.
- Los acordeones no tienen bordes ni fondos propios.
- El enlace activo se ve en `--color-primary`.
- El chevron gira con transición al abrir/cerrar.
- `pnpm build` copia el icono correctamente.

### Casos límite y fuera de alcance

- No se modifican el TOC derecho, header, footer, layout de columnas, contenido ni JS de navegación.
- No se agrega tema oscuro.
- El icono es decorativo: el SVG ya tiene `aria-hidden` y el `::after` no añade texto.

## Plan

- `specs/008-sidebar-minimalista.md` (nuevo): guardar esta especificación.
- `src/css/styles.css`: conservar el borde derecho, quitar los demás bordes, ajustar fondos, activo e icono.
- `scripts/build.js`: copiar `src/img` a `dist/img`.
- `AGENTS.md`: reflejar que el build copia `src/img`.
- `MEMORY.md`: registrar la spec y actualizar pendientes.

## Tareas

1. Copiar `src/img` a `dist/img` en `scripts/build.js`.
   - Comprobación: `pnpm build` genera `dist/img/icon/arrow.svg`.
2. Conservar el borde derecho del sidebar y quitar los bordes internos.
   - Comprobación: solo queda el separador derecho.
3. Dejar los acordeones y enlaces sin fondo propio; hover y activo solo cambian color.
   - Comprobación: fondos transparentes y activo en `--color-primary`.
4. Agregar el chevron con `arrow.svg` y su transición de giro.
   - Comprobación: gira al abrir y vuelve al cerrar.
5. Ejecutar `pnpm build` y revisar la salida.
   - Comprobación: build sin errores, icono copiado y CSS actualizado.
6. Actualizar `AGENTS.md` y `MEMORY.md`.
   - Comprobación: documentación y pendientes coherentes.
