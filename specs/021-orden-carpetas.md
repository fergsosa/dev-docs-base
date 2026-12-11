# 021 — Orden de carpetas

## Spec

Qué se necesita: controlar el orden de las categorías del sidebar (carpetas de
`content/`) sin mantener un índice manual. Se usa un prefijo numérico en el nombre de la
carpeta (`01-lenguajes-y-sintaxis`), igual que ya se hace con los archivos.

Por qué: hoy las categorías se ordenan alfabéticamente y no hay forma de fijar un orden
de lectura. El prefijo reutiliza la convención existente de los documentos y evita un
archivo de configuración paralelo.

Resultado esperado:

- Las categorías aparecen en el sidebar en el orden de su prefijo numérico.
- El prefijo no aparece en la URL, en el título del sidebar ni en `search-index.json`.
- Las URLs actuales de las categorías se conservan (`dist/bases-de-datos/*.html`).

Casos límite:

- Carpeta sin prefijo: va después de las numeradas, en orden alfabético.
- Prefijos repetidos: se desempata por nombre de carpeta.

Queda fuera: títulos visibles distintos del nombre de carpeta; reordenar documentos
raíz (ya funciona con el prefijo del archivo).

## Plan

- Renombrar carpetas de `content/`:

  - `lenguajes-y-sintaxis` → `01-lenguajes-y-sintaxis`
  - `frontend-y-frameworks` → `02-frontend-y-frameworks`
  - `backend-y-servidores` → `03-backend-y-servidores`
  - `bases-de-datos` → `04-bases-de-datos`
  - `herramientas-de-desarrollo` → `05-herramientas-de-desarrollo`

- `scripts/build.js`:
  - Helper para quitar el prefijo numérico de la carpeta.
  - `collectPages`: guardar `dir` (carpeta real, para leer archivos) y `area` (sin
    prefijo, para URL y título).
  - Ordenar por prefijo de carpeta, luego por nombre de carpeta.
- `AGENTS.md`: convención de categorías y orden.
- `MEMORY.md`: estado de la spec.

## Tareas

1. Renombrar las 5 carpetas con `git mv` — comprobar con `dir content`.
2. Agregar helper y campos `dir`/orden de carpeta en `collectPages` — el build lee los
   `.md` sin fallar.
3. Ajustar el orden de categorías en `collectPages`/`buildNavTree` — sidebar 01→05.
4. Correr `pnpm build` — `dist/` sin carpetas con prefijo, HTML en su lugar y
   `search-index.json` con `"area": "bases-de-datos"`.
5. Actualizar `AGENTS.md` y `MEMORY.md`.
