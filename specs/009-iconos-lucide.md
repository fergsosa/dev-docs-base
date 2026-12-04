# 009 — Iconos Lucide

## Spec

### Qué cubre esta etapa

Incorporar iconos de Lucide como SVG locales, monocromos y con color heredado del texto,
para reemplazar `arrow.svg` y acompañar el header, los títulos de sección, el footer y los
enlaces externos del contenido.

### Por qué

El sitio solo usa un icono suelto en los acordeones. Se busca una iconografía coherente,
sin dependencias nuevas, CDN ni peticiones de red, y compatible con GitHub Pages.

### Decisiones tomadas

- Los SVG se copian a `src/img/icon/` y se usan con `mask` y `currentColor`, igual que el
  chevron actual; así heredan color y estados de hover/activo.
- Se usan iconos de Lucide con trazo por defecto (24×24, `stroke-width` 2).
- Iconos y ubicación:
  - `chevron-right`: acordeones del sidebar, conservando el giro de 90° al abrir.
  - `compass`: título «Navegación».
  - `list`: título «En esta página».
  - `book-open`: marca del header.
  - `feather`: texto del footer.
  - `external-link`: enlaces externos del contenido.
- El icono de enlace externo se agrega en el renderer de enlaces de Marked durante el
  build, no con JavaScript en el cliente.
- `arrow.svg` queda sin uso y se elimina.

### Iconos reservados para etapas futuras

Se descargan también, sin estilos aplicados todavía, para las próximas funcionalidades:

- `search`: buscador de documentos.
- `sun` y `moon`: tema claro y oscuro.
- `copy` y `check`: botones para copiar código y confirmación de copia.
- `link`: enlaces entre documentos.

### Resultado esperado comprobable

- `dist/img/icon/` contiene `chevron-right.svg`, `compass.svg`, `list.svg`, `book-open.svg`,
  `feather.svg` y `external-link.svg`.
- Los acordeones usan `chevron-right` y siguen girando al abrir.
- «Navegación» y «En esta página» muestran su icono alineado con el texto.
- El header y el footer muestran un icono junto a su texto.
- Los enlaces externos renderizados llevan `external-link`; los internos no.
- Los iconos heredan el color del texto, incluidos hover y activo.
- `pnpm build` termina sin errores.

### Casos límite y fuera de alcance

- Un enlace que envuelve una imagen no recibe icono.
- Las URLs dentro de bloques de código no se modifican: el icono se agrega solo en el
  renderer de enlaces de Marked.
- Los iconos son decorativos (`aria-hidden="true"`), sin texto alternativo.
- No se agregan iconos a los `h2`/`h3` del contenido.
- No se agrega dependencia, CDN ni JavaScript nuevo.
- No se modifican contenido Markdown, estructura de páginas, layout de columnas ni tema.

## Plan

- `specs/009-iconos-lucide.md` (nuevo): guardar esta especificación.
- `src/img/icon/`: agregar los 6 SVG de Lucide y eliminar `arrow.svg`.
- `src/css/styles.css`: cambiar el mask del chevron; iconos en títulos, brand y footer;
  estilo del icono de enlace externo.
- `scripts/build.js`: extender el renderer de Marked para añadir el icono a los enlaces
  externos.
- `MEMORY.md`: registrar la spec y actualizar pendientes.

## Tareas

1. Agregar los 6 SVG de Lucide en `src/img/icon/` y eliminar `arrow.svg`.
   - Comprobación: cada archivo tiene `viewBox="0 0 24 24"` y `xmlns`; no queda `arrow.svg`.
2. Actualizar el chevron del acordeón a `chevron-right.svg`.
   - Comprobación: `pnpm build` copia el nuevo icono y el giro se mantiene.
3. Aplicar iconos a títulos de sección, header y footer con `mask` y `currentColor`.
   - Comprobación: se ven alineados y cambian de color con el texto.
4. Añadir el icono de enlace externo en el renderer de Marked.
   - Comprobación: en `dist/`, un enlace `https://…` lleva el icono; un enlace interno y un
     enlace con imagen no.
5. Ejecutar `pnpm build` y revisar la salida.
   - Comprobación: build sin errores y los 6 iconos en `dist/img/icon/`.
6. Actualizar `MEMORY.md`.
   - Comprobación: nueva spec registrada y pendientes coherentes.
7. Reservar los iconos de funcionalidades futuras.
   - Comprobación: `search`, `sun`, `moon`, `copy`, `check` y `link` son SVG válidos y el
     build los copia a `dist/img/icon/`.
