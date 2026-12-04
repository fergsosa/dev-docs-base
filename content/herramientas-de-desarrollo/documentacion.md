# PLAN DE DESARROLLO — DOCUMENTACIÓN PERSONAL

## OBJETIVO

Crear un sitio estático de documentación personal para organizar conocimientos de programación, tecnologías y herramientas mediante archivos Markdown.

**Stack:**

- Node.js: generación estática.
- Marked: conversión de Markdown a HTML.
- HTML: estructura.
- CSS: diseño.
- JavaScript: interactividad.
- GitHub Pages: publicación.

## TAREAS

### 01 — Inicialización del proyecto

**Objetivo:** crear la estructura inicial del proyecto.

**Pasos:**

1. Inicializar el proyecto Node.js.
2. Configurar `package.json`.
3. Instalar las dependencias necesarias.
4. Crear la estructura de directorios.
5. Configurar los scripts de ejecución.
6. Preparar los directorios de contenido, código fuente y generación.

**Resultado:** proyecto inicializado y preparado para desarrollar.

### 02 — Generador estático

**Objetivo:** generar páginas HTML a partir de archivos Markdown.

**Pasos:**

1. Implementar la lectura de archivos y directorios.
2. Identificar automáticamente categorías y documentos.
3. Leer los archivos Markdown.
4. Convertir Markdown a HTML mediante Marked.
5. Aplicar plantillas HTML.
6. Generar las páginas correspondientes.
7. Copiar los recursos estáticos.
8. Generar el directorio `dist`.

**Resultado:** generador estático funcional con Node.js.

### 03 — Organización del contenido

**Objetivo:** establecer la estructura de documentación.

**Pasos:**

1. Crear las categorías principales.
2. Definir la organización de documentos y subcategorías.
3. Establecer convenciones para los archivos Markdown.
4. Definir los metadatos necesarios.
5. Incorporar documentos de ejemplo.
6. Conectar la estructura de contenido con el generador.

**Categorías:**

- Lenguajes y Sintaxis.
- Frontend y Frameworks.
- Backend y Servidores.
- Bases de Datos.
- Herramientas de Desarrollo.

**Resultado:** contenido organizado y reconocido automáticamente.

### 04 — Layout y estructura visual

**Objetivo:** implementar la distribución general del sitio.

**Pasos:**

1. Crear el Header.
2. Crear el Sidebar izquierdo.
3. Crear el contenido central.
4. Crear el índice derecho.
5. Crear el Footer.
6. Definir la distribución de las tres columnas.
7. Establecer tipografía, colores y espaciados.
8. Crear un layout compartido.

**Resultado:** estructura visual completa.

### 05 — Navegación jerárquica

**Objetivo:** implementar el Sidebar con acordeones multinivel.

**Pasos:**

1. Generar las categorías desde los directorios.
2. Mostrar documentos y subcategorías.
3. Implementar acordeones expandibles y contraíbles.
4. Permitir niveles anidados.
5. Resaltar el documento activo.
6. Abrir automáticamente las categorías del documento actual.
7. Generar enlaces de navegación.

**Resultado:** navegación jerárquica dinámica.

### 06 — Renderizado de documentación

**Objetivo:** implementar la presentación de los artículos Markdown.

**Pasos:**

1. Renderizar títulos y descripciones.
2. Renderizar encabezados, párrafos y listas.
3. Incorporar bloques de código con resaltado de sintaxis.
4. Incorporar tablas, enlaces e imágenes.
5. Generar identificadores para los encabezados.
6. Generar automáticamente el índice derecho.
7. Vincular el índice con las secciones.
8. Incorporar navegación entre documentos.

**Resultado:** documentación técnica completa y navegable.

### 07 — Funcionalidades complementarias

**Objetivo:** mejorar la experiencia de lectura y navegación.

**Pasos:**

1. Implementar buscador de documentos.
2. Generar un índice de búsqueda.
3. Permitir buscar por nombre y contenido.
4. Implementar tema claro y oscuro.
5. Incorporar botones para copiar código.
6. Implementar enlaces entre documentos.

**Resultado:** documentación interactiva.

### 08 — Responsive y accesibilidad

**Objetivo:** adaptar el sitio a diferentes dispositivos.

**Pasos:**

1. Adaptar la distribución a pantallas pequeñas.
2. Convertir el Sidebar en un menú desplegable.
3. Reorganizar el índice contextual.
4. Adaptar bloques de código y tablas.
5. Ajustar tipografía y espaciados.
6. Incorporar navegación por teclado.
7. Verificar contraste y accesibilidad.

**Resultado:** sitio adaptable y accesible.

### 09 — Publicación en GitHub Pages

**Objetivo:** automatizar la generación y publicación.

**Pasos:**

1. Configurar la URL base del proyecto.
2. Verificar rutas de archivos y recursos.
3. Configurar GitHub Actions.
4. Ejecutar el generador durante la publicación.
5. Publicar `dist` mediante GitHub Pages.
6. Verificar el sitio publicado.
7. Comprobar navegación y recursos estáticos.

**Resultado:** sitio publicado y actualizado automáticamente.

## CRITERIOS GENERALES

- Utilizar módulos nativos de Node.js para las operaciones del generador.
- Incorporar únicamente dependencias necesarias.
- Mantener HTML, CSS y JavaScript separados.
- Mantener el contenido independiente del diseño.
- Generar automáticamente la navegación desde los documentos.
- Evitar rutas absolutas incompatibles con GitHub Pages.
- Evitar duplicaciones y abstracciones innecesarias.
- Mantener una arquitectura sencilla y escalable.

## RESULTADO FINAL

Un sitio estático de documentación personal donde los conocimientos se escriben en Markdown, Node.js genera las páginas HTML, la navegación se construye automáticamente y GitHub Pages publica el resultado.
