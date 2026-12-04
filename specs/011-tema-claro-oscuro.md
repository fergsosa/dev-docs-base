# 011 — Tema claro y oscuro

## Spec

### Qué cubre esta etapa

Agregar un tema oscuro al sitio, con un botón en el header para alternar entre claro y oscuro.
La preferencia se guarda en `localStorage`; si no hay preferencia guardada, se usa la del
sistema operativo.

### Por qué

La documentación se lee durante sesiones largas y hoy solo existe el tema claro. Se resuelve
sin dependencias, con tokens CSS y un módulo JS, manteniendo el sitio estático.

### Decisiones tomadas

- CSS claro por defecto; oscuro con `data-theme="dark"` en `<html>`, según la regla de `my-css`.
  El arranque elige claro u oscuro según la preferencia guardada o la del sistema.
- Los tokens oscuros redefinen fondo, superficie, borde, texto, texto atenuado, primario y sombra.
- El botón va en el header, junto a la marca, con icono `moon` en claro y `sun` en oscuro.
- Un script mínimo en `<head>` fija el tema antes de cargar el CSS para evitar el destello claro
  al abrir en oscuro.
- `theme.js` alterna el tema, guarda la elección y actualiza `aria-label` y `aria-pressed`.
- Sin escucha de cambios del sistema posteriores a la carga; sin transición animada de colores.

### Resultado esperado comprobable

- El header muestra un botón accesible que alterna claro/oscuro.
- Al recargar se conserva la preferencia guardada.
- Sin preferencia guardada, se respeta `prefers-color-scheme`.
- Todos los textos, bordes, fondos, código y controles se leen correctamente en ambos temas.
- El índice, la navegación y los iconos existentes siguen visibles en oscuro.

### Casos límite y fuera de alcance

- Sin selector de tres estados (claro/oscuro/sistema).
- Sin sincronización entre pestañas ni escucha de cambios del sistema.
- Sin cambio de imágenes o portadas según el tema.
- Sin soporte específico sin JavaScript: el sitio queda en claro.

## Plan

- `src/css/base-styles.css`: tokens del tema oscuro en `html[data-theme="dark"]` y
  `color-scheme: dark`; `--control-height` para que `--header-height` coincida con la altura
  real del botón.
- `src/templates/page.html`: script de arranque del tema y botón `data-theme-toggle` en el header.
- `src/js/modules/theme.js` (nuevo): leer el tema actual, alternarlo, persistirlo y actualizar
  el botón.
- `src/js/main.js`: importar e iniciar `initTheme`.
- `src/css/styles.css`: header en flex y estilos del botón e iconos.
- `MEMORY.md`: registrar la spec y el pendiente de prueba manual.
- `specs/011-tema-claro-oscuro.md` (nuevo): guardar esta especificación.

## Tareas

1. Definir los tokens del tema oscuro.
   - Comprobación: `html[data-theme="dark"]` redefine los tokens acordados; el tema claro no
     cambia.
2. Agregar el script de arranque y el botón en la plantilla.
   - Comprobación: `dist/` incluye el botón con `data-theme-toggle` y el tema se fija antes
     del CSS.
3. Crear `theme.js` y conectarlo en `main.js`.
   - Comprobación: el click alterna `data-theme`, persiste en `localStorage` y actualiza
     `aria-label`/`aria-pressed`.
4. Estilar el botón y sus iconos.
   - Comprobación: header alineado, luna en claro, sol en oscuro y foco visible.
5. Ajustar `--header-height` con `--control-height`.
   - Comprobación: el header sticky y los saltos de encabezado usan la altura real del header.
6. Ejecutar `pnpm build` y revisar la salida.
   - Comprobación: build sin errores y páginas generadas con el botón.
7. Actualizar `MEMORY.md`.
   - Comprobación: figura la spec 011 y el pendiente de revisión visual.
