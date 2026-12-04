# 012 - Busqueda por nombre

## Spec

### Que cubre
Ajustar el filtro del sidebar para que busque documentos por nombre/titulo.

### Por que
Hoy el buscador compara contra titulo y contenido completo del documento. Eso devuelve resultados no relacionados: por ejemplo, buscar `react` muestra documentos que solo lo mencionan en el cuerpo.

### Resultado esperado
- Al escribir `react`, `node`, `zod`, `redux` o `axios`, solo aparecen documentos cuyo titulo coincide con el termino.
- Un termino que antes coincidia solo por contenido ya no muestra ese documento.
- Con el campo vacio se muestra la navegacion completa.
- Las categorias sin coincidencias se ocultan y las que tienen coincidencias se abren.

### Casos limite y fuera de alcance
- El filtro sigue sin distinguir mayusculas ni acentos.
- "Nombre" se interpreta como el titulo del documento (el que se muestra en la navegacion).
- Fuera de alcance: buscar por categoria/slug, resaltado de coincidencias, cambios visuales del buscador.

## Plan

- `scripts/build.js`: generar `search-index.json` solo con metadatos de nombre (`title`, `area`, `areaTitle`, `url`) y quitar la extraccion de texto del contenido.
- `src/js/modules/search.js`: cargar/validar el indice por titulo y filtrar solo por nombre.
- `AGENTS.md`: actualizar la convencion del buscador para reflejar que filtra por titulo/nombre.

## Tareas

1. Ajustar `scripts/build.js` para emitir el indice sin `text` y eliminar el codigo de extraccion de texto que quede sin uso.
   - Comprobar: `pnpm build` genera `dist/search-index.json` con entradas sin campo `text`.
2. Ajustar `src/js/modules/search.js` para filtrar unicamente por titulo normalizado.
   - Comprobar: un termino que coincide por titulo muestra el documento; uno que coincide solo por contenido no.
3. Actualizar `AGENTS.md` con la convencion real del buscador.
   - Comprobar: la descripcion indica filtro por titulo/nombre y la estructura real del indice.
