# Spec: favicons del sitio

## Spec

### Qué cubre

Implementar el conjunto completo de favicons e identidad del sitio en `public/` (SVG principal, ICO de compatibilidad, Apple touch icon, iconos PNG para Android y `site.webmanifest`) y conectar esas referencias en el HTML generado.

### Por qué

El sitio solo expone un favicon básico dentro de `src/img/`; faltan las variantes para Apple, Android y manifest, y una ubicación pública clara para los recursos de identidad del sitio.

### Resultado esperado comprobable

- Existen en `public/`: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` (180×180), `android-chrome-192x192.png` (192×192), `android-chrome-512x512.png` (512×512) y `site.webmanifest`.
- `site.webmanifest` declara nombre, colores e iconos Android con rutas públicas correctas relativas al propio manifest.
- Las páginas generadas incluyen referencias a favicon SVG/ICO, `apple-touch-icon`, `manifest` y `theme-color` usando rutas públicas `{{base}}...`.
- El build copia `public/` a la raíz de `dist/`, por lo que los recursos quedan servidos en la raíz del sitio.
- `pnpm build` termina correctamente y `dist/` contiene los archivos esperados.

### Casos límite y fuera de alcance

- No se rediseña el logo: se reutiliza la identidad actual del proyecto.
- No se modifican imágenes de contenido de `src/img/` ni la UI/CSS/JS existente.
- Los favicons antiguos de `src/img/` quedan sin usarse; no se eliminan en esta etapa.
- No se agrega dependencia nueva.

## Plan

- `public/favicon.svg`: icono SVG principal (nuevo archivo, basado en el favicon actual).
- `public/favicon.ico`: favicon ICO de compatibilidad (nuevo archivo).
- `public/apple-touch-icon.png`: icono Apple 180×180 (nuevo archivo).
- `public/android-chrome-192x192.png`: icono Android 192×192 (nuevo archivo).
- `public/android-chrome-512x512.png`: icono Android 512×512 (nuevo archivo).
- `public/site.webmanifest`: manifest con nombre e iconos Android (nuevo archivo).
- `src/templates/page.html`: agrega/actualiza referencias a favicon, apple-touch-icon, manifest y theme-color.
- `scripts/build.js`: copia `public/` a la raíz de `dist/`.
- `AGENTS.md`: actualiza estructura/convenciones para reflejar `public/` y la copia en el build.

## Tareas

1. Crear `public/` y agregar `favicon.svg` y `favicon.ico`.
   - Comprobación: los archivos existen en `public/`.
2. Generar `apple-touch-icon.png` (180×180), `android-chrome-192x192.png` (192×192) y `android-chrome-512x512.png` (512×512), y crear `site.webmanifest`.
   - Comprobación: los PNG tienen el tamaño correcto y `site.webmanifest` es JSON válido con rutas correctas.
3. Actualizar `src/templates/page.html` con las referencias de favicon, manifest, apple-touch-icon y theme-color.
   - Comprobación: la plantilla contiene los `<link>`/`<meta>` esperados con rutas `{{base}}...`.
4. Actualizar `scripts/build.js` para copiar `public/` a la raíz de `dist/`.
   - Comprobación: el código copia `public/` a `dist/`.
5. Actualizar `AGENTS.md` para documentar la carpeta `public/` y su salida en el build.
   - Comprobación: la estructura/comandos/convenciones mencionan `public/`.
6. Ejecutar `pnpm build` y verificar la salida en `dist/`.
   - Comprobación: build termina OK; `dist/` contiene los archivos de favicon/manifest en raíz y el HTML generado referencia las rutas correctas.
