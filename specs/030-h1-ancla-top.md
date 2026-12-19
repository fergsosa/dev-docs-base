# 030 — h1-ancla-top

## Spec

- Qué cubre: al clic en el `h1` del header (título de página) en todas las páginas generadas, el título es un enlace ancla `#top` que hace scroll nativo hasta el inicio del contenido principal, situado justo debajo del header sticky (la vista llega a `top: 0` por debajo del header).
- Resultado esperado: en todas las páginas, el `<h1 class="site-page-title">` contiene un `<a href="#top" class="site-page-title-link">` con el texto del título; al inicio de `<main class="site-main" id="contenido">` existe un ancla `<a id="top" aria-hidden="true">`; al pulsar el título el navegador desplaza la vista al ancla y la URL gana `#top`. El layout flex del header y el truncado del título se mantienen.
- Casos límite: títulos largos se trancan con elipsis y el enlace debe ocupar el ancho del flex-item; el ancla no es visible ni anuncia lectura de pantalla; en raíz y en páginas anidadas la ruta relativa de `#top` funciona igual (ancla de misma página).
- Fuera de alcance: estilos de hover/foco del título (se heredan del tema), scroll suave (`scroll-behavior`), cambios en el logo/brand, añadir JavaScript.

## Plan

- `src/templates/page.html`: envolver `{{title}}` dentro del `<h1>` en `<a href="#top" class="site-page-title-link">{{title}}</a>`, e insertar `<a id="top" aria-hidden="true"></a>` al inicio de `<main class="site-main" id="contenido">` justo antes de `<article class="page-content">`.
- `src/css/styles.css`: añadir regla `.site-page-title a { display: block; color: inherit; text-decoration: none; }` para que el enlace ocupe el ancho del flex-item sin romper el truncado (`white-space: nowrap`, `text-overflow: ellipsis`).

## Tareas

1. Editar `page.html`: envolver `{{title}}` en el enlace y añadir ancla `id="top"` en `<main>`. Comprobar: `pnpm build` sin errores; el HTML generado tiene `<a href="#top">` dentro del `<h1>` y `<a id="top">` al inicio de `<main>` en raíz y página anidada.
2. Editar `styles.css`: añadir regla `.site-page-title a`. Comprobar: `pnpm build` sin errores; en navegador el título sigue truncando y el header no salta al hacer clic.
3. Verificar en navegador: clic en el título → scroll nativo hasta `#top` (inicio del contenido por debajo del header sticky); URL gana `#top`.
