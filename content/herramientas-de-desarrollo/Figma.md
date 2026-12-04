<!-- ---
layout: layout-post.njk
title: Figma
img: ../../src/img/portada/figma.avif
description: Diseña interfaces y prototipos colaborativos.
tags: ["blog", "herramientas"]
date: "2020-12-11"
--- -->

# Figma

![Figma](../../src/img/portada/figma.avif)

Figma es una herramienta muy conocida en el mundo del diseño y desarrollo de interfaces. Si bien nació como un editor de diseño colaborativo en la nube, en los últimos años se ha consolidado como un recurso valioso también para programadores, ya que permite **documentar, prototipar y generar especificaciones de interfaces** de manera clara y compartida con equipos de desarrollo.

---

## ¿Qué es Figma?

- **Figma** es una herramienta de diseño basada en la nube, accesible desde cualquier navegador o aplicación de escritorio.
- A diferencia de otros programas como **Sketch** (exclusivo de macOS) o **Adobe XD** (requiere instalación y licencia), Figma es **multiplataforma, colaborativo en tiempo real y gratuito en su versión básica**.
- Su **fortaleza principal** es la colaboración: varios usuarios pueden trabajar en el mismo archivo sin necesidad de sincronización manual.

### 2. ¿Para qué se usa?

- **Diseño de interfaces (UI/UX)** para aplicaciones web y móviles.
- **Creación de prototipos interactivos** que simulan la navegación real de una app.
- **Documentación de estilos y sistemas de diseño** que luego serán implementados en código.
- **Comunicación entre diseñadores y programadores**, evitando malentendidos.
- Contextos más comunes: equipos de desarrollo ágil, startups, proyectos colaborativos y productos digitales con constante iteración.

### 3. ¿Qué puedo construir con Figma?

- **Wireframes**:\
  bocetos estructurales de interfaces.
- **Mockups de alta fidelidad**:\
  diseños detallados que se parecen al producto final.
- **Prototipos navegables**:\
  flujos completos de interacción.
- **Design Systems**:\
  bibliotecas reutilizables de componentes (botones, inputs, layouts).
- **Guías de estilo exportables**\
  que los programadores pueden traducir a código.

### 4. ¿Cuándo es más conveniente usarlo?

- Cuando se requiere **trabajo colaborativo en tiempo real**.
- Si el proyecto necesita **iteraciones rápidas y feedback constante**.
- En equipos donde no todos tienen acceso a licencias de software de diseño costoso.
- Para documentar y alinear diseño con desarrollo sin depender de exportaciones manuales.

## Buenas prácticas recomendadas

Aunque Figma no es un entorno de programación como tal, sí requiere organización y disciplina similares a las del código. Algunas prácticas clave:

- **Usar nombres consistentes**\
  en capas, componentes y páginas.
- **Agrupar y anidar elementos**\
  de forma lógica, evitando estructuras caóticas.
- **Construir componentes reutilizables**\
  (botones, cards, menús) para evitar duplicación.
- **Definir estilos globales**\
  (colores, tipografías, efectos) en lugar de aplicarlos de forma aislada.
- **Documentar interacciones**\
  y estados (hover, focus, disabled) tal como se haría en el código.
- **Aplicar principios de modularidad**\
  tal como en programación, para que los cambios sean escalables.

---

## Resumen rápido

#### ✅ Fortalezas principales:

- Colaboración en tiempo real
- Multiplataforma y accesible en navegador
- Gran ecosistema de plugins y recursos

#### ⚠️ Debilidades principales:

- Requiere conexión a internet para aprovechar todo su potencial
- Limitaciones en la versión gratuita (archivos, historial)
- No es un editor de código, solo de diseño y especificaciones

#### 🛠️ Cuándo usarlo:

- En proyectos con equipos distribuidos y colaboración constante
- Cuando se necesita alinear diseño y programación rápidamente
- Para crear prototipos y sistemas de diseño escalables

#### 🚫 Cuándo evitarlo:

- Si se busca directamente generar código sin pasar por el diseño
- En proyectos que no requieran prototipos visuales
- Cuando se necesita trabajar sin conexión de forma prolongada

---

# Conceptos relacionados

Antes o junto al uso de Figma, conviene conocer los siguientes conceptos:

### UI (User Interface):

Diseño de la interfaz visual con la que interactúa el usuario.

### UX (User Experience):

Experiencia completa de interacción de un usuario con el producto.

### Componentes:

Elementos reutilizables (botones, inputs, menús) que funcionan como “funciones” en código.

### Design System:

Conjunto organizado de componentes, estilos y patrones que garantizan consistencia visual y de interacción.

### Prototipado:

Simulación de flujos y pantallas para validar la experiencia antes de programar.

### Auto Layout:

Sistema de reglas para que los elementos se ajusten de forma automática, similar a `flexbox` o `grid` en CSS.

### Tokens de diseño:

Variables de estilos (colores, fuentes, tamaños) exportables y reutilizables en el código.

### Exportación de assets:

Proceso de generar imágenes, íconos o vectores listos para usar en un proyecto.

### Inspección de código:

Funcionalidad que permite ver propiedades CSS, Swift o XML directamente desde los elementos diseñados.


---

# Herramientas recomendadas

Para un programador, no basta con manejar el editor de diseño: también es importante apoyarse en herramientas clave que facilitan el **puente entre diseño y código**.

### Figma Dev Mode:

Permite a los desarrolladores inspeccionar, copiar propiedades CSS, exportar assets y generar snippets de código rápidamente.

### Figma Plugins para desarrollo:

- **Design to Code:**\
  genera fragmentos en HTML, CSS o React a partir del diseño.
- **Figmoji / Iconify:**\
  acceso a íconos directamente en el entorno.
