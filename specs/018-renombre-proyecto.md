# 018 — Renombre del proyecto

## Spec

### Qué cubre esta etapa

Renombrar el proyecto a `dev-docs-base` en la identidad del repositorio y del sitio:
paquete, documentación principal y marca visible en la plantilla.

### Por qué

El proyecto dejó de llamarse "Documentación personal/document" y necesita un nombre
consistente para evitar confusión al instalar, mantener y publicar.

### Resultado esperado comprobable

- `package.json` usa `name: "dev-docs-base"`.
- El título/marca visible del sitio y la documentación principal muestran `dev-docs-base`.
- No quedan referencias operativas al nombre viejo en los archivos de identidad del proyecto.
- `pnpm install` y `pnpm build` funcionan tras el cambio.

### Casos límite y fuera de alcance

- No se renombra la carpeta local de trabajo (`document`) desde esta sesión.
- No se cambia el nombre del repositorio remoto en GitHub ni su URL.
- No se modifica `dist/` a mano; se regenera con el build.
- `specs/001-init-proyecto.md` se conserva sin cambios (registro histórico).
- La portada (`content/index.md`) adopta `dev-docs-base` como H1.

## Plan

- `package.json`: cambiar `name` a `dev-docs-base` y actualizar la descripción.
- `README.md`: actualizar el título al nuevo nombre.
- `AGENTS.md`: actualizar el título y la primera línea descriptiva.
- `src/templates/page.html`: cambiar la marca visible del header.
- `content/index.md`: actualizar el H1 al nuevo nombre.
- `pnpm-lock.yaml`: regenerar para reflejar el nuevo nombre del paquete.

## Tareas

1. Actualizar identidad en `package.json`, `README.md`, `AGENTS.md` y
   `src/templates/page.html`.
   - Comprobación: búsqueda sin referencias viejas en esos archivos.
2. Actualizar `content/index.md` con el H1 `dev-docs-base`.
   - Comprobación: el H1 muestra el nombre elegido.
3. Regenerar lockfile con `pnpm install`.
   - Comprobación: el comando termina OK y `pnpm-lock.yaml` refleja el nombre.
4. Verificar build con `pnpm build`.
   - Comprobación: el comando termina OK.
5. Actualizar `MEMORY.md` con el estado del cambio.
   - Comprobación: el contenido refleja la última spec y el cambio realizado.
