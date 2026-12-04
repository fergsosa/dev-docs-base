# 004 — Categorías automáticas

## Spec

### Qué cubre esta etapa

Simplificar el alta de categorías: agregar una categoría debe consistir únicamente en crear
una carpeta dentro de `content/` y colocar dentro sus archivos `.md`. No se debe registrar
la categoría ni editar el generador.

Además, el nombre visible de cada categoría se deriva de la carpeta con mayúsculas tipo
título y conectores en minúscula, y las categorías se ordenan alfabéticamente.

### Por qué

La etapa 003 dejó una lista `AREA_ORDER` en `scripts/build.js` que había que editar para
intercalar una categoría nueva. Eso contradice la idea de que el contenido se organice solo
creando carpetas y documentos.

### Decisiones tomadas

- Orden alfabético automático: se elimina `AREA_ORDER`; cualquier carpeta nueva se detecta y
  se ordena con las demás.
- Nombre visible tipo título: `bases-de-datos` → «Bases de Datos», `frontend-y-frameworks`
  → «Frontend y Frameworks». Los conectores (`y`, `de`, `del`, `la`, `el`, `los`, `las`) van
  en minúscula.
- La portada (`index.md`) sigue apareciendo primero.
- Las URLs no cambian: solo el orden y las etiquetas visibles.

### Resultado esperado comprobable

- Crear `content/<categoria>/01-documento.md` y ejecutar `pnpm build` genera
  `dist/<categoria>/documento.html` sin tocar código.
- La categoría nueva aparece en la navegación en su posición alfabética, con nombre tipo
  título.
- Las ocho páginas actuales (portada, documento transversal, cinco categorías y documentos
  existentes) se siguen generando.
- No queda ninguna referencia a `AREA_ORDER`.

### Casos límite y fuera de alcance

- Los `.md` deben estar directamente dentro de la carpeta de categoría; las subcarpetas
  siguen fuera de alcance hasta la etapa 05.
- El nombre visible no admite tildes ni siglas personalizadas: se deriva de la carpeta.
- No se rediseña la navegación ni se agrupan varias páginas de una misma categoría.

## Plan

- `specs/004-categorias-automaticas.md` (nuevo): guardar esta especificación.
- `scripts/build.js`: eliminar `AREA_ORDER` y `getAreaOrder`; ordenar por área alfabéticamente
  y aplicar mayúsculas tipo título en `formatArea`.
- `README.md`: explicar que una categoría nueva es solo una carpeta con sus `.md`.
- `AGENTS.md`: quitar la referencia a `AREA_ORDER` y documentar el orden alfabético.
- `MEMORY.md`: registrar la spec 004 y sus pendientes.

## Tareas

1. Simplificar el orden en `scripts/build.js`: eliminar `AREA_ORDER` y ordenar por área
   alfabéticamente, manteniendo la portada primero.
   - Comprobación: el código no menciona `AREA_ORDER` y el build sigue generando las páginas.
2. Aplicar mayúsculas tipo título en `formatArea`.
   - Comprobación: la navegación muestra «Bases de Datos» y «Lenguajes y Sintaxis».
3. Actualizar `README.md` y `AGENTS.md` con el alta por carpeta y el orden alfabético.
   - Comprobación: ambos documentos explican que no hay que registrar la categoría.
4. Verificar con una categoría temporal.
   - Comprobación: `dist/prueba-categoria/prueba.html` existe y «Prueba Categoria» aparece en
     orden alfabético; luego se elimina la carpeta y se reconstruye.
5. Actualizar `MEMORY.md`.
   - Comprobación: la spec 004 queda registrada y los pendientes resueltos se eliminan.
