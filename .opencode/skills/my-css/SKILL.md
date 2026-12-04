---
name: my-css
description: Use ONLY when creating, modifying, reviewing or debugging CSS code with the personal style system. Read references/reglas.md before proposing changes.
---

# CSS

Sistema propio para escribir CSS con la misma forma en cualquier proyecto; aplícalo al escribir, revisar, depurar o planificar CSS.

- Reglas (se leen): `references/reglas.md`.
- Ejemplos (se copian): `assets/base-styles.css`, `assets/styles.css`.

## Flujo

1. Lee `references/reglas.md`.
2. Si el proyecto tiene convención, respétala salvo que contradiga una regla.
3. Copia la forma del ejemplo de `assets/` que corresponda.
4. Modifica solo lo que se pidió.

## Tabla rápida

| Necesito…           | Cómo se escribe                                               |
| ------------------- | ------------------------------------------------------------- |
| Dónde va la regla   | Una de las secciones fijas de `base-styles.css` o `styles.css` |
| Valor que se repite | Token semántico en `:root` o variable local en la raíz        |
| Variante            | Clase hermana: `.btn-outline`                                 |
| Estado externo      | Clase `is-`: `.card.is-active`                                |
| Breakpoint          | `@media (width > 48rem)` al final de la raíz                  |
| Animación           | `@keyframes` + `.a-<nombre>` en `Animations`                  |
| Color transparente  | Hex con alfa: `#0006`                                         |

## Comprobación

- ¿Cada regla está dentro de su sección fija?
- ¿Solo uso tokens que existen, con sus nombres semánticos?
- ¿Está anidado como el HTML, con una raíz por responsabilidad?
- ¿Las variantes son clases hermanas y los estados externos usan `is-`?
- ¿Añadí solo lo que se pidió, sin nada preventivo?
