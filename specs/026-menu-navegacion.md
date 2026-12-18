# 026 - Menu navegación

## Spec

### Qué cubre

Simplificar el menú móvil de navegación: quitar el botón de cerrar y permitir cerrarlo al presionar la parte vacía del panel. Además, agregar el ícono `compass.svg` junto al título "Navegación" para identificar la sección.

### Resultado esperado

- El header del sidebar muestra "Navegación" con el ícono `compass.svg` y ya no muestra el botón de cerrar.
- En móvil, el menú se cierra al presionar un área vacía del panel del sidebar (fondo/padding, sin tocar buscador ni enlaces).
- En móvil, el menú sigue cerrando con Escape, al tocar un enlace de navegación y al pasar a escritorio.
- En escritorio la navegación se mantiene igual (el botón hamburguesa sigue oculto).

### Casos límite y fuera de alcance

- No cambia el buscador ni la lógica de filtrado/accordeones.
- No cambia el botón de apertura del header.
- "Parte vacía" se interpreta como el fondo del propio panel del sidebar (el sidebar móvil ocupa todo el ancho), no un nuevo control de cierre.

## Plan

- `src/templates/page.html`: quitar el botón `data-sidebar-close` y agregar el gancho/estructura del ícono junto al título "Navegación".
- `src/js/modules/sidebar.js`: dejar de depender del botón cerrar; cerrar al hacer click en el fondo vacío del sidebar; mantener overlay, Escape, click en enlace y breakpoint.
- `src/css/styles.css`: quitar estilos del botón cerrar; agregar estilos del ícono de "Navegación" usando `../img/icon/compass.svg`.

## Tareas

1. Actualizar `src/templates/page.html` para quitar el botón cerrar y mostrar el ícono junto a "Navegación".
   - Comprobación: el HTML no contiene `data-sidebar-close` y el título "Navegación" conserva su texto/estructura.
2. Actualizar `src/js/modules/sidebar.js` para cerrar al presionar el área vacía del sidebar y eliminar la dependencia del botón cerrar.
   - Comprobación: no hay referencias a `data-sidebar-close`; el click en el contenedor vacío cierra el menú.
3. Actualizar `src/css/styles.css` para el ícono de navegación y limpiar estilos del botón cerrar.
   - Comprobación: existe estilo que referencia `compass.svg`; no quedan reglas de `.site-sidebar-close`.
4. Verificar con `pnpm build`.
   - Comprobación: el build termina sin errores y `dist/` se regenera.
