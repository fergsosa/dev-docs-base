# B. Frontend React

**Stack:** React + Vite + CSS + JavaScript.
**Aplicación:** SPA, interfaces basadas en componentes y aplicaciones con estado compartido.

## Estructura de referencia

```text
frontend/
├─ public/                # Recursos públicos
├─ src/
│  ├─ main.jsx            # Punto de entrada
│  ├─ App.jsx             # Providers, rutas y páginas
│  ├─ ProtectedRoute.jsx  # Protección de rutas, opcional
│  ├─ api/
│  │  ├─ axios.js         # Cliente HTTP compartido
│  │  ├─ auth.js          # Solicitudes de autenticación
│  │  └─ <recurso>.js     # Solicitudes del recurso
│  ├─ assets/
│  │  ├─ css/
│  │  │  ├─ base-styles.css # Reset, variables y estilos base
│  │  │  └─ styles.css    # Estilos de la aplicación
│  │  └─ img/             # Recursos visuales
│  ├─ components/
│  │  └─ <Componente>.jsx # Componentes reutilizables
│  ├─ config/
│  │  └─ config.js        # Configuración pública
│  ├─ context/
│  │  └─ <Contexto>Context.jsx
│  ├─ mocks/
│  │  └─ <recurso>.mock.js # Escenarios con datos y vacío, hasta integrar la API
│  └─ pages/
│     └─ <Pagina>Page.jsx
├─ index.html
├─ package.json
└─ README.md
```

## Flujo

```text
App.jsx
   ↓
Página / componente
   ↓
Context (si corresponde)
   ↓
api/<recurso>.js
   ↓
Cliente Axios
   ↓
Backend / API
```

Mientras no haya API, `api/<recurso>.js` devuelve el escenario activo de `mocks/` (`withData` o `empty`) y las páginas muestran tanto la lista como el estado "sin resultados".

No todas las solicitudes deben pasar por Context. Los componentes o hooks pueden utilizar directamente las funciones de `api/` cuando corresponda.
