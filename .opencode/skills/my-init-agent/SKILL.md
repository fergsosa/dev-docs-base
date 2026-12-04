---
name: my-init-agent
description: Usar solo cuando el usuario la invoque o ejecute /00-init-agents. Analiza un proyecto nuevo o existente y genera su AGENTS.md a partir de una plantilla, arquitecturas de referencia, skills de estilo y preguntas de decisión.
---

# Generación de AGENTS.md

Analiza el proyecto y define su AGENTS.md, la guía que seguirá el agente durante el desarrollo.

- Criterios (se leen): `references/architecture.md`.
- Plantilla de salida (se copia): `references/AGENTS.template.md`.
- Decisiones: skill `my-decision-questions`.
- Convenciones: skills `fs-*` según el stack.

## Flujo

1. Lee `references/architecture.md` y `references/AGENTS.template.md`.
2. Analiza el proyecto.
   - Detecta si es nuevo o existente, su stack, comandos, estructura y convenciones.
   - Si AGENTS.md existe, parte de su contenido.
   - Si es nuevo, toma objetivo y alcance de `$ARGUMENTS`; si faltan, pregúntalos antes de seguir.
3. Elige la arquitectura.
   - Aplica los criterios de `architecture.md`.
   - Lee solo los archivos de `references/architectures/` que indica su tabla.
4. Elige las skills `fs-*` del stack.
5. Si hay dudas, pregúntalas con `my-decision-questions`.
   - Solo lo que no se pueda deducir del proyecto.
6. Propone AGENTS.md según la plantilla.
   - Reemplaza cada `[...]` con datos reales; si no aplica, quita la línea.
   - Incluye solo comandos existentes o confirmados.
   - Señala las decisiones asumidas y lo pendiente.
7. Tras la aprobación, escribe AGENTS.md en la raíz y muestra qué cambió.

## Comprobación

- ¿Inventé tecnologías, comandos, dependencias o rutas?
- ¿Referencié las skills en lugar de copiar su contenido?
- ¿Las skills citadas existen con ese nombre?
- ¿La estructura coincide con la arquitectura elegida, sin elementos opcionales innecesarios?
- ¿Conservé las reglas vigentes de AGENTS.md?
- ¿Evité instalar, crear estructura o implementar?
- ¿AGENTS.md quedó breve, específico y sin marcadores?
