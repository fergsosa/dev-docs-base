# 029 — CSS redundancias

## Spec

- Cubre: limpieza de `src/css/base-styles.css` y `src/css/styles.css` eliminando tokens y declaraciones activas sobrescritos, heredados o ya provistos por el navegador, además de consolidar duplicados obvios.
- Resultado esperado: el sitio se ve igual en tema claro y oscuro, en móvil y escritorio; `pnpm build` sigue generando `dist/` sin cambios de salida salvo el CSS simplificado.
- Restricción: conservar todas las líneas y declaraciones comentadas; no quitar ningún comentario.
- Fuera de alcance: no tocar `b { color: red !important; }` (parece debug, pero quitarlo cambia el visual), no cambiar el literal `#0088ff` del índice activo (en oscuro difiere del token), no reordenar selectores ni tocar HTML/JS.

## Plan

- `src/css/base-styles.css`: quitar `font-style: normal` de los `@font-face` (ya es el default), los tres tokens activos sobrescritos en `:root` y los dos del tema oscuro, y los tokens sin uso `--radius-full` y `--shadow-s`. Conservar íntegramente los comentarios, incluida la regla `h2` con comentarios.
- `src/css/styles.css`: quitar el `!important` de `.site-header`; herencias evidentes (`color`/`font-family`/`font-size` ya heredados en `.site-brand`, `.site-page-title`, `.site-sidebar-title`, `.nav-category-summary`, `.nav-category-list a`, `.site-footer p`, `p` del contenido, `td` de tablas); `font-size` redundantes por `font: inherit` en el buscador y el botón de copiar; transiciones de `border-color` sin borde visible; los dos `color` sobrescritos en `.is-copied`; consolidar `margin` de `blockquote` y el `mask` de `.page-toc-title::before`; usar `var(--font-base)` donde el literal coincide; quitar `max-width: 100%` junto a `width: 100%`. Conservar íntegramente los comentarios, incluida la regla `tr:nth-child(even) td` con comentario.

## Tareas

1. Registrar los estilos computados de referencia por cascada/herencia/UA para los selectores afectados en claro y oscuro; comprobar: checklist anotado antes de tocar nada.
2. Limpiar `base-styles.css` sin tocar líneas comentadas; comprobar: el diff solo elimina declaraciones activas y `pnpm build` termina sin errores.
3. Limpiar `styles.css` sin tocar líneas comentadas; comprobar: el diff solo elimina/consolida declaraciones activas y `pnpm build` termina sin errores.
4. Comparar el resultado con lo registrado; comprobar: sin diferencias visuales y revisar hover, foco, acordeón, buscador, botón copiar y cambio de tema.
5. Actualizar `MEMORY.md` con la spec 029 y dar el resumen; comprobar: memoria y respuesta coherentes.
