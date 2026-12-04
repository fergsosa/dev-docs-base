---
description: Implementa el frontend siguiendo AGENTS.md y las skills aplicables.
agent: build
---

# Desarrollar frontend

Implementa el frontend del proyecto de acuerdo con `AGENTS.md`, los diseños disponibles y las convenciones establecidas.

## Flujo

1. **Analizar:** revisa `AGENTS.md`, la estructura existente, las funcionalidades requeridas, los diseños y las skills aplicables.
2. **Planificar:** identifica las pantallas, los componentes, los estados, las interacciones y las tareas necesarias. Aprovecha la arquitectura existente y evita crear abstracciones innecesarias.
3. **Resolver dudas:** utiliza `my-decision-questions` únicamente para decisiones importantes que no puedan deducirse. Para detalles secundarios, elige la opción más razonable y continúa.
4. **Implementar:** desarrolla las pantallas, los componentes, los estilos, la navegación y las interacciones necesarias. Utiliza datos simulados cuando el backend todavía no esté disponible.
5. **Verificar:** ejecuta el proyecto y comprueba las pantallas, las interacciones principales, los estados de carga y error cuando correspondan, y la adaptación a diferentes tamaños de pantalla.
6. **Informar:** resume las funcionalidades implementadas, las verificaciones realizadas y los pendientes.

## Reglas

- Respeta `AGENTS.md` y las skills aplicables al stack.
- Si existe un diseño de referencia, úsalo como guía y no lo reemplaces por una propuesta arbitraria.
- Mantén separadas la presentación, la lógica y el acceso a datos según la arquitectura del proyecto.
- Utiliza datos simulados de forma que puedan reemplazarse por datos reales durante la integración.
- No implementes el backend ni inventes endpoints para simular una integración real.
- No agregues dependencias si las herramientas existentes son suficientes.
- No rehagas funcionalidades que ya funcionan sin una razón concreta.
- No añadas pruebas exhaustivas por defecto. Prioriza las verificaciones necesarias para detectar errores relevantes.
- Si el proyecto no tiene frontend, indica que esta etapa no corresponde.
- Si una decisión importante bloquea el desarrollo, solicita una aclaración antes de asumir requisitos funcionales.
