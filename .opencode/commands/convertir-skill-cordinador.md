---
description: Convierte una skill existente al formato coordinador: SKILL.md → references/ → assets/.
---

Skill a convertir: $ARGUMENTS

**Destino:** `assets/skill-a-simplificar/02-simplificados/<nombre>-v2/`

## Pasos

1. Si no hay ruta, pregunta cuál es. Si el destino existe, avisa y termina.
2. Lee toda la skill: `SKILL.md`, `references/` y `assets/`.
3. Reescríbela aplicando los principios y la plantilla, sin perder reglas
   ni inventar otras. No modifiques la original.
4. Guárdala en el destino y resume qué reglas fueron a cada archivo, qué
   ejemplos se vincularon y qué se descartó.

## Principios del formato coordinador

- **Coordinador:** `SKILL.md` no tiene reglas ni ejemplos; solo indica qué leer y en qué orden.
- **Reglas:** `references/reglas.md` agrupa las reglas por secciones numeradas, sin código.
- **Ejemplos:** `assets/` contiene solo código de ejemplo, un archivo por tema.
- **Identificadores:** cada regla que necesita ejemplo termina en `[EJ-<tema>-<n>]`; el mismo id encabeza su ejemplo en `assets/`.
- **Consulta mínima:** se leen solo los ejemplos de las reglas que se van a aplicar.
- **Sin ejemplo:** la regla no lleva id; un ejemplo sin regla se descarta.
- **Prioridad:** se define en cada skill (proyecto existente o reglas propias).
- **Simplicidad:** elimina redundancias y explicaciones; conserva la funcionalidad.

## Plantilla

### SKILL.md

```md
---
name: <nombre>
description: <Qué hace> a mi estilo. Usar al <crear/modificar> <qué>.
  Leer references/reglas.md antes de proponer cambios.
---

<Párrafo guía: qué hace, sin el cómo.>

- Reglas: `references/reglas.md`
- Ejemplos: `assets/<tema>.<ext>` (solo los ids que pidan las reglas)
- Skills por dependencia: `<skill>`: <cuándo>

## Flujo

1. Lee `references/reglas.md`.
2. Por cada regla a aplicar con `[EJ-…]`, busca ese id en `assets/`.
3. Revisa convenciones del proyecto y aplica la prioridad.
4. Modifica solo lo que corresponda.

## Comprobación

- ¿<verificación clave>?
```

### references/reglas.md

```md
# Reglas — <nombre>

- Prioridad: <proyecto / reglas propias>

## 1. <Sección>

- <Regla sin ejemplo>
- <Regla con ejemplo> [EJ-<tema>-1]
```

### assets/<tema>.<ext>

```<lenguaje>
// [EJ-<tema>-1] <qué muestra>
<código mínimo>
```
