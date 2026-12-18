# 028-formato-md

## Spec

Homogeneizar el formato Markdown de los 27 documentos de `content/` tomando
`content/03-backend-y-servidores/Herramientas-Back/express-fileupload.md` como
referencia.

Resultado esperado, comprobable:

- Los tres niveles de «Conceptos Claves» aparecen como `### 🟢 BÁSICO`,
  `### 🟡 INTERMEDIO` y `### 🔴 AVANZADO`.
- Los encabezados `## ¿Para qué se usa?`, `## ¿Qué puedo construir con …?` y
  `## ¿Cuándo es más conveniente usarlo?` no llevan numeración.
- Las secciones «Conceptos relacionados», «Herramientas recomendadas»,
  «Snippets rápidos», «Comandos» y «Conceptos Claves» usan la misma estructura
  de subtítulos y bloques de código que el documento de referencia.

Casos límite y fuera de alcance:

- No se crean secciones que un documento no tiene.
- No se cambia el fondo del contenido; solo el markup que lo envuelve.
- Los `??` de `jwt.md` se normalizan a `?` al quitar la numeración.

## Plan

- `content/**/*.md`: ajustes de markup únicamente.
- `specs/028-formato-md.md`: Spec, Plan y Tareas.
- `MEMORY.md`: feature cerrada y última spec actualizada.

## Tareas

1. [x] Inventariar los patrones actuales y confirmar la lista de archivos. Comprobación: resumen por archivo.
2. [x] Pasar a mayúsculas los tres niveles en los 24 archivos que los tienen. Comprobación: búsqueda sin coincidencias en minúsculas.
3. [x] Quitar la numeración a los encabezados de pregunta en los 14 archivos afectados. Comprobación: búsqueda sin coincidencias; `??` normalizado en `jwt.md`.
4. [x] Homogeneizar el markup de las cinco secciones en los archivos que las contienen. Comprobación: `verify.cjs` sin violaciones; tablas convertidas sin perder texto.
5. [x] Verificar con `pnpm build` y resumir cambios. Comprobación: build sin errores (28 páginas) y `git diff --stat` revisado.
