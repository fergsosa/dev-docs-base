# Spec 020: Titulo en header

## Spec

### Qué cubre

Mover el título de página (el primer `# H1` del Markdown, que hoy se renderiza dentro del contenido) a la barra superior sticky, para que el tema del documento quede visible al hacer scroll. Opción elegida: **4) Responsive (ambos en desktop, solo título en móvil)**.

Mantiene las convenciones del proyecto: el título sale del primer `# H1`, sin frontmatter; el contenido se renderiza en el build; JS solo para interactividad.

### Resultado esperado

- En desktop, la barra superior muestra: marca “Documentación técnica” (link a inicio) + separador + título de la página actual.
- En móvil, la barra superior muestra: icono de inicio (link a inicio) + título de la página actual; el texto de la marca se oculta para ahorrar espacio.
- El título visible en la barra es el `h1` del documento y permanece visible al hacer scroll (header sticky existente).
- El `h1` no aparece duplicado dentro del contenido del artículo.
- En la portada (`index`), no se muestra “Documentación técnica / Documentación técnica”: se ve una sola vez.
- Los títulos largos se truncan con elipsis en la barra sin romper el layout.

### Fuera de alcance

- Cambiar títulos o contenido de los `.md`.
- Cambiar navegación/sidebar, breadcrumbs por categoría o el índice derecho.
- Agregar JavaScript para mover el título.

## Plan

- `src/templates/page.html`: reestructurar el header para la opción 4 (marca/link a inicio + separador + `h1` con `{{title}}`), con atributos/ganchos para distinguir portada y controlar la vista responsive.
- `scripts/build.js`: dejar de emitir el `h1` dentro del cuerpo del contenido (sigue usándose como `page.title`); exponer en la plantilla el dato necesario para identificar la portada y evitar duplicado en inicio.
- `src/css/styles.css`: estilos responsive del header (desktop: marca + separador + título; móvil: ocultar texto de marca, mostrar icono + título truncado con elipsis). Ajustar estilos que asumían el `h1` dentro de `.page-content`.
- `src/css/base-styles.css`: ajustar el estilo base de `h1` solo si es necesario para que el título se vea correcto en el header sin romper otros encabezados.

## Tareas

1. **Plantilla del header (opción 4)** — Reestructurar `src/templates/page.html` para mostrar marca (link inicio), separador y `h1` con `{{title}}`, con variante responsive. Comprobar: el HTML generado contiene la marca, el separador y un `h1` con el título.
2. **Generación sin `h1` duplicado** — Ajustar `scripts/build.js` para no renderizar el `h1` en el artículo y marcar la portada. Comprobar: páginas generadas no tienen `h1` dentro de `.page-content`; la portada no duplica “Documentación técnica”.
3. **Estilos responsive del header** — Actualizar CSS para desktop (marca + `/` + título) y móvil (icono + título truncado), sin romper la barra sticky. Comprobar: en móvil se ve icono + título; en desktop se ve “Documentación técnica / Título”.
4. **Build y verificación** — Ejecutar `pnpm build` y revisar `dist/`. Comprobar: build sin errores, home y una página interna con header correcto y sin `h1` duplicado.
