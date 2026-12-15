# 024 - Icono de menú abierto

## Spec

### Qué cubre

Cuando el menú lateral (sidebar móvil) se abre, el botón del header debe mostrar el icono `src/img/icon/sidenav-menu-open.svg` en lugar del icono cerrado. Al cerrarse el menú, el botón vuelve a mostrar el icono original.

### Resultado esperado

- En vista móvil, al abrir el menú con el botón del header, el icono del botón cambia a `sidenav-menu-open.svg`.
- Al cerrar el menú (botón de cerrar, overlay, tecla Escape, clic en un enlace de navegación o cambio a escritorio), el icono vuelve a `sidenav-menu.svg`.
- El comportamiento de abrir/cerrar del menú no cambia.

### Casos límite y fuera de alcance

- Solo cambia el icono del botón de apertura del header (`data-sidebar-open`).
- No cambia el botón de cierre dentro del sidebar.
- No modifica la navegación de escritorio, donde el botón de menú está oculto.

## Plan

- `src/css/styles.css`: agregar una regla para que `.site-menu-toggle[aria-expanded="true"] .site-menu-icon` use `../img/icon/sidenav-menu-open.svg` como `mask-image`.

## Tareas

1. Actualizar el estilo del botón de menú en `src/css/styles.css` para mostrar el icono abierto cuando `aria-expanded="true"`.
   - Comprobación: el CSS contiene la regla con `sidenav-menu-open.svg` y no afecta otros selectores.
2. Verificar el build con `pnpm build`.
   - Comprobación: el comando termina sin errores y el sitio se genera en `dist/`.
