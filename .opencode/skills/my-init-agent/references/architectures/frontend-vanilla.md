# A. Frontend Vanilla

**Stack:** HTML + CSS + JavaScript.
**Aplicación:** sitios web, interfaces interactivas y aplicaciones sin necesidad de React.

## Estructura de referencia

```text
nombre-proyecto/
├─ index.html            # Documento principal
├─ pages/                # Páginas HTML adicionales
├─ src/
│  ├─ css/
│  │  ├─ base-styles.css # Variables, reset y estilos globales
│  │  └─ styles.css      # Layouts y componentes
│  ├─ js/
│  │  ├─ main.js         # Punto de entrada
│  │  ├─ components/     # Componentes y lógica de interfaz
│  │  ├─ modules/        # Funciones y módulos reutilizables
│  │  ├─ api/            # Comunicación HTTP, si corresponde
│  │  └─ mocks/          # <recurso>.mock.js: escenarios con datos y vacío
│  └─ assets/
│      └─ img/           # Imágenes e iconos
├─ .gitignore
└─ README.md
```

## Flujo

```text
HTML
 ↓
main.js
 ↓
Módulos / componentes
 ↓
DOM
 ↓
Interacción del usuario
```

Si existe una API, los módulos correspondientes realizan solicitudes y actualizan la interfaz.

Mientras no haya API, `api/` devuelve el escenario activo de `mocks/` (`withData` o `empty`) y la interfaz muestra tanto la lista como el estado "sin resultados".
