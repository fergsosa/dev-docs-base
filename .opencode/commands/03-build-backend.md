---
description: Implementa el backend según AGENTS.md y las necesidades del proyecto.
agent: build
---

# Desarrollar backend

Implementa el backend del proyecto siguiendo `AGENTS.md`, la arquitectura definida y las skills aplicables.

## Flujo

1. **Analizar:** revisa los requisitos, la estructura existente, el frontend disponible, `AGENTS.md` y las skills del backend.
2. **Planificar:** identifica las entidades, los modelos de datos, las rutas, las validaciones, la autenticación y las operaciones necesarias. Incluye solo los elementos que requiera el proyecto.
3. **Resolver dudas:** utiliza `my-decision-questions` para decisiones importantes que no puedan deducirse. No preguntes por detalles secundarios que puedan resolverse razonablemente.
4. **Implementar:** desarrolla la lógica de negocio, los endpoints, el acceso a datos, las validaciones, el manejo de errores y la seguridad que correspondan.
5. **Verificar:** ejecuta el servidor y comprueba las operaciones principales, los casos de error relevantes y la persistencia cuando exista.
6. **Informar:** resume lo implementado, los endpoints disponibles, las verificaciones realizadas y los pendientes.

## Reglas

- Respeta `AGENTS.md` y las skills aplicables.
- Reutiliza las dependencias, los patrones y la estructura existentes.
- No cambies el stack ni la arquitectura sin una justificación y aprobación.
- No expongas secretos ni guardes credenciales directamente en el código.
- Valida los datos de entrada y gestiona los errores de forma consistente.
- No implementes lógica de frontend en esta etapa.
- No crees endpoints, entidades o funcionalidades que no estén respaldados por los requisitos.
- Prioriza las pruebas de las operaciones críticas y los casos de error relevantes; no exijas una prueba independiente por cada requisito de forma automática.
- Si el proyecto no requiere backend, indica que esta etapa se omite.
- Si el frontend utiliza datos simulados, mantén los contratos de API coherentes con las necesidades identificadas para facilitar la integración posterior.
