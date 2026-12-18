# 027 - Rutas de imagen automáticas

## Spec

- **Qué cubre:** ajustar en el build las rutas relativas de imágenes del contenido Markdown según la profundidad de la página en `dist/`, para que las imágenes funcionen en categorías y subcarpetas sin escribir `../../` a mano.
- **Resultado esperado:** un `.md` en subcarpeta puede usar `../img/portada/x.avif` y el HTML generado en `dist/<categoria>/<subcarpeta>/pagina.html` referencia `../../img/portada/x.avif`; un `.md` de categoría sigue generando `../img/...`; las URLs externas/data no cambian; `pnpm build` termina sin error.
- **Fuera de alcance:** no reescribir enlaces entre documentos, no tocar rutas absolutas/externas (`http`, `https`, `data`, `#`), no cambiar otros assets que no sean `img/`, no modificar el runtime JS.

## Plan

- `scripts/build.js`: agregar normalización de rutas de imagen relativas que apuntan a `img/` en el HTML renderizado, usando el prefijo relativo de la página (`base`/profundidad) antes de inyectar el contenido.
- `content/02-frontend-y-frameworks/Herramientas-Front/*.md`, `content/03-backend-y-servidores/Herramientas-Back/*.md`: normalizar la autoría a `../img/...` (forma canónica única; el build la ajusta).
- `AGENTS.md`: actualizar convención para documentar que el autor escribe `../img/...` y el build la ajusta a la profundidad de salida.

## Tareas

1. Agregar en `scripts/build.js` la normalización de rutas de imagen relativas (`img/`) según profundidad y aplicarla al contenido renderizado. Comprobación: diff acotado y función usada en el flujo de render.
2. Actualizar la convención de imágenes en `AGENTS.md`. Comprobación: texto refleja autoría `../img/...` y ajuste automático en build.
3. Normalizar los 6 `.md` anidados a `../img/portada/...`. Comprobación: no quedan `../../img/` en `content/` y todos los `.md` con portada usan `../img/`.
4. Ejecutar `pnpm build`. Comprobación: comando finaliza sin error.
5. Verificar en `dist/` que una página de categoría use `../img/...` y una anidada use `../../img/...`, con `width`/`height` y archivos existentes. Comprobación: inspección de HTML generado y existencia de rutas.
