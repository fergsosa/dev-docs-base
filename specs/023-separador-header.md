# Spec: separador-header

## Spec

- **Qué se necesita:** hacer controlable el separador `|` del header como una barra visual (alto, ancho, color y margen), en lugar de depender del carácter de texto.
- **Por qué:** permite ajustar su tamaño y espaciado con CSS de forma precisa.
- **Resultado comprobable:** el separador se ve como una barra vertical centrada entre el bloque izquierdo y la sección; se mantiene visible en móvil y escritorio según el layout actual.
- **Casos límite / fuera de alcance:** no cambia navegación ni comportamiento responsive. No se crea un token nuevo; se usa el color de texto atenuado existente.

## Plan

- `src/templates/page.html`: dejar el separador como span decorativo vacío (sin el carácter `|`).
- `src/css/styles.css`: dar estilo de barra controlable a `.site-header-sep`.

## Tareas

1. Quitar el carácter `|` del span separador en la plantilla. **Comprobar:** revisar `page.html`.
2. Aplicar estilos de barra (`height`, `width`, `background`, `align-self`, `margin`) a `.site-header-sep`. **Comprobar:** revisar `styles.css`.
3. Generar el sitio. **Comprobar:** `pnpm build` sin errores.
