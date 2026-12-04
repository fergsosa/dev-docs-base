# 007 — Limpieza de contenido Markdown

## Spec

### Qué cubre esta etapa

Normalizar los documentos de `content/` que conservan restos de la plantilla anterior:

- Comentar las cabeceras clave-valor (frontmatter) para que no se rendericen como contenido.
- Unificar las rutas de imagen a `../../src/img/portada/...`.
- Eliminar la sección `# Temas` con su listado y los enlaces sueltos `[temas](#temas)`.

### Por qué

El generador no lee frontmatter, por lo que el bloque `--- clave: valor ---` aparece como texto y como línea horizontal al inicio de cada página. Además, la sección `# Temas` duplica el índice lateral que ya genera el build y las rutas de imagen están mezcladas (`../../img`, `../../img/src`, `../../src/img`), lo que rompe algunas portadas.

### Decisiones tomadas

- El frontmatter se comenta con `<!-- ... -->`, igual que en `Express.md`, `Node.md` y `MongoDB.md`; no se borra.
- Todas las referencias de portada usan `../../src/img/portada/<archivo>`.
- Se elimina el bloque `# Temas` completo (encabezado, lista y separador posterior) y se conserva el separador anterior.
- Se eliminan los enlaces sueltos `[temas](#temas)`, que quedarían sin destino.
- Las rutas de ejemplo de `Markdown.md` no se modifican porque son contenido didáctico.

### Resultado esperado comprobable

- Ningún documento de `content/` empieza con un bloque `---` sin comentar.
- Ninguna imagen de contenido apunta a una ruta distinta de `../../src/img/portada/`.
- No quedan encabezados `# Temas` ni enlaces `[temas](#temas)`.
- `pnpm build` genera las páginas sin errores y sin secciones Temas.

### Casos límite y fuera de alcance

- `content/index.md` y `content/herramientas-de-desarrollo/documentacion.md` no tienen cabecera ni sección Temas, así que no se editan.
- No se modifica el generador, la plantilla, los estilos ni el JavaScript.
- Las imágenes del sitio compilado siguen dependiendo de que el build copie `src/img` a `dist/`; eso queda como pendiente de otra etapa.

## Plan

- `specs/007-limpieza-contenido-md.md` (nuevo): guardar esta especificación.
- 25 archivos `.md` de `content/`: comentar cabeceras, unificar rutas de imagen y quitar la sección Temas.
- `MEMORY.md`: registrar la spec y sus pendientes.

## Tareas

1. Comentar las cabeceras clave-valor de los 25 documentos.
   - Comprobación: ningún archivo empieza con `---` sin `<!--`.
2. Normalizar las rutas de imagen a `../../src/img`.
   - Comprobación: la búsqueda de rutas `../../img` no devuelve resultados.
3. Quitar la sección `# Temas` y los enlaces `[temas](#temas)`.
   - Comprobación: la búsqueda de `# Temas` y `[temas](#temas)` no devuelve resultados.
4. Ejecutar `pnpm build`.
   - Comprobación: build sin errores y sin secciones Temas en el HTML generado.
5. Actualizar `MEMORY.md` con la spec y los pendientes manuales.
   - Comprobación: `Última spec` apunta a `specs/007-limpieza-contenido-md.md`.
