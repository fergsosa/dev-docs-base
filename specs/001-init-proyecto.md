# 001 — Inicialización del proyecto

## Spec

### Qué cubre esta etapa

Inicializar el proyecto de documentación personal definido en `AGENTS.md`: dejar la base
lista para desarrollar contenido y generador, sin implementar aún la generación completa
ni el diseño final.

### Por qué

Hoy el directorio solo contiene `AGENTS.md` y `.opencode/`. Faltan la configuración Node.js,
la dependencia `marked`, la estructura de carpetas y los comandos mínimos para empezar a
trabajar de forma consistente con las convenciones ya documentadas.

### Resultado esperado comprobable

- Existe `package.json` con módulos ES, dependencia `marked` y scripts `build`, `dev` y `serve`.
- Existe la estructura base: `content/` (con portada y áreas), `src/` (plantilla, CSS, JS y
  módulos), `scripts/` y `.github/workflows/`.
- `dist/` y `node_modules/` quedan excluidos del control de versiones; `dist/index.html` se
  produce por el build, no se edita a mano.
- `pnpm install` genera `pnpm-lock.yaml` y los comandos definidos están disponibles.

### Casos límite y fuera de alcance

- No se implementa el generador definitivo: los scripts son scaffolding mínimo alineado con
  los comandos documentados.
- No se definen estilos visuales finales ni interactividad JS; solo puntos de entrada.
- No se agregan dependencias fuera de `marked`.
- No se crea `dist/` en el repositorio; se prepara mediante `.gitignore` y los scripts.
- Asumo contenido inicial mínimo: `content/index.md` con un `# H1` y las carpetas de área
  vacías preparadas para recibir Markdown.

## Plan

- `package.json`: configuración Node.js/ESM, dependencia `marked` y scripts `build`, `dev`,
  `serve`.
- `.gitignore`: ignorar `dist/`, `node_modules/` y artefactos locales comunes.
- `README.md`: comandos disponibles, cómo agregar contenido y nota de publicación.
- `content/index.md`: portada mínima.
- `content/programacion/`, `content/tecnologias/`, `content/herramientas/`: directorios de
  contenido preparados.
- `src/templates/page.html`: plantilla base HTML.
- `src/css/base-styles.css`: base mínima de estilos y tokens.
- `src/css/styles.css`: estilos base de layout y contenido.
- `src/js/main.js`: punto de entrada JS.
- `src/js/modules/`: directorio para módulos de interactividad.
- `scripts/build.js`: stub mínimo de generación.
- `scripts/dev.js`: stub mínimo de rebuild y servidor local.
- `scripts/serve.js`: stub mínimo para servir `dist/`.
- `.github/workflows/deploy.yml`: workflow base de build y deploy a GitHub Pages.

## Tareas

1. Crear configuración del proyecto — Crear `package.json` con ESM, `marked` y scripts
   (`build`, `dev`, `serve`), y crear `.gitignore`.
   - Comprobación: `package.json` contiene la dependencia y los scripts esperados;
     `.gitignore` cubre `dist/` y `node_modules/`.
2. Crear estructura de contenido y fuente — Crear `content/` con `index.md` y las áreas;
   crear `src/` con plantilla, CSS, JS y `modules/`.
   - Comprobación: existen las rutas del plan y `content/index.md` tiene un `# H1`.
3. Crear scripts y workflow base — Crear `scripts/build.js`, `scripts/dev.js`,
   `scripts/serve.js` y `.github/workflows/deploy.yml` con scaffolding mínimo.
   - Comprobación: los archivos existen y su contenido es coherente con los comandos.
4. Crear documentación de uso — Crear `README.md` con comandos y flujo básico.
   - Comprobación: documenta `pnpm install/build/dev/serve` y cómo agregar contenido.
5. Instalar y verificar — Ejecutar `pnpm install` y revisar estructura/comandos.
   - Comprobación: se genera `pnpm-lock.yaml`; revisión sin errores evidentes.
