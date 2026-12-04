---
name: my-js-v2
description:
  Escribe JavaScript a mi estilo. Usar al crear, modificar, revisar o depurar código JavaScript.
  Leer references/reglas.md antes de proponer cambios.
---

Reproduce la misma forma de escribir JavaScript en cualquier proyecto.

- Reglas: `references/reglas.md`
- Ejemplos: `assets/entrada.js`, `assets/modulo.js` (solo los ids que pidan las reglas)

## Flujo

1. Lee `references/reglas.md`.
2. Por cada regla a aplicar con `[EJ-…]`, busca ese id en `assets/`.
3. Revisa convenciones del proyecto y aplica la prioridad.
4. Modifica solo lo que corresponda.

## Comprobación

- ¿`function` la principal, el resto en flecha y export al final?
- ¿Prefijo `$` en el DOM y early return si falta un nodo?
- ¿Sin mutar datos y con `textContent` para datos externos?
- ¿Añadí solo lo que se pidió?
