# Arquitecturas de referencia

## Objetivo

Documentar las tecnologías conocidas, los patrones de organización y las estructuras reutilizables para distintos tipos de proyectos.
Estas arquitecturas son referencias, no estructuras obligatorias.
Selecciona y adapta únicamente los elementos necesarios según los requisitos del proyecto.

## 1. Tecnologías disponibles

### Lenguaje y fundamentos

- HTML5
- CSS3
- JavaScript con módulos ES (`import` / `export`)
- JSX para React

### Frontend

| Área              | Tecnologías                                          |
| ----------------- | ---------------------------------------------------- |
| Interfaz          | HTML, CSS, JavaScript, React                         |
| Desarrollo        | Vite                                                 |
| Navegación        | React Router                                         |
| Comunicación HTTP | Vanilla: Fetch API · React: Axios                    |
| Formularios       | Vanilla: HTML Forms · React: React Hook Form         |
| Estado            | Hooks de React, Context API                          |
| Fechas            | dayjs, solo si hay cálculo o formato de fechas       |
| Cookies           | js-cookie, solo si el frontend lee o escribe cookies |
| Estilos           | CSS propio                                           |
| Análisis          | ESLint                                               |

### Backend

| Área           | Tecnologías                                                |
| -------------- | ---------------------------------------------------------- |
| Servidor       | Node.js, Express                                           |
| Base de datos  | Mock Data hasta que el proyecto requiera una real          |
| Acceso a datos | Capa propia (`api/` o `models/`), independiente del origen |
| Autenticación  | JWT, bcryptjs, cookies                                     |
| Validación     | Zod                                                        |
| Middlewares    | cors, cookie-parser, morgan                                |
| Configuración  | dotenv                                                     |

### Criterios de selección

- Utiliza solamente tecnologías necesarias.
- No instales todas las dependencias por defecto.
- Prefiere JavaScript con módulos ES.
- Sin base de datos definida, usa Mock Data y no preguntes por el motor hasta que sea necesario.
- Si el proyecto usa una API existente, no crees mocks ni backend: `api/` la consume directamente.
- Mantén la arquitectura independiente del motor de persistencia cuando sea posible.
- Respeta las decisiones tecnológicas del proyecto.

## 2. Arquitecturas disponibles

Lee solo el archivo de la arquitectura que corresponde al proyecto.

| Arquitectura  | Stack                           | Aplicación                                   | Leer                                |
| ------------- | ------------------------------- | -------------------------------------------- | ----------------------------------- |
| A. Vanilla    | HTML + CSS + JavaScript         | Sitios e interfaces sin React                | `architectures/frontend-vanilla.md` |
| B. React      | React + Vite + CSS + JavaScript | SPA y apps con estado compartido             | `architectures/frontend-react.md`   |
| C. Backend    | Node.js + Express + ES Modules  | API REST, autenticación y persistencia       | `architectures/backend-express.md`  |
| D. Full Stack | Frontend A o B + Backend C      | Sistemas completos con interfaz, API y datos | `architectures/fullstack.md`        |

### Full Stack

Lee `fullstack.md` junto con el frontend elegido (A o B) y `backend-express.md`.
`fullstack.md` solo define la estructura raíz y el flujo completo; no repite las otras estructuras.

Los marcadores `<recurso>`, `<Componente>` y `<Pagina>` son ejemplos que deben reemplazarse por nombres reales.

## 3. Reglas comunes

Las convenciones de código están en las skills `fs-*`. Aquí solo van las reglas que no cubren:

- Mantén separadas la presentación y la persistencia.
- No almacenes secretos en el frontend.
- No subas archivos `.env` con credenciales.
