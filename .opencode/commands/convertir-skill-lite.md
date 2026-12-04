---
description: Convierte una skill existente al formato skill-lite en un solo SKILL.md.
---

Skill a convertir: $ARGUMENTS

**Destino:** `assets/skill-simplificar/02-simplificados/<nombre>-v2/SKILL.md`

## Pasos

1. Si no hay ruta, pregunta cuál es. Si el destino existe, avisa y termina.
2. Lee toda la skill: `SKILL.md`, `references/` y `assets/`.
3. Reescríbela aplicando los principios y la plantilla, sin perder reglas
   ni inventar otras. No modifiques la original.
4. Guárdala en el destino y resume qué reglas fueron a cada paso y qué se
   descartó.

## Principios de la plantilla skill-lite

- **Orden fijo por paso:** reglas en viñetas, algoritmo numerado (si hace falta) y bloque de referencia al final.
- **Reglas específicas:** cada regla va en el paso donde se aplica; las generales contienen solo las que afectan a todos los pasos.
- **Contexto inicial:** el paso 1 siempre analiza el contexto; los siguientes varían según la skill.
- **Bloques de referencia:** contienen ejemplos que muestran cómo aplicar las instrucciones.
- **Prioridad de reglas:** se define en cada skill según su propósito. En skills de estilo base prevalece el proyecto existente; en skills de reglas fijas, como las dependencias, prevalecen sus propias reglas.
- **Simplicidad:** elimina redundancias, explicaciones y contenido innecesario. Conserva la funcionalidad sin sobreingeniería.

## Plantilla

````md
---
name: <nombre>
description: <Qué hace> a mi estilo. Usar al <crear/modificar> <qué>.
  <Se aplica sobre `<skill base>`, si tiene una>.
---

<Párrafo guía: qué hace y en qué orden, sin el cómo.>

## Reglas generales <reglas que aplican a todos los pasos>

- **Prioridad:** <reglas de esta skill / proyecto existente / skill base>
- **Deducción:** no preguntes; imita este código o usa estas reglas
- **Restricciones:** modifica solo <alcance>; nunca <lo prohibido>
- **Bloques de referencia:** imita su forma; adapta nombres y contenido

## Pasos a seguir

### 1. Leer el contexto

1.  Revisa <archivos clave> (y aplica <skill base>, si existe)
2.  Detecta <qué buscar: convenciones, archivos a tocar>

### 2. <Verbo + objeto>

- <Regla propia del paso>
- <Otra regla propia>

1.  <Acción del algoritmo, esencial>
2.  <Acción del algoritmo, esencial>

- **bloque de referencia**

```<lenguaje>
<bloque de referencia con marcadores>
```

### N. <Verbo + objeto>\*\*

- ...mismo formato que el paso 2
````
