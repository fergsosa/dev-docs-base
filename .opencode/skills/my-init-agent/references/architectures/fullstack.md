# D. Full Stack

**Stack:** Frontend React o Vanilla + Node.js + Express + SQL/NoSQL.
**Aplicación:** sistemas completos con interfaz, API y persistencia.

## Estructura principal

```text
nombre-proyecto/
├─ frontend/          # Interfaz y experiencia de usuario
├─ backend/           # API y lógica de negocio
├─ .gitignore         # Exclusiones del repositorio
└─ README.md          # Documentación general
```

Utiliza las estructuras de `frontend-vanilla.md` o `frontend-react.md` y de `backend-express.md`.

No dupliques sus definiciones.

## Flujo completo

```text
Página / componente
        ↓
Estado o lógica de interfaz
        ↓
Función de api/
        ↓
Cliente HTTP
        ↓
Ruta de Express
        ↓
Middlewares
        ↓
Controlador
        ↓
Modelo / acceso a datos
        ↓
Base de datos
        ↓
Respuesta JSON
        ↓
Actualización de interfaz
```
