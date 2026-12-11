# Documentación técnica

Sitio estático generado desde archivos Markdown en `content/` y publicado en GitHub Pages.

## Comandos

- `pnpm install` — instala dependencias y genera `pnpm-lock.yaml`.
- `pnpm build` — genera el sitio completo en `dist/`.
- `pnpm dev` — reconstruye al cambiar `content/` o `src/` y sirve `dist/` en `http://localhost:4173`.
- `pnpm serve` — sirve `dist/` sin reconstruir.

## Agregar contenido

1. Crea o elige una carpeta de `content/` con el nombre de la categoría en kebab-case, por
   ejemplo `04-bases-de-datos`. El prefijo numérico de la carpeta define el orden del sidebar
   y no aparece en la URL.
2. Dentro, crea un archivo `NN-slug.md`; el prefijo numérico define el orden.
3. Empieza con un `# Título`; se usa como título de la página y de la pestaña.
4. Escribe un primer párrafo breve; se usa como descripción del documento.
5. Ejecuta `pnpm build` para generar `dist/` o `pnpm dev` para verlo mientras editas.

Para agregar una categoría nueva basta con crear la carpeta y poner dentro sus `.md`: no
hay que registrar nada ni editar el generador. El nombre visible se deriva de la carpeta sin
el prefijo (`04-bases-de-datos` → «Bases de Datos»). Las categorías se ordenan por el prefijo;
las que no tienen prefijo van después, en orden alfabético.

Convenciones:

- Carpetas y archivos en kebab-case, sin acentos ni espacios.
- Una carpeta por categoría; las subcategorías quedan para la etapa 05.
- Los `.md` deben estar directamente dentro de la carpeta; las subcarpetas no se generan.
- Sin frontmatter: los metadatos salen del `# H1`, el primer párrafo y el prefijo numérico.
- Los documentos de la raíz de `content/` se publican en la raíz de `dist/`.
- Enlaces y assets siempre relativos a la página.
- Bloques de código: si el fence lleva la palabra `copy` en el info string (por ejemplo
  `js copy`), se muestra una barra con el lenguaje y un botón para copiar el bloque.
- Usar `copy` en bloques reutilizables (código, comandos, configuración, plantillas); no en
  salidas, árboles de carpetas ni pseudocódigo.

El slug de la URL es el nombre del archivo sin el prefijo numérico, en minúsculas y con
guiones. `content/index.md` se publica como `dist/index.html`.

## Publicación

`.github/workflows/deploy.yml` compila y publica `dist/` en cada push a `main`. Activa
GitHub Pages con fuente «GitHub Actions» en la configuración del repositorio.

`dist/` es salida generada: no se edita a mano ni se versiona.
