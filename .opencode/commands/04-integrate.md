---
description: Integra el frontend, el backend y los servicios del proyecto.
agent: build
---

# Integrar componentes

Conecta las partes del proyecto que deban comunicarse entre sí, respetando `AGENTS.md` y la arquitectura existente.

## Flujo

1. **Analizar:** revisa `AGENTS.md`, el frontend, el backend, los contratos de API, las variables de entorno y las integraciones existentes.
2. **Detectar diferencias:** identifica incompatibilidades entre los datos simulados y los reales, rutas incorrectas, diferencias en formatos, errores de autenticación y problemas de configuración.
3. **Planificar:** define los cambios mínimos necesarios para conectar los componentes sin duplicar lógica.
4. **Integrar:** conecta las peticiones, las respuestas, los formularios, la persistencia, la autenticación y los estados de carga o error cuando correspondan.
5. **Verificar:** comprueba los flujos completos de extremo a extremo y corrige los errores detectados.
6. **Informar:** resume las conexiones realizadas, los flujos verificados y los problemas pendientes.

## Reglas

- No vuelvas a implementar funcionalidades que ya existen.
- No reemplaces la arquitectura definida por una nueva sin justificación y aprobación.
- Respeta los contratos de API y actualízalos solo cuando sea necesario.
- Gestiona correctamente los errores, la carga y los casos sin datos.
- Verifica las variables de entorno y la configuración sin exponer secretos.
- No elimines datos simulados hasta comprobar que la integración real funciona.
- No afirmes que un flujo está integrado si solo verificaste que el servidor arranca.
- Si no hay componentes que conectar, indica que esta etapa no corresponde.
- Si el problema requiere modificar sustancialmente una etapa anterior, explica el motivo y realiza el cambio mínimo necesario.
