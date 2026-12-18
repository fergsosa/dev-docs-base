# 026 — Subsecciones de navegación

## Spec

### Qué cubre esta etapa

Agregar subsecciones al menú de navegación: el build recorre las carpetas anidadas
dentro de una categoría de `content/`, publica sus documentos en
`dist/<carpeta>/<subcarpeta>/<slug>.html` y muestra cada subcarpeta como un
acordeón dentro de la categoría en el sidebar.

### Por qué

Hoy `collectPages` solo lee los `.md` directos de cada categoría, así que las
carpetas anidadas se ignoran y no aparecen en el menú. La spec 006 preveía
subcategorías pero quedaron fuera de alcance; esta etapa cierra ese pendiente
sin índice manual: basta crear la carpeta.

### Decisiones tomadas

- Cada subcarpeta se publica como carpeta real en `dist/`:
  `dist/<carpeta>/<subcarpeta>/<slug>.html`.
- Prefijo numérico opcional en la subcarpeta para fijar el orden; se elimina del
  título visible y de la URL.
- Anidamiento recursivo, sin límite artificial de profundidad.
- El ejemplo del cambio es ilustrativo: no se crean carpetas ni documentos de
  prueba.

### Resultado esperado comprobable

- Un `.md` en `content/<carpeta>/<subcarpeta>/` genera
  `dist/<carpeta>/<subcarpeta>/<slug>.html`.
- El sidebar muestra la categoría con sus documentos y, dentro, la subsección
  como acordeón con sus documentos.
- Al abrir una página anidada se resalta su enlace y se expanden la categoría y
  todas sus subcarpetas ancestoras.
- El buscador filtra y abre correctamente documentos anidados; con el campo
  vacío se restaura la navegación.
- Los enlaces y assets siguen siendo relativos (funcionan bajo `/<repo>/`) y
  `pnpm build` termina sin errores ni colisiones.

### Casos límite y fuera de alcance

- `archivo.md` puede repetirse en la categoría y en la subcarpeta: al tener
  rutas distintas ya no colisiona.
- Subcarpeta sin prefijo: va después de las numeradas, en orden alfabético,
  igual que las categorías.
- Anidamiento a cualquier profundidad; el prefijo nunca aparece en título ni
  en URL.
- Fuera de alcance: títulos visibles distintos del nombre de carpeta,
  frontmatter y cambios de diseño ajenos al segundo nivel.

## Plan

- `scripts/build.js`: recorrido recursivo, ruta de salida por página, `base`
  según profundidad, imágenes relativas a la página, árbol y HTML de navegación
  anidados, e índice de búsqueda con la URL completa.
- `src/js/modules/nav.js`: abrir todos los acordeones ancestoras del enlace
  activo, incluida la función usada al cambiar de tema.
- `src/js/modules/search.js`: ajustar el filtrado para acordeones anidados si
  hace falta.
- `src/css/styles.css`: indentación y chevrón del segundo nivel; aplicar la
  skill `my-css` leyendo `references/reglas.md` antes de escribir estilos.
- `README.md` y `AGENTS.md`: convención de subcarpetas, orden por prefijo y la
  nueva forma de URL.
- `MEMORY.md`: registrar la spec y sus pendientes.

Aplicar también la skill `my-js-v2` en los cambios de JavaScript, según las
convenciones del proyecto.

## Tareas

1. Recorrer `content/` de forma recursiva en `scripts/build.js` y guardar la
   ruta relativa de salida de cada página.
   - Comprobación: los `.md` de subcarpetas se incluyen en el build.
2. Ajustar salida, `base` y resolución de imágenes en `scripts/build.js` para
   profundidad variable.
   - Comprobación: `dist/<carpeta>/<subcarpeta>/<slug>.html`, enlaces e imágenes
     con rutas correctas.
3. Generar el árbol y el HTML de navegación con acordeones anidados.
   - Comprobación: la subcarpeta aparece dentro de su categoría con el título
     derivado de su nombre.
4. Actualizar `nav.js` para expandir todos los ancestros del enlace activo.
   - Comprobación: página anidada abre categoría y subcarpeta, y marca
     `is-active`/`aria-current`.
5. Revisar `search.js` con acordeones anidados.
   - Comprobación: buscar un documento anidado muestra y abre sus acordeones;
     vaciar restaura el estado previo.
6. Estilizar el segundo nivel en `src/css/styles.css`.
   - Comprobación: jerarquía visual clara en escritorio y móvil.
7. Actualizar `README.md`, `AGENTS.md` y `MEMORY.md`.
   - Comprobación: documentación y estado reflejan la nueva convención.
8. Correr `pnpm build` y verificar `dist/`, `search-index.json` y el sidebar en
   navegador.
   - Comprobación: build limpio y navegación funcional.