- **Themer:**\
  gestiona tokens de diseño y temas dinámicos.

### Integraciones con repositorios y proyectos:

- Conexión con **GitHub**, **Jira** o **Notion** para mantener trazabilidad entre tareas y diseños.
- Plugins de exportación hacia frameworks como **Tailwind CSS** o **React**.

### Figma API:

Útil para automatizar procesos como sincronización de tokens de diseño o generación de documentación técnica.

### FigJam:

Herramienta de Figma para trabajo colaborativo en brainstorming, mapas de flujo y documentación ligera antes del diseño.


---

# Conceptos Claves

## 🟢 Básico

### 1. ¿Qué es Figma y en qué se diferencia de otras herramientas de diseño como Sketch o Adobe XD?

Figma es una herramienta de diseño colaborativo en la nube. A diferencia de Sketch (solo macOS) o Adobe XD (requiere instalación), Figma es **multiplataforma, funciona en navegador y permite colaboración en tiempo real** sin necesidad de sincronización manual.

### 2. Explica qué es un componente en Figma y por qué es importante en el desarrollo de interfaces.

Un componente es un **elemento reutilizable** (ejemplo: botón, input). Es importante porque asegura consistencia en el diseño y permite que cambios globales se apliquen en todas las instancias, como sucede con una función en programación.

### 3. ¿Qué son los estilos en Figma y cómo ayudan a mantener consistencia en un proyecto?

Los estilos son **definiciones globales de color, tipografía, efectos y grids**. Ayudan a mantener consistencia visual y permiten cambios rápidos en todo el diseño sin modificar cada elemento manualmente.

### 4. ¿Qué diferencia existe entre un frame y un grupo?

- **Grupo:**\
  solo organiza elementos visualmente sin propiedades especiales.
- **Frame:**\
  es una estructura con propiedades propias (layout, constraints, auto layout), lo que lo hace más flexible y controlable en diseño responsivo.

### 5. ¿Qué es Auto Layout y qué problemas soluciona?

Auto Layout es un sistema que organiza elementos automáticamente, similar a **flexbox** o **grid** en CSS. Permite que los elementos se adapten al contenido o al tamaño del contenedor, evitando ajustes manuales en cada cambio.

---

## 🟡 Intermedio

### 6. ¿Cómo se estructura un Design System en Figma y qué beneficios ofrece a los programadores?

Se estructura con **componentes reutilizables, estilos globales y bibliotecas compartidas**. Beneficios: consistencia visual, reducción de errores y comunicación más clara con el equipo de desarrollo.

### 7. ¿Qué son los tokens de diseño y cómo pueden integrarse con el código?

Los tokens son **variables de diseño** (colores, tipografías, espaciados) definidas en Figma. Pueden exportarse a JSON o integrarse con frameworks como Tailwind o Material UI para mantener sincronía entre diseño y código.

### 8. Explica cómo funciona el modo de inspección (Dev Mode) y qué información puede obtener un desarrollador.

Dev Mode permite a los programadores ver propiedades como **medidas, colores, tipografías, paddings y exportar assets**. También genera fragmentos de código en CSS, iOS (Swift) o Android (XML).

### 9. ¿Cuál es la diferencia entre prototipo estático y prototipo interactivo en Figma?

- **Prototipo estático:** solo muestra la interfaz visual sin interacción.
- **Prototipo interactivo:** conecta pantallas con enlaces, transiciones y animaciones, simulando la navegación real de la aplicación.

### 10. ¿Cómo exportarías un set de íconos desde Figma para utilizarlos en un proyecto web en React?

- Selecciono los íconos en SVG.
- Los exporto en formato **SVG optimizado**.
- Los importo en React como componentes (`import {ReactComponent as Icon} from './icon.svg';`).
- Opcional: centralizo los íconos en una librería propia para mayor reutilización.

---

## 🔴 Avanzado

### 11. ¿Cómo utilizarías la API de Figma para automatizar la sincronización de estilos o componentes?

Usaría la **Figma REST API** para leer el archivo y extraer datos de estilos (colores, tipografías, espaciados). Luego integraría esos datos en el repositorio del proyecto, actualizando automáticamente tokens de diseño en JSON.

### 12. ¿Qué buenas prácticas recomiendas para nombrar capas, componentes y páginas en proyectos grandes?

- Seguir una **convención clara** (ej: `btn/primary`, `card/header`).
- Usar jerarquías y prefijos.
- Nombrar de forma **descriptiva y corta**.
- Evitar duplicados o nombres genéricos como "Frame 1" o "Group 2".

### 13. ¿Cómo manejarías el versionado de un archivo de Figma en un equipo con múltiples diseñadores y desarrolladores?

- Usar **ramas (branches)** en Figma para experimentar sin afectar el archivo principal.
- Definir **checkpoints de versión**.
- Documentar cambios relevantes antes de publicar.
- Integrar con herramientas como Jira o Notion para trazabilidad.

### 14. Explica un caso real en el que hayas usado Figma para mejorar la comunicación entre diseño y desarrollo.

Ejemplo: en un proyecto de e-commerce, los diseñadores crearon un **sistema de botones con estados hover/focus/disabled en Figma**. Gracias al Dev Mode, los programadores copiaron directamente los estilos y propiedades, reduciendo errores y ahorrando tiempo en ajustes manuales.

### 15. ¿Qué limitaciones tiene Figma al generar código y cómo las resolverías en un flujo de trabajo profesional?

Limitaciones: el código generado desde Figma no siempre es limpio o escalable. Solución: usar la exportación solo como **referencia visual** y **traducir manualmente a código optimizado** (ej. React con Tailwind). En algunos casos, usar **plugins que exporten tokens** para mantener consistencia sin depender del código autogenerado.

