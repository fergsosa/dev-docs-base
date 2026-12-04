# 006 — Navegación jerárquica

## Spec

### Qué cubre esta etapa

Implementar el Sidebar con acordeones multinivel: generar categorías desde los directorios de `content/`, mostrar documentos y subcategorías, implementar acordeones expandibles/contraíbles, permitir niveles anidados, resaltar el documento activo, abrir automáticamente las categorías del documento actual y generar enlaces de navegación.

### Por qué

La etapa 005 dejó una navegación plana en el sidebar. Esta etapa añade la jerarquía con acordeones para organizar varios documentos por categoría y navegar entre niveles.

### Decisiones tomadas

- El build genera un árbol de navegación a partir de las carpetas de `content/` y sus archivos `.md`.
- Cada categoría es un acordeón; los documentos son enlaces dentro de él.
- El documento activo se resalta y su categoría (y ancestros) se abren automáticamente.
- Los enlaces son relativos para funcionar bajo `/<repo>/` en GitHub Pages.
- La interactividad de acordeones vive en JavaScript vanilla.

### Resultado esperado comprobable

- Cada página muestra en el sidebar los acordeones de categoría con sus documentos.
- Al hacer clic en un acordeón se expande/contrae su lista de documentos.
- El documento actual está resaltado y su categoría (y ancestros) están expandidos.
- Los enlaces de navegación apuntan a las páginas generadas con rutas relativas correctas.
- `pnpm build` genera todas las páginas sin errores.

### Casos límite y fuera de alcance

- Las subcategorías (carpetas anidadas dentro de categorías) siguen sin soportarse por el build; quedan para la etapa 07.
- No se agrega búsqueda, tema oscuro ni menú móvil desplegable.

## Plan

- `specs/006-navegacion-jerarquica.md` (nuevo): guardar esta especificación.
- `scripts/build.js`: generar el árbol de navegación jerárquica, marcar la página activa y renderizar el HTML de acordeones del sidebar.
- `src/templates/page.html`: estructura del sidebar con atributos `data-*` para el JS.
- `src/js/modules/nav.js` (nuevo): interactividad de acordeones, resaltado de activo y apertura automática de categorías.
- `src/js/main.js`: importar e iniciar el nuevo módulo de navegación.
- `src/css/styles.css`: estilos de acordeones, niveles anidados y documento activo.
- `AGENTS.md`: documentar la navegación jerárquica y los acordeones.
- `MEMORY.md`: registrar la spec 006 y sus pendientes.

## Tareas

1. Generar el árbol de navegación jerárquica en `scripts/build.js`.
   - Comprobación: el build agrupa documentos por categoría y la navegación muestra categorías como acordeones.
2. Renderizar el HTML de acordeones con niveles anidados en el sidebar.
   - Comprobación: cada categoría tiene un botón de acordeón y una lista de documentos/subcategorías.
3. Implementar JS de acordeones (expandir/contraer) y apertura automática de la categoría activa.
   - Comprobación: al abrir una página, su categoría está expandida y el documento activo resaltado.
4. Estilizar acordeones, niveles anidados y documento activo en CSS.
   - Comprobación: la navegación se ve jerárquica y el enlace activo se distingue.
5. Importar el módulo de navegación en `main.js` y verificar el build completo.
   - Comprobación: `pnpm build` genera todas las páginas y la navegación funciona.
6. Actualizar `AGENTS.md` y `MEMORY.md`.
   - Comprobación: la documentación refleja la navegación jerárquica y la spec queda registrada.
