---
description: Crea documentación técnica siguiendo la estructura y el estilo de las referencias del proyecto
argument-hint: [herramienta o tecnología] [categoría/ruta de destino]
---

## Objetivo

Crear documentación técnica completa, manteniendo una estructura uniforme y consistente con las referencias existentes.

## Reglas

- Analiza las documentaciones de referencia antes de redactar.
- Respeta su estructura, estilo, nivel de detalle y formato.
- Utiliza información clara, precisa y organizada, sin contenido innecesario.
- No inventes características, comandos ni ejemplos.
- Adapta las secciones al tema cuando alguna no sea aplicable.
- Utiliza tablas cuando faciliten la comparación y subsecciones cuando permitan organizar mejor el contenido.
- Mantén los títulos descriptivos y jerárquicos.
- No utilices frontmatter.

## Estructura

1. **Título e introducción:** nombre, imagen de portada y descripción breve.
2. **¿Qué es?:** definición y características principales.
3. **¿Para qué se usa?:** aplicaciones y contextos ideales.
4. **¿Qué puedo construir?:** ejemplos concretos.
5. **¿Cuándo es más conveniente usarlo?:** ventajas y limitaciones según el contexto.
6. **Buenas prácticas recomendadas:** principios y ejemplos.
7. **Resumen rápido:** fortalezas, debilidades y cuándo usarlo o evitarlo.
8. **Conceptos relacionados:** términos importantes con explicaciones breves.
9. **Herramientas recomendadas:** herramientas complementarias.
10. **Snippets rápidos:** comandos y fragmentos frecuentes.
11. **Conceptos clave:** preguntas y respuestas organizadas por nivel básico, intermedio y avanzado.

## Convenciones

- H1: nombre de la herramienta o tecnología.
- Primer párrafo: descripción de la página.
- Imagen: `../img/portada/{slug}.avif`.
- Archivo: `NN-slug.md`, en kebab-case y sin acentos.
- Ubicación: categoría correspondiente dentro de `content/`.
- H2/H3: títulos descriptivos para alimentar el índice automático.
- Código: utilizar bloques con lenguaje identificado y `copy` cuando corresponda.
- Mantener consistencia con las demás documentaciones del proyecto.

## Pasos a seguir

1. Identificar la herramienta, tecnología o concepto.
2. Analizar las referencias y la categoría de destino.
3. Investigar y verificar la información necesaria.
4. Organizar el contenido siguiendo la estructura establecida.
5. Redactar la documentación completa.
6. Revisar consistencia, precisión, ejemplos, enlaces y formato.
7. Crear el archivo en la ubicación indicada.

## Argumento

$ARGUMENTS
