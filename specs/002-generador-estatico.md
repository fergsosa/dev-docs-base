# 002 — Generador estático

## Spec

### Qué cubre esta etapa

La etapa 02 del generador estático: detección automática de categorías (`content/<área>/`)
y documentos (`.md`), lectura de Markdown, conversión con Marked, aplicación de la
plantilla, generación de HTML en `dist/`, copia de recursos estáticos y limpieza previa
de `dist/`.

### Por qué

El proyecto ya tiene una implementación inicial del generador, pero falta comprobarla de
forma reproducible con contenido en áreas, verificar las rutas relativas y evitar que dos
documentos generen la misma página silenciosamente.

### Resultado esperado comprobable

- `pnpm build` termina sin errores y recrea `dist/` desde cero.
- `content/index.md` genera `dist/index.html`.
- `content/<área>/<NN-nombre>.md` genera `dist/<área>/<slug>.html`, sin el prefijo numérico.
- El HTML generado incluye el título del primer `# H1`, el contenido convertido y la
  plantilla aplicada.
- Los enlaces a CSS y JS son relativos correctos: `css/...` desde la portada y `../css/...`
  desde un área.
- `src/css/` y `src/js/` se copian a `dist/css/` y `dist/js/`.
- Si dos documentos producen la misma ruta de salida, el build falla con un mensaje claro
  en vez de sobrescribir una página.

### Casos límite y fuera de alcance

- Solo se soporta un nivel de carpetas como área, según la estructura de `AGENTS.md`.
- Los archivos que no terminan en `.md` se ignoran; las carpetas vacías no generan páginas.
- Sin `# H1`, el título de reserva sigue siendo `Documentación`.
- Fuera de alcance: diseño final, interactividad, búsqueda, paginación y contenido de
  ejemplo permanente.
- La navegación actual se mantiene; no se rediseña en esta etapa.

## Plan

- `specs/002-generador-estatico.md` (nuevo): guardar esta especificación.
- `scripts/build.js`: agregar la validación de rutas de salida duplicadas; mantener el flujo
  actual.
- `README.md`: sin cambios salvo que la verificación detecte una diferencia con el
  comportamiento real.
- `MEMORY.md`: actualizar el estado al finalizar.

## Tareas

1. Verificar el build base — ejecutar `pnpm build` y comprobar que se genera `dist/index.html`
   junto con `dist/css/` y `dist/js/`.
   - Comprobación: el comando termina sin error y las rutas existen.
2. Probar categorías y documentos — crear temporalmente un Markdown de prueba en
   `content/programacion/`, ejecutar el build y revisar la página generada.
   - Comprobación: aparece `dist/programacion/<slug>.html`, conserva el título del `# H1`,
     aplica la plantilla y usa `../css/...`.
3. Agregar validación de slugs duplicados — modificar `scripts/build.js` para detectar dos
   documentos que apunten a la misma salida y detener el build con un error legible.
   - Comprobación: dos archivos temporales con el mismo slug provocan un error claro; luego
     se eliminan y el build normal vuelve a pasar.
4. Verificar copia de recursos y limpieza — comprobar que `dist/` se elimina antes de
   reconstruirse y que los recursos copiados provienen de `src/`.
   - Comprobación: un archivo residual en `dist/` desaparece tras `pnpm build`, y
     `dist/css/base-styles.css` y `dist/js/main.js` existen.
5. Actualizar `MEMORY.md` — registrar la etapa y los pendientes de prueba manual.
   - Comprobación: el archivo refleja la spec 002 y no deja pendientes resueltos.
