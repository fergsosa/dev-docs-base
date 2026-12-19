# 031 Optimizar carga

## Spec

Reducir el peso y el número de viajes necesarios para mostrar una página, sin
cambiar la apariencia ni añadir dependencias.

Resultado esperado, comprobable sin stack ni archivos:

- El HTML generado no precarga fuentes ni enlaza el favicon ICO pesado.
- Los dos CSS se piden en paralelo, sin una cadena de `@import`.
- Las fuentes instaladas localmente se usan antes que las descargadas.
- Las recargas en el servidor local revalidan en vez de transferir todo de nuevo.

Casos límite y fuera de alcance:

- No se convierten fuentes a WOFF2 ni se cambia la tipografía.
- No se mueve la navegación generada en el build al cliente.
- No se limpian los assets sin uso ni se corrige la referencia rota de
  `imagemagick.avif` (queda como pendiente aparte).

## Plan

- `page.html`: quitar los dos `<link rel="preload">` de TTF y el
  `<link rel="icon">` del ICO; añadir `<link rel="stylesheet">` de
  `base-styles.css` antes de `styles.css`.
- `styles.css`: eliminar `@import "./base-styles.css";`.
- `base-styles.css`: anteponer `local(...)` a `url(...)` en los tres
  `@font-face`.
- `serve.js`: ETag basado en tamaño + mtime, `Cache-Control: no-cache` y
  respuesta `304` a `If-None-Match`.

## Tareas

1. Editar `page.html` y `styles.css`. Comprobar: `pnpm build` y que
   `dist/index.html` no contenga `preload` ni `favicon.ico` y tenga dos
   `<link rel="stylesheet">`; `dist/css/styles.css` no empieza con `@import`.
2. Reordenar `local()` en `base-styles.css`. Comprobar: el CSS generado lista
   `local()` antes que `url()` y las páginas se ven igual con y sin Inter
   instalada.
3. Añadir caché condicional en `serve.js`. Comprobar: `pnpm serve`, primera
   petición `200`, segunda con `If-None-Match` → `304`; tras `pnpm build` el
   ETag cambia.
4. Verificación final. Comprobar: build limpio de 28 páginas, navegación,
   buscador, tema, índice y copiar código intactos y comparativa de tamaños
   antes/después.
