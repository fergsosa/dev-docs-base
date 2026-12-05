# 014 - Sidebar responsive Apple

## Spec

### Qué cubre esta etapa

Adaptar la navegación actual a una barra lateral inspirada en Apple Developer, manteniendo una sola estructura de navegación reutilizable.

- **Escritorio (`> 64rem`):** sidebar en el lateral izquierdo, visible permanentemente, con ancho definido, secciones organizadas por acordeones y indicador visual del documento activo. El contenido principal ocupa el espacio restante.
- **Móvil (`<= 64rem`):** la sidebar queda oculta. El header muestra un botón de menú (hamburguesa) con el icono `src/img/icon/sidenav-menu.svg`. Al pulsarlo, la navegación se despliega como menú lateral a ancho completo, con los mismos enlaces y estructura. Se cierra con botón de cierre, al pulsar fuera del panel (cuando aplique), al pulsar un enlace o con `Escape`. La apertura/cierre usa transición suave. El contenido principal ocupa todo el ancho.

### Por qué

Mejorar la navegación en pantallas pequeñas sin perder la estructura actual ni duplicar enlaces, con una experiencia similar a la documentación de Apple.

### Decisiones tomadas

- Se reutiliza la misma navegación (`.site-nav`/categorías) generada por el build; no se duplica HTML.
- El menú móvil ocupa el 100% del ancho (pedido del usuario). Como no deja margen lateral visible, el cierre “por fuera” se implementa con el overlay/fondo clicable del contenedor (y queda cubierto también por botón de cierre, `Escape` y clic en enlace).
- El icono del botón hamburguesa es `src/img/icon/sidenav-menu.svg`.
- No se agregan dependencias ni cambia el contenido Markdown.

### Resultado esperado comprobable

- Escritorio: sidebar visible a la izquierda, ancho fijo, documento activo marcado, contenido principal ocupa el resto.
- Móvil: sidebar oculta por defecto; contenido a ancho completo; botón hamburguesa abre el menú; botón de cierre lo cierra; pulsar un enlace lo cierra; `Escape` lo cierra; transición suave visible.
- Búsqueda, tema y TOC siguen funcionando.

### Casos límite y fuera de alcance

- No cambia el contenido Markdown ni el índice de búsqueda.
- No se agregan subcategorías.
- No se modifica la lógica de acordeones/buscador salvo integración mínima necesaria.
- El TOC mantiene su comportamiento actual.

## Plan

- `src/templates/page.html`: agregar botón hamburguesa en header, botón de cierre dentro de la sidebar y ganchos `data-*`; mantener una sola `nav`.
- `src/css/styles.css`: estilos desktop (sidebar fija/ancho/activo) y móvil (barra superior, sidebar oculta, drawer full-width con transición, estados abierto/cerrado).
- `src/js/modules/sidebar.js` (nuevo): abrir/cerrar menú móvil, sincronizar `aria-expanded`/`aria-hidden`/clase `is-open`, cerrar por botón, overlay/fuera, `Escape` y clic en enlace.
- `src/js/main.js`: inicializar `sidebar.js`.
- `AGENTS.md`: sin cambios (no cambia stack/estructura/comandos).

## Tareas

1. Agregar estructura HTML reutilizable para el menú móvil (botón hamburguesa, botón cierre, ganchos `data-*`) sin duplicar navegación.
   - Comprobar: plantilla contiene una sola `nav` y controles semánticos.
2. Implementar estilos responsive: desktop con sidebar fija; móvil con menú oculto y drawer full-width con transición suave.
   - Comprobar: build genera páginas con nuevos estilos; revisión visual en `dist/`.
3. Implementar JS de sidebar móvil (abrir/cerrar, ARIA, cierre por botón/fuera/Escape/enlace).
   - Comprobar: interacción manual en `dist/`.
4. Verificar build y regresiones básicas.
   - Comprobar: `pnpm build` termina OK; búsqueda/tema/TOC presentes.
