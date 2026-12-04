# 010 — Buscador de documentos

## Spec

### Qué cubre esta etapa

Agregar un buscador en el sidebar que filtre la navegación existente por título y contenido de
los documentos, y generar durante el build un índice que alimente esa búsqueda.

### Por qué

Se busca mejorar la lectura y la navegación sin perder la estructura por categorías: el
usuario puede recorrer los acordeones o escribir para quedarse solo con los documentos que
coinciden. El sitio sigue siendo estático: el índice es un archivo generado y no se agregan
dependencias, servidor ni peticiones externas.

### Decisiones tomadas

- Se conserva la navegación por acordeones, el documento activo y la apertura automática de
  su categoría.
- El buscador reemplaza al título «Navegación»: input con icono `search` y placeholder
  «Filtrar», colocado encima de la navegación.
- Con el campo vacío se muestra la navegación completa, en su estado normal.
- Al escribir, se filtran los enlaces de la navegación; no se crea una lista de resultados
  aparte.
- La búsqueda ignora mayúsculas y acentos, y con varias palabras exige que todas aparezcan
  en el título o en el contenido del documento.
- Las categorías sin coincidencias se ocultan; las que tienen coincidencias se abren. Al
  vaciar el campo se restaura el estado de apertura que tenían antes de filtrar.
- Se muestra un estado con el número de documentos coincidentes o «Sin resultados.».
- El índice se publica como `dist/search-index.json` y se descarga una sola vez, al empezar
  a buscar. Cada entrada guarda `title`, `area`, `areaTitle`, `url` y `text` sin HTML.
- Cada enlace de la navegación lleva su URL relativa a la raíz (`data-nav-url`) para
  emparejarlo con el índice.

### Resultado esperado comprobable

- El sidebar muestra el campo con icono de lupa y «Filtrar» encima de la navegación.
- La navegación completa sigue visible con el campo vacío; los acordeones y el enlace activo
  funcionan como antes.
- `pnpm build` genera `dist/search-index.json` con una entrada por documento, sin etiquetas
  HTML en `text`.
- Al escribir, solo quedan los documentos cuyo título o contenido contiene todas las
  palabras; sus categorías se abren y las vacías se ocultan.
- La búsqueda no distingue mayúsculas ni acentos y funciona igual desde la raíz que desde una
  categoría.
- Sin coincidencias se muestra «Sin resultados.» y la navegación queda filtrada.
- Al vaciar el campo se restaura la navegación completa y el estado previo de los acordeones.
- El índice se descarga una sola vez y los errores de carga se informan sin romper la
  navegación.

### Casos límite y fuera de alcance

- Sin búsqueda difusa, sin sinónimos y sin resaltado de coincidencias.
- No se indexan imágenes ni el HTML generado; el texto sale del Markdown.
- No se modifica el índice derecho «En esta página», el layout de columnas ni la portada.
- No se agregan dependencias, frameworks ni bundlers.

## Plan

- `scripts/build.js`: restaurar el árbol de navegación en la plantilla y agregar
  `dist/search-index.json` con el texto plano de cada documento.
- `src/templates/page.html`: poner el buscador encima de la navegación, en lugar del título
  «Navegación», y restaurar el `<nav>`.
- `src/js/modules/search.js` (nuevo): cargar el índice y filtrar los enlaces de la navegación;
  ocultar categorías vacías, abrir las coincidentes y restaurar el estado al vaciar.
- `src/js/modules/nav.js`: conservar la interactividad de acordeones y el enlace activo.
- `src/js/main.js`: iniciar la navegación y el buscador.
- `src/css/styles.css`: estilos del buscador y estados de filtrado, manteniendo los de
  navegación.
- `AGENTS.md`, `MEMORY.md`: reflejar el buscador que filtra la navegación.
- `specs/010-buscador-documentos.md` (nuevo): guardar esta especificación.

## Tareas

1. Restaurar la navegación en el build y en la plantilla.
   - Comprobación: `dist/` vuelve a tener categorías, enlaces y enlace activo; cada enlace
     lleva `data-nav-url`.
2. Generar `dist/search-index.json` en el build con una entrada por página.
   - Comprobación: el archivo existe, tiene todas las páginas y `text` sin etiquetas HTML.
3. Implementar el filtrado de la navegación en `search.js`.
   - Comprobación: al escribir se ocultan enlaces y categorías sin coincidencias; las
     coincidentes se abren; vacío restaura todo.
4. Conservar `nav.js` y conectar ambos módulos en `main.js`.
   - Comprobación: los acordeones siguen abriendo/cerrando y el enlace activo se mantiene.
5. Ajustar estilos del input, el estado y los elementos ocultos por el filtro.
   - Comprobación: el sidebar mantiene buscador, navegación y borde; funciona en móvil.
6. Ejecutar `pnpm build` y revisar la salida.
   - Comprobación: build sin errores, índice generado, navegación y buscador en todas las
     páginas.
7. Actualizar `AGENTS.md`, `MEMORY.md` y guardar la spec.
   - Comprobación: estructura, convenciones y pendientes coherentes con el cambio.
