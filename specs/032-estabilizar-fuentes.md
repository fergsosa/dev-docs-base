# 032 Estabilizar fuentes

## Spec

Evitar que el peso y el ancho del texto cambien durante la carga, conservando
exactamente el diseño actual con Inter 18pt.

Resultado esperado, comprobable sin stack ni archivos:

- Inter se usa desde el primer render cuando está disponible; si la red va
  lenta, el texto provisional ocupa el mismo espacio y termina en Inter sin
  salto de peso.
- El diseño final (familia, pesos, tamaños) no cambia respecto a la versión
  anterior.
- Con caché, las dos fuentes están listas antes del primer render.

Casos límite y fuera de alcance:

- No se cambia la familia, los pesos, los colores ni la tipografía mono.
- No se sustituye la fuente: los WOFF2 se generan desde los TTF actuales.
- No se modifica el build ni se añaden dependencias al proyecto.
- Esta spec reemplaza el punto de `031` que prohibía precargar fuentes.

## Plan

- `src/font/`: nuevos `Inter_18pt-Regular.woff2` e
  `Inter_18pt-SemiBold.woff2`, generados desde los TTF existentes sin alterar
  los contornos.
- `src/css/base-styles.css`: las dos caras de Inter apuntan a los WOFF2
  (manteniendo `local()` delante), pasan a `font-display: swap` y se añade un
  `@font-face` de fallback con métricas ajustadas.
- `src/templates/page.html`: dos `<link rel="preload">` de las fuentes Inter
  con `as="font"`, `type="font/woff2"` y `crossorigin`.
- `scripts/serve.js`: paso necesario detectado en la verificación; servir
  `.woff2` como `font/woff2` para que el servidor local no distorsione la
  prueba.
- `AGENTS.md`: actualizar la convención de fuentes y el resultado de `031`
  solo si se confirma en la verificación.

## Tareas

1. Generar los WOFF2 desde los TTF actuales con un conversor temporal fuera del
   stack, sin añadirlo a `package.json`. Comprobar: cabecera `wOF2` y menor
   tamaño que el TTF.
2. Actualizar `base-styles.css`, `page.html` y `serve.js`. Comprobar: `pnpm build`,
   `dist/index.html` con dos preloads de fuentes, `dist/css/base-styles.css`
   apuntando a `.woff2` y MIME `font/woff2` en local; Cascadia y el resto de
   estilos intactos.
3. Verificación visual en `pnpm dev`: sin cambio de peso en carga fría ni
   caliente; Inter visible en ambos casos; comparar con la versión anterior.
4. Verificación final: páginas, navegación, buscador, tema, índice y copiar
   código intactos. Actualizar `AGENTS.md` y `MEMORY.md` solo con lo comprobado.
