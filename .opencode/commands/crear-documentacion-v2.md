---
description: Crea documentación técnica siguiendo la estructura y el estilo de las referencias del proyecto
argument-hint: [herramienta o tecnología] [categoría/ruta de destino]
---

## Reglas generales

- Analiza las documentaciones de referencia antes de redactar y replica su estructura, estilo, nivel de detalle y formato.
- Usa información clara, precisa y verificada, sin contenido innecesario.
- No inventes características, comandos, ejemplos ni enlaces. Incluye solo enlaces oficiales que hayas comprobado.
- Escribe en español estándar, con tuteo, sin voseo y con las tildes correctas.
- Resalta en **negrita** los términos clave. Usa tablas solo cuando una comparación lo requiera.
- No uses frontmatter en el archivo generado.
- Si una sección no aplica al tema, adáptala u omítela sin romper el orden del resto.

## Pasos

1. **Identificar el argumento**
   - Determina la herramienta o tecnología, su `slug` y la categoría de destino dentro de `content/`.
   - Si falta la categoría, dedúcela de las referencias; si no es posible, pregunta.

2. **Analizar las referencias**
   - Lee al menos dos documentaciones de la categoría de destino.
   - Anota la numeración de archivos (`NN`), el orden de las secciones, la forma de las viñetas, los emojis y la extensión de cada sección.
   - Si no hay referencias, usa la plantilla del paso 4 e indícalo al final.

3. **Investigar y verificar**
   - Contrasta la información con la documentación oficial.
   - Descarta cualquier dato, comando o ejemplo que no puedas comprobar.

4. **Redactar según la plantilla**

   ```markdown
   # {Nombre}

   ![{Nombre}](../img/portada/{slug}.avif)

   Párrafo de descripción: 2 o 3 líneas, con los términos clave en negrita.

   ## ¿Qué es {Nombre}?

   ## ¿Para qué se usa?

   ## ¿Qué puedo construir con {Nombre}?

   ## ¿Cuándo es más conveniente usarlo?

   ## Buenas prácticas recomendadas

   ## Resumen rápido

   ## Conceptos Fundamentales

   ## Herramientas recomendadas

   ## Snippets rápidos

   ## Comandos

   ## Conceptos Claves
   ```

   Contenido de cada sección:
   - **¿Qué es {Nombre}?**
     - De 4 a 5 viñetas con términos en negrita: definición, características principales y, al final, una frase que la distinga de lo que no es.

   - **1. ¿Para qué se usa?**
     - Dos bloques con viñetas: `**Se utiliza para:**` y `**Se aplica mejor en:**`.

   - **2. ¿Qué puedo construir con {Nombre}?**
     - Ejemplos concretos y reales.
     - Si no produce un resultado final por sí sola, cierra con una viñeta que lo aclare.

   - **3. ¿Cuándo es más conveniente usarlo?**
     - Dos bloques con viñetas que empiezan por "Cuando...": `**Es más conveniente cuando:**` y `**Tiene limitaciones cuando:**`.

   - **Buenas prácticas recomendadas**
     - Viñetas con la forma `**Acción:** explicación`.
     - Cierra con un ejemplo en bloque de código.

   - **Resumen rápido**
     - Cuatro bloques con viñetas, con estas etiquetas exactas: `**✅ Fortalezas principales:**`, `**⚠️ Debilidades principales:**`, `**🛠️ Cuándo usarlo:**` y `**🚫 Cuándo evitarlo:**`.

   - **Conceptos Fundamentales**
     - Un H3 por concepto, con una definición breve y viñetas con la forma `**Término:**\` seguido de su descripción en la línea siguiente (barra invertida al final de la línea del término).
     - Puedes cerrar un concepto con una cita `>` de una línea.

   - **Herramientas recomendadas**
     - Una frase introductoria y H3 por categoría, con el título terminado en dos puntos.
     - Cada herramienta tiene la forma `[Nombre](url)\` seguido de una descripción en minúscula en la línea siguiente.
     - Incluye siempre la categoría `Técnicas de apoyo:`.

   - **Snippets rápidos**
     - Un H3 por tarea frecuente, con su bloque de código.

   - **Comandos**
     - Un H3 por comando, función u opción, con una descripción en minúscula en su propia línea y un bloque de código.
     - Si el tema no tiene comandos, sustitúyela por la sección equivalente (API, configuración o atajos).

   - **Conceptos Claves**
     - Tres niveles como H3: `### 🟢 Básico`, `### 🟡 Intermedio` y `### 🔴 Avanzado`.
     - Cinco preguntas por nivel, con numeración continua del 1 al 15, en la forma `**N. ¿Pregunta?**`, y la respuesta en un párrafo debajo.
     - Separa los niveles con `---`.

   Formato de código:
   - Usa bloques con el lenguaje identificado y `copy` cuando el contenido se pueda copiar y ejecutar.
   - Usa `plaintext` para pseudocódigo o ejemplos que no se ejecutan.

5. **Revisar**
   - Comprueba la estructura, los títulos, la numeración de preguntas y la ortografía.
   - Valida que los comandos, ejemplos y enlaces sean correctos y que no haya voseo.
   - Confirma que el resultado es coherente con las demás documentaciones de la categoría.

6. **Crear el archivo**
   - Ruta: `content/{categoría}/NN-{slug}.md`, donde `NN` es el siguiente número disponible de la categoría y `{slug}` está en kebab-case y sin acentos.
   - Informa al final de la ruta creada y de cualquier dato que no pudiste verificar.

## Argumento

$ARGUMENTS
