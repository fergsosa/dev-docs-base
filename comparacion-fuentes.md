# Comparación de cambios de tipografía

| Sección | 1. Estado original | 2. Escala 17/15/13 (estandarización) | 3. Referencia aplicada (actual) |
|---|---|---|---|
| **Body / contenido** (`.page-content`) | 17px (hardcodeado), peso 400 | `var(--font-17)` (17px), peso 400 | `var(--font-17)` (17px), peso 400 |
| **Base global** (`html`) | `var(--font-15)` (15px) | `var(--font-15)` (15px) | `var(--font-15)` (15px) |
| **Navegación superior** (`.site-brand`) | `var(--font-16)` (16px), peso 600 | `var(--font-16)` (16px), peso 600 | `var(--font-13)` (13px), peso 400 |
| **Barra lateral — buscador** (`.site-search-input`) | `var(--font-15)` (15px) | `var(--font-15)` (15px) | `var(--font-13)` (13px) |
| **Barra lateral — estado búsqueda** (`.site-search-status`) | 13px (hardcodeado) | `var(--font-13)` (13px) | `var(--font-13)` (13px) |
| **Barra lateral — título móvil** (`.site-sidebar-title`) | `var(--font-16)` (16px), peso 600 | `var(--font-16)` (16px), peso 600 | `var(--font-13)` (13px), peso 400 |
| **Barra lateral — categorías** (`.nav-category-summary`) | 15px duplicado (hardcodeado + token), peso 600 | `var(--font-15)` (15px), peso 600 (sin duplicado) | `var(--font-13)` (13px), peso 400 |
| **Barra lateral — enlaces** (`.nav-category-list a`) | 15px (hardcodeado) | `var(--font-15)` (15px) | `var(--font-13)` (13px) |
| **Barra lateral — título TOC** (`.page-toc-title`) | `var(--font-15)` (15px), peso 600 | `var(--font-15)` (15px), peso 600 | `var(--font-13)` (13px), peso 400 |
| **Barra lateral — enlaces TOC** (`.page-toc-list a`) | `var(--font-15)` pisado por 13px (conflicto) | `var(--font-13)` (13px, sin conflicto) | `var(--font-13)` (13px) |
| **Footer** (`.site-footer p`) | `var(--font-15)` (15px), peso 400 | `var(--font-15)` (15px), peso 400 | `var(--font-12)` (12px), peso 400 |
| **Títulos — h1** | `var(--font-32)` (28–32px), peso no explícito | `var(--font-32)`, peso no explícito | `var(--font-32)` (28–32px), peso 600 |
| **Títulos — h2** | `var(--font-24)` (22–24px) | `var(--font-24)` | `var(--font-24)` (22–24px), peso 600 |
| **Títulos — h3** | `var(--font-18)` (18px) | `var(--font-18)` | `var(--font-18)` (18px), peso 600 |
| **Código — bloque** (`.page-content pre`) | 13px (hardcodeado) | `var(--font-13)` (13px) | `var(--font-13)` (13px) |
| **Código — barra/botón** (`.code-block-bar`, `.code-block-copy`) | 12px (hardcodeado) | `var(--font-13)` (13px, normalizado) | `var(--font-13)` (13px) |
| **Ícono cerrar sidebar** (`.site-sidebar-close-icon`) | 1.25rem (20px) | `var(--font-17)` (17px, normalizado) | `var(--font-17)` (17px) |
| **Tokens de escala** | `--font-15/16/18/24/32` | + `--font-13`, `--font-17` | + `--font-12` (además de 13/15/16/17/18/24/32) |
