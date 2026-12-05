# 016 — Copiar código

## Spec

### Qué cubre esta etapa

Agregar un botón para copiar bloques de código al portapapeles. El botón aparece en una
barra superior solo cuando el fence de Markdown incluye la palabra `copy` en su info
string:

````md
```js copy
const app = express();
```
````

La barra muestra el lenguaje del bloque, si existe, a la izquierda, y el botón con el icono
`clipboard-copy` a la derecha. Al copiar, el botón cambia al icono `check` y al texto
«Copiado» durante unos 2 segundos.

### Por qué

Hoy los bloques se renderizan como `<pre><code>` sin forma de copiarlos. El contenido ya
usa `js copy` en `content/backend-y-servidores/Node.md`, pero el generador lo ignora. Copiar
sin seleccionar con el mouse facilita reutilizar snippets.

### Decisiones tomadas

- El botón es opt-in: solo los fences con `copy` reciben barra; el resto no cambia.
- La barra y el botón se generan en el build con el renderer `code` de Marked, no con
  JavaScript en el cliente; el JS solo copia y da feedback.
- `copy` se descarta del lenguaje: el `<code>` conserva `language-js` como hoy.
- El icono se aplica con `mask` y `currentColor`, igual que los demás iconos del sitio.
- El estado de copiado se marca con la clase `is-copied` y se revierte con un temporizador.
- Se admiten fences sin lenguaje (```copy): la barra queda solo con el botón.
- No hay fallback con `execCommand`: si el navegador no expone `navigator.clipboard`, los
  botones no hacen nada.

### Resultado esperado comprobable

- En `dist/`, el bloque ```js copy de `node.html` sale dentro de `.code-block` con barra,
  etiqueta `js` y botón `[data-copy-code]`.
- Un bloque sin `copy` sigue saliendo como `<pre><code>` sin barra.
- El botón copia el texto exacto del bloque y muestra «Copiado» con el icono `check`.
- El estado vuelve a «Copiar» y al icono `clipboard-copy` tras ~2 s.
- La barra y el botón se ven correctamente en tema claro y oscuro.
- `pnpm build` termina sin errores y `dist/img/icon/` conserva `clipboard-copy.svg` y
  `check.svg`.

### Casos límite y fuera de alcance

- Fence con `copy` y sin lenguaje: barra sin etiqueta de lenguaje.
- Fences con otras palabras (`js copy extra`) conservan la primera palabra como lenguaje.
- No se agrega resaltado de sintaxis, dependencias ni CDN.
- No se modifica el contenido Markdown ni los bloques que no llevan `copy`.
- No se copia el HTML del bloque, solo su texto.

## Plan

- `scripts/build.js`: renderer `code` que detecta `copy` y envuelve el bloque con la barra.
- `src/js/modules/copy-code.js` (nuevo): listener en `.page-content`, copia con
  `navigator.clipboard` y muestra el estado copiado.
- `src/js/main.js`: inicializar el módulo.
- `src/css/styles.css`: `.code-block`, `.code-block-bar`, `.code-block-lang`,
  `.code-block-copy`, `.code-block-icon` y estado `.is-copied`; reset de `pre` dentro del
  wrapper.
- `README.md`: documentar el convenio del fence.
- `specs/016-copiar-codigo.md` (nuevo) y `MEMORY.md`.
- `AGENTS.md`: sin cambios (no cambia stack, estructura ni comandos).

## Tareas

1. Agregar el renderer de bloques con `copy` en `scripts/build.js`.
   - Comprobar: el bloque de `node.html` sale con `.code-block` y barra; otro bloque sin
     `copy` sigue con `<pre>` simple.
2. Crear `src/js/modules/copy-code.js` y registrarlo en `main.js`.
   - Comprobar: un clic copia y muestra «Copiado» con icono `check`; vuelve solo.
3. Estilar barra, botón e iconos en `src/css/styles.css`.
   - Comprobar: barra alineada, bordes redondeados y legible en tema claro y oscuro.
4. Documentar el convenio en `README.md`.
   - Comprobar: el convenio queda descrito junto a las convenciones de contenido.
5. Ejecutar `pnpm build` y revisar la salida.
   - Comprobar: build sin errores y iconos presentes en `dist/img/icon/`.
6. Guardar la spec y actualizar `MEMORY.md`.
   - Comprobar: `Última spec: specs/016-copiar-codigo.md` y pendiente de prueba manual.
