# Reglas — my-js

- Prioridad: convenciones del proyecto; estas reglas solo donde no las haya.

## 1. Principios

- Sin dependencias nuevas si el lenguaje o una API nativa ya lo resuelve.
- Un archivo por funcionalidad.
- Una responsabilidad por función; no dividir solo por largo.
- Nada de opciones, capas ni abstracciones sin uso.
- El código comentado que ya no se usa se borra.

## 2. Archivos

- Un archivo de entrada que solo importa e inicia; el resto, en módulos. [EJ-entrada-1]
- Esperar `DOMContentLoaded` solo si el script puede ejecutarse antes que el DOM. [EJ-entrada-1]
- Orden interno: constantes → funciones → export al final. [EJ-modulo-1]

## 3. Variables

- Conversión explícita: `Number(value)` o `parseInt(value, 10)`, y validar el resultado.

## 4. Nombres

- En inglés, salvo que se pida otro idioma.
- camelCase en variables y funciones; archivos según la convención del proyecto.
- Constantes fijas del módulo en UPPER_SNAKE_CASE: `API_URL`.
- Las claves de APIs externas se respetan tal cual.
- Booleanos con `is`, `has` o `should`: `isOpen`, `hasItems`.
- Funciones con verbo + objeto: `toggleMenu`, `loadData`.
- Prefijo `$` en toda variable que referencia al DOM.

## 5. Funciones

- La función principal usa `function`; todo lo demás en flecha: funciones internas, secundarias del archivo y callbacks. [EJ-modulo-1]
- Flechas siempre con paréntesis; con una sola expresión, retorno implícito.
- Recibe selectores o ids por parámetro.
- Early return con `console.error` si falta un nodo. [EJ-modulo-1]
- `if` de una línea sin llaves para acciones simples.
- Si hace falta configurar: `options = {}` desestructurado con defaults.
- `export default nombre;` al final; si son varias, `export { a, b };`.

## 6. Control de flujo

- `??` para valores por defecto ante `null` o `undefined`.
- Ternario solo en asignaciones simples, nunca anidado.

## 7. DOM

- Los nodos se buscan una vez al inicio de la función, no dentro de eventos o bucles.
- Listas y tablas: un listener en el contenedor + `closest()`.
- Acciones con elementos semánticos (`<button>`, `<a>`), no `click` en un `<div>`.
- Estado visual con `classList`, sin estilos inline.
- Ganchos HTML ↔ JS con `data-*` y `dataset`.
- Texto con `textContent`; `innerHTML` solo con HTML propio, nunca con datos externos.
- Nunca `innerHTML +=` en bucles; muchos nodos → `DocumentFragment`. [EJ-modulo-1]
- Estructuras repetidas con `<template>` y `cloneNode(true)`.
- Lista sin datos → mensaje de estado vacío, no un contenedor en blanco.

## 8. Datos

- No mutar arrays, objetos ni parámetros; devolver copias nuevas.
- `map`, `filter`, `find` si aclaran; `for...of` si hace falta cortar o esperar.

## 9. Asincronía y seguridad

- `try/catch` en la función que coordina; los helpers lanzan el error. [EJ-modulo-1]
- El error se registra, se avisa al usuario y la app sigue.
- Si se relanza un error, conservar el original con `cause`.
- Mientras una acción asíncrona corre, desactivar su control y reactivarlo en `finally`. [EJ-modulo-1]
- Validar `response.ok` antes de leer la respuesta.
- Datos de usuario, APIs y URL son no confiables hasta validarlos.

## 10. Formato

- Si no hay formateador: 2 espacios, punto y coma, comillas dobles.

## 11. Comentarios

- En español, solo para explicar el porqué.
