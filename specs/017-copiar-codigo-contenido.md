# 017 — Copiar código en el contenido

## Spec

### Qué cubre esta etapa

Aplicar el flag `copy` de forma consistente a todo el contenido Markdown, con un criterio
único, y corregir los bloques ya marcados que no lo cumplen.

### Criterio

- **Sí lleva `copy`**: bloques con código ejecutable, comandos, configuración o plantillas de
  archivo (js, ts, jsx, html, sql, bash, json, yaml, markdown de plantilla, python).
- **No lleva `copy`**: salidas o resultados de consola, árboles de carpetas, rutas sueltas,
  pseudocódigo didáctico y notación conceptual.
- Se agrega `copy` al bloque anidado de `Express.md` (línea 191) y se lo quita al árbol de
  proyecto de `Express.md` (línea 598), que hoy lo tiene.

### Exclusiones concretas (31 bloques)

- `Node.md`: 2 salidas de consola.
- `JavaScript.md`: 1 salida del event loop.
- `Bash-Terminal.md`: 1 salida de `ls -l`.
- `Eleventy.md`: 2 árboles y 1 ruta suelta.
- `React.md`: 2 árboles (uno mal etiquetado como `bash`).
- `Express.md`: 1 árbol de proyecto (se le quita el `copy` actual).
- `Base-de-Datos.md`: 3 notaciones de relaciones.
- `Logica-de-programacion.md`: 14 bloques de pseudocódigo.
- `Markdown.md`: 2 ejemplos que muestran la sintaxis de los fences.
- `GitHub.md`: 2 listas conceptuales de ramas (`main/develop/feature`).

### Resultado esperado comprobable

- Quedan 573 bloques con `copy` y 31 sin `copy`.
- Los bloques sin `copy` siguen renderizando como `<pre><code>` sin barra.
- No se altera el texto, el lenguaje ni el contenido de ningún bloque.
- `pnpm build` termina sin errores.

### Casos límite y fuera de alcance

- Los bloques dentro de listas (sangría) y los fences anidados de `Markdown.md` se respetan
  sin romper el render.
- Fences sin lenguaje reciben la barra solo con el botón.
- No se corrigen etiquetas de lenguaje incorrectas (por ejemplo `bash` con JavaScript).
- No se cambia el generador, el CSS ni el JavaScript del botón.

## Plan

- `content/**/*.md`: agregar ` copy` a los bloques elegidos; quitar el del árbol de
  `Express.md`.
- `README.md`: documentar en una línea el criterio de cuándo usar `copy`.
- `specs/017-copiar-codigo-contenido.md` (nuevo) y `MEMORY.md`.
- `AGENTS.md`: sin cambios.

## Tareas

1. Aplicar `copy` en `content/` según el criterio y las exclusiones.
   - Comprobar: 573 fences con `copy`, 31 sin `copy`, sin cambios de contenido.
2. Revisar el diff por archivo (solo líneas de apertura de fence).
   - Comprobar: no se modificaron textos ni fences internos de `Markdown.md`.
3. Documentar el criterio en `README.md`.
   - Comprobar: queda junto al convenio existente de `js copy`.
4. Ejecutar `pnpm build` y revisar la salida.
   - Comprobar: build sin errores y páginas con barra en los bloques esperados.
5. Guardar la spec y actualizar `MEMORY.md`.
   - Comprobar: `Última spec: specs/017-copiar-codigo-contenido.md`.
