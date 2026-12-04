---
description: Crea la estructura inicial del proyecto a partir de AGENTS.md.
agent: build
---

# Inicializar estructura

Prepara la base del proyecto siguiendo `AGENTS.md`.

## Flujo

1. **Analizar:** lee `AGENTS.md`, las instrucciones aplicables y los archivos existentes. Si `AGENTS.md` no existe, detente e indica que primero debes ejecutar `00-init-agents`.
2. **Planificar:** identifica las carpetas, los archivos iniciales, las configuraciones y las dependencias necesarias según el stack y la arquitectura definidos.
3. **Resolver dudas:** utiliza `my-decision-questions` solo si falta una decisión importante que no pueda deducirse de las instrucciones ni del proyecto.
4. **Preparar:** crea las carpetas y los archivos iniciales, configura las dependencias y prepara los archivos de configuración necesarios.
5. **Verificar:** comprueba que la estructura coincida con `AGENTS.md`, que las dependencias estén instaladas y que el proyecto arranque cuando sea posible.
6. **Informar:** resume lo creado, las configuraciones realizadas, las verificaciones ejecutadas y los pendientes.

## Reglas

- `AGENTS.md` es la fuente de verdad para la estructura y la arquitectura.
- Inspecciona antes de crear, modificar o instalar. Reutiliza lo existente.
- Respeta las skills y las convenciones aplicables.
- No impongas tecnologías, dependencias ni carpetas innecesarias.
- No implementes funcionalidades de negocio en esta etapa.
- No elimines ni sobrescribas archivos existentes sin necesidad y autorización.
- No afirmes que una instalación o verificación fue exitosa si no la ejecutaste.
- Si existe una contradicción que impide avanzar con seguridad, explica el problema y solicita una aclaración.
