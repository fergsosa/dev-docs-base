---
description: Valida el proyecto, corrige errores y actualiza la documentación.
agent: plan
---

# Validar proyecto

Comprueba el estado final del proyecto según `AGENTS.md`, los requisitos definidos y las funcionalidades implementadas.

## Flujo

1. **Analizar:** revisa `AGENTS.md`, los requisitos, la estructura, los cambios realizados y la documentación existente.
2. **Ejecutar:** utiliza los comandos de desarrollo, compilación, lint o pruebas que estén configurados y sean pertinentes.
3. **Verificar:** comprueba los flujos principales, las integraciones, las validaciones y los casos de error relevantes. En aplicaciones visuales, revisa también las pantallas y la adaptación a distintos tamaños cuando sea posible.
4. **Corregir:** soluciona los errores reproducibles encontrados sin introducir cambios ajenos al alcance. Después, vuelve a comprobar las áreas afectadas.
5. **Documentar:** actualiza la documentación y `AGENTS.md` únicamente si existen cambios reales en la estructura, los comandos, las tecnologías o las convenciones.
6. **Informar:** presenta el resultado de la validación y enumera los errores pendientes o las comprobaciones que no pudieron ejecutarse.

## Reglas

- No declares que el proyecto está validado sin ejecutar las comprobaciones correspondientes.
- Distingue entre comprobaciones exitosas, fallidas y no ejecutadas.
- No agregues pruebas exhaustivas por defecto ni exijas una prueba independiente por cada requisito.
- Prioriza los flujos críticos, las integraciones y los errores con mayor impacto.
- No ocultes errores ni desactives verificaciones para conseguir un resultado exitoso.
- No hagas refactorizaciones amplias que no sean necesarias para corregir los problemas detectados.
- No actualices la documentación con información que no haya sido comprobada.
- Si el proyecto no tiene configuradas determinadas herramientas de validación, utiliza las comprobaciones disponibles y señala la limitación.
- No afirmes que una funcionalidad funciona si no fue posible verificarla.
