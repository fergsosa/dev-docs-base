---
description: Crea documentación técnica en Markdown siguiendo las referencias del proyecto
---

## Reglas

- Basa la estructura y el tono en documentos existentes de la misma categoría.
- Usa solo información verificada; no inventes datos, comandos, ejemplos ni enlaces.
- Escribe en español neutro, con tuteo.
- Sin frontmatter. Omite o adapta secciones que no apliquen sin romper el orden.

## Pasos

1. **Preparar**
   - Identifica el tema, el `slug` y la categoría de destino en `content/`.
   - Si falta la categoría, dedúcela de referencias cercanas; si no es posible, pregunta.

2. **Tomar referencias**
   - Revisa documentos de la categoría para replicar numeración (`NN`), secciones, formato y nivel de detalle.
   - Si no hay referencias, usa la plantilla base.

3. **Investigar**
   - Contrasta con documentación oficial y conserva solo lo comprobado.

4. **Redactar**
   - Crea `content/{categoría}/NN-{slug}.md` (`NN` siguiente disponible, `slug` en kebab-case sin acentos).
   - Usa esta plantilla, ajustando títulos al tema:

   ```markdown
   # {Nombre}

   ![{Nombre}](../img/portada/{slug}.avif)

   Párrafo breve (2-3 líneas) con términos clave en **negrita**.

   ## ¿Qué es {Nombre}?
   - 4-5 viñetas: definición, rasgos principales y en qué no consiste.

   ## ¿Para qué se usa?
   - `**Se utiliza para:**`
   - `**Se aplica mejor en:**`

   ## ¿Qué puedo construir con {Nombre}?
   - Ejemplos concretos. Si no produce un resultado final por sí sola, acláralo.

   ## ¿Cuándo es más conveniente usarlo?
   - `**Es más conveniente cuando:**` (viñetas que empiezan con "Cuando...")
   - `**Tiene limitaciones cuando:**`

   ## Buenas prácticas recomendadas
   - Viñetas `**Acción:** explicación`.
   - Cierra con un ejemplo en bloque de código.

   ## Resumen rápido
   - `**✅ Fortalezas principales:**`
   - `**⚠️ Debilidades principales:**`
   - `**🛠️ Cuándo usarlo:**`
   - `**🚫 Cuándo evitarlo:**`

   ## Conceptos Fundamentales
   - Un H3 por concepto: definición breve y viñetas `**Término:**` + descripción en la línea siguiente.
   - Opcional: cita `>` de cierre.

   ## Herramientas recomendadas
   - Frase introductoria y H3 por categoría (título terminado en `:`).
   - Herramienta: `[Nombre](url)` + descripción en la línea siguiente.
   - Incluye siempre `Técnicas de apoyo:`.

   ## Snippets rápidos
   - Un H3 por tarea con su bloque de código.

   ## Comandos
   - Un H3 por comando/opción: descripción breve y bloque de código.
   - Si no aplica, sustituye por la sección equivalente (API, configuración o atajos).

   ## Conceptos Claves
   - H3: `### 🟢 BÁSICO`, `### 🟡 INTERMEDIO`, `### 🔴 AVANZADO` (separados por `---`).
   - 5 preguntas por nivel, numeradas 1-15: `**N. ¿Pregunta?**` y respuesta debajo.
   ```

   - Código: bloque con lenguaje; añade `copy` cuando sea ejecutable. Usa `plaintext` para pseudocódigo.

5. **Verificar y entregar**
   - Revisa estructura, numeración, ortografía y que comandos/enlaces sean reales.
   - Informa la ruta creada y lo no verificado.

## Argumento

$ARGUMENTS
