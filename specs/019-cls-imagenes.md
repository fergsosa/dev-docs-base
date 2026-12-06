# 019 — CLS de imágenes

## Spec

### Qué cubre esta etapa

Eliminar el Layout Shift (CLS) que producen las imágenes del contenido al cargar,
reservando su espacio real antes de que el navegador las descargue. En el build se lee
el tamaño intrínseco de las imágenes locales y se emiten `width` y `height` en el
`<img>`, junto con carga diferida para las que no son portada.

### Por qué

Las portadas AVIF (1050×530) se insertan sin dimensiones; mientras cargan, el
navegador desconoce su altura y empuja el texto, el índice y el footer. Con
`width`/`height` reserva la caja usando el ratio intrínseco y el CLS de imágenes
queda en ~0.

### Resultado esperado comprobable

- Toda imagen local generada en `dist/` incluye `width` y `height` reales
  (ej.: `width="1050" height="530"`).
- La primera imagen de cada página no lleva `loading="lazy"` y lleva
  `fetchpriority="high"`; el resto lleva `loading="lazy"` y `decoding="async"`.
- `pnpm build` termina OK.
- En DevTools, con caché deshabilitada, recargar una página con portada no desplaza
  el contenido.

### Casos límite y fuera de alcance

- Imágenes externas (la del documento Markdown): no se conoce su tamaño; quedan con
  `loading="lazy"` y `decoding="async"`, sin `width`/`height`.
- No se toca el CSS de layout ni el reset; `img { max-width: 100%; height: auto }` ya
  respeta el ratio con los atributos.
- No se aplican `.op-render`, `.op-card` ni `.op-pd`: `content-visibility` con
  `contain-intrinsic-size: 100vh` inventa alturas y rompe el salto a anclas; `contain:
  content` no aporta sin cards; `contain: strict` recortaría tablas y bloques `<pre>`.
- El salto mínimo por `font-display: swap` queda fuera de esta etapa.

## Plan

- `scripts/build.js`:
  - Extraer las referencias `![alt](src)` del Markdown de cada página.
  - Resolver las rutas locales contra `src/` (lo que el build copia a `dist/`) y leer
    el tamaño intrínseco (AVIF vía caja `ispe`, PNG vía `IHDR`, JPEG vía `SOF`).
  - Agregar un renderer `image` que emita `width`/`height`, `loading`, `decoding` y
    `fetchpriority` en la primera imagen.

## Tareas

1. Agregar en `scripts/build.js` la lectura de dimensiones por extensión
   (AVIF/PNG/JPEG) y su resolución de ruta local.
   - Comprobación: un script de prueba imprime `1050x530` para `bcrypt.avif`.
2. Implementar el renderer `image` con atributos de tamaño y carga.
   - Comprobación: el HTML generado de una página incluye `width`, `height`, `loading`
     y `decoding`.
3. Ajustar `collectPages`/`renderMarkdown` para pasar las dimensiones al renderer.
   - Comprobación: build sin errores y sin imágenes locales sin tamaño.
4. Ejecutar `pnpm build` y revisar `dist/`.
   - Comprobación: `grep` en `dist/` muestra los atributos en las portadas y la primera
     imagen sin `lazy`.
5. Actualizar `MEMORY.md`.
   - Comprobación: refleja la spec 019 y el cambio.
