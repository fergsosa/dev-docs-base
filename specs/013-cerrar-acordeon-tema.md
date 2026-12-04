# 013 - Cerrar acordeon tema

## Spec

### Qué cubre esta etapa

Al cambiar de tema (claro/oscuro) **o** al cargar/recargar una sección del sitio, los acordeones del sidebar se comportan de forma coherente:

- **Cambio de tema:** todos los acordeones se cierran y solo se reabre el que contiene el enlace activo (el documento que se está viendo).
- **Cambio de sección (navegación):** al navegar a otra página (recarga), el acordeón del documento activo se mantiene/abre automáticamente; los demás se cierran.

### Por qué

- Al cambiar de tema, los acordeones conservaban su estado anterior, lo que resultaba desconcertante.
- Al navegar entre secciones, la recarga de página dejaba todos los acordeones cerrados, perdiendo el contexto de dónde se estaba.

### Decisiones tomadas

- El acordeón que permanece abierto es el que contiene el enlace activo (mismo criterio que ya usa `setActiveLink` y `cerrarAcordeonesYAbrirActivo`).
- Si no hay enlace activo (página raíz), se cierran todos los acordeones.
- Se reutiliza la lógica existente; no se duplica código.

### Resultado esperado comprobable

- **Cambio de tema:** al hacer clic en el botón claro/oscuro, todos los `<details class="nav-category">` cierran (`open=false`, se quita `is-open`) y solo se abre el que contiene el enlace activo del documento actual.
- **Cambio de sección:** al recargar la página tras navegar a otra área, el acordeón de esa área se queda abierto y los demás cerrados.
- **Página raíz:** al no tener documento activo, todos los acordeones quedan cerrados.

### Casos límite y fuera de alcance

- No se toca el buscador ni su filtrado.
- No se agrega sincronización entre pestañas.
- No se cambian los estilos ni la animación del chevron.

## Plan

- `src/js/modules/nav.js`: reescribir `setActiveLink` para cerrar todos los acordeones después del bucle y abrir solo el del activo (arregla bug donde un enlace no-activo posterior podía cerrarlo). Ya está incluido.
- `src/js/modules/theme.js`: `cerrarAcordeonesYAbrirActivo` ya llama a la función al cambiar de tema (cambiado en la tarea 2).
- `src/js/main.js`: sin cambios (ya importa ambos módulos).
- `MEMORY.md`: registrar el nuevo comportamiento verificado.
- `specs/013-cerrar-acordeon-tema.md` (nuevo): guardar esta especificación.

## Tareas

1. ✅ Arreglar `setActiveLink` en `nav.js` para que cierre todos los acordeones después del bucle y abra solo el del activo (evita bug de enlace no-activo posterior).
   - Comprobación: build exitoso y `dist/js/modules/nav.js` incluye el nuevo `setActiveLink`.
2. ✅ `cerrarAcordeonesYAbrirActivo` ya llamado desde `theme.js` al cambiar de tema.
   - Comprobación: build exitoso.
3. Ejecutar `pnpm build` y revisar la salida.
   - Comprobación: build sin errores (26 páginas).
4. Actualizar `MEMORY.md`.
   - Comprobación: figura la spec 013 y pendientes actualizados.
