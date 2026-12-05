# 015 - Layout responsive

## Spec

### Qué cubre esta etapa

Ajustar el layout responsive de las tres zonas del sitio: `site-sidebar` (izquierda), `site-main` (centro) y `site-toc` (derecha).

- **`site-toc` (derecha):** oculto por debajo de `767px`; visible a partir de `767px`.
- **`site-sidebar` (izquierda):** visible a partir de `1023px`; oculta por debajo de `1023px` (el menú móvil sigue pudiendo abrirse con el botón).
- **`site-main` (centro):** ancho definido por breakpoint: `>= 767px` → `491px`, `>= 1023px` → `579px`, `>= 1379px` → `780px`. En pantallas menores a `767px` ocupa el ancho disponible.

### Por qué

Controlar la visibilidad de las barras laterales y el ancho del contenido central según el tamaño de pantalla, para una lectura cómoda y un layout predecible.

### Decisiones tomadas

- Se mantienen los breakpoints pedidos (`767px`, `1023px`, `1379px`).
- Por debajo de `1023px` la sidebar queda oculta por defecto, pero conserva el comportamiento de drawer móvil (`.is-open`) para no romper la navegación móvil existente.
- El breakpoint JS del menú móvil se alinea a `1023px` para coincidir con el CSS.
- No se cambia contenido, estructura HTML ni dependencias.

### Resultado esperado comprobable

- `< 767px`: no se ve `site-toc`; `site-main` usa el ancho disponible; sidebar solo visible al abrir el menú.
- `>= 767px` y `< 1023px`: se ve `site-toc`; `site-main` mide `491px`; sidebar oculta por defecto.
- `>= 1023px` y `< 1379px`: se ve `site-sidebar`; `site-main` mide `579px`; `site-toc` visible.
- `>= 1379px`: `site-main` mide `780px`.

### Casos límite y fuera de alcance

- No se cambia el contenido Markdown ni el buscador.
- No se agregan dependencias.
- El TOC vacío (`:empty`) sigue oculto.

## Plan

- `src/css/styles.css`: ajustar breakpoints de `.site-layout`, `.site-sidebar`, `.site-main`, `.site-toc` y botón de menú.
- `src/js/modules/sidebar.js`: alinear `MOBILE_QUERY` al breakpoint de `1023px`.
- `AGENTS.md`: sin cambios previstos.

## Tareas

1. Configurar estructura/base del layout responsive manteniendo la estructura actual.
   - Comprobar: la plantilla conserva `site-sidebar`, `site-main` y `site-toc`.
2. Configurar `site-toc`: oculto por debajo de `767px`, visible desde `767px`.
   - Comprobar: regla CSS con breakpoint `767px`.
3. Configurar `site-sidebar`: visible desde `1023px`, oculta por debajo (salvo `.is-open`).
   - Comprobar: regla CSS con breakpoint `1023px` y drawer móvil funcional.
4. Configurar ancho de `site-main`: `767px→491px`, `1023px→579px`, `1379px→780px`.
   - Comprobar: reglas CSS presentes.
5. Verificar build y comportamiento responsive.
   - Comprobar: `pnpm build` OK; sin errores.
