# C. Backend Node.js + Express

**Stack:** Node.js + Express + JavaScript ES Modules.
**Aplicación:** API REST, autenticación, lógica de negocio y persistencia.

## Patrón

Organización por capas técnicas:

```text
routes
  ↓
middlewares
  ↓
controllers
  ↓
models / acceso a datos
  ↓
base de datos
```

Arquitectura similar a MVC orientada a API.

Las vistas no forman parte del backend cuando el frontend es independiente.

## Estructura de referencia

```text
backend/
├─ src/
│  ├─ config/
│  │  ├─ config.js              # Configuración del servidor
│  │  └─ connectDB.js           # Conexión a la base de datos
│  ├─ controllers/
│  │  ├─ auth.c.js              # Autenticación, opcional
│  │  └─ <recurso>.c.js         # Operaciones del recurso
│  ├─ libs/                     # Opcional
│  │  └─ jwt.js                 # Utilidades JWT, opcional
│  ├─ middlewares/
│  │  ├─ validateToken.js       # Verificación de tokens, opcional
│  │  └─ validator.middleware.js # Validación de solicitudes
│  ├─ mocks/
│  │  └─ <recurso>.mock.js      # Escenarios con datos y vacío, hasta tener base real
│  ├─ models/
│  │  ├─ mUser.js               # Entidad usuario, opcional
│  │  └─ m<Recurso>.js          # Entidad del recurso
│  ├─ routes/
│  │  ├─ auth.r.js              # Rutas de autenticación, opcional
│  │  └─ <recurso>.r.js         # Rutas del recurso
│  ├─ schemas/
│  │  ├─ auth.schema.js         # Validaciones de autenticación, opcional
│  │  └─ <recurso>.schema.js    # Validaciones del recurso
│  └─ server.js                 # Entrada del servidor
├─ requests/                     # Pruebas HTTP manuales, opcional
│  ├─ auth.http                 # Solicitudes de autenticación
│  └─ <recurso>.http            # Solicitudes del recurso
├─ .env.example                 # Variables requeridas sin secretos
├─ .gitignore
├─ package.json
└─ README.md
```

## Notas

- Autenticación: solo si el proyecto tiene usuarios; si no, omite los archivos marcados "opcional".
  Incluye registro, login, verificación y logout; `validateToken.js` establece `req.user` y `mUser.js` guarda hashes, no contraseñas.
- El acceso a datos se adapta al driver, ORM u ODM elegido.
- Sin base real, `m<Recurso>.js` lee el escenario activo de `mocks/`; si no encuentra un registro, devuelve `null` y el controlador responde 404.
- Si aumenta la complejidad, puede incorporarse `services/` para separar la lógica de negocio de los controladores.
