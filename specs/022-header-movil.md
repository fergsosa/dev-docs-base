# Spec: header-movil

## Spec

- **Qué se necesita:** en la capa más chica del layout, quitar el link/icono de inicio del header y mostrar un separador `|` antes del título de la sección.
- **Por qué:** en móvil el header debe priorizar navegación local (`<menu> | <sección> tema`) y evitar mostrar el acceso visual a inicio.
- **Resultado comprobable:** en pantallas chicas se ve el botón de menú, el separador `|`, el título de la página y el botón de tema; no se ve el link/icono “Documentación”. En escritorio se mantiene el brand (icono/texto) + `|` + título + tema.
- **Casos límite / fuera de alcance:** no cambia el destino de inicio ni la navegación del sidebar. No se modifica el comportamiento de escritorio más allá de conservarlo.

## Plan

- `src/css/styles.css`: ajustar la visibilidad responsive de `.site-brand` y `.site-header-sep` dentro del header.

## Tareas

1. Ocultar `.site-brand` en la capa chica y mostrar `.site-header-sep` siempre en el header. **Comprobar:** revisar el CSS resultante.
2. Verificar que el layout compile/generado refleje el cambio. **Comprobar:** ejecutar `pnpm build` sin errores.
3. Confirmación manual en navegador. **Comprobar:** en ancho móvil se ve `<menu> | <sección> tema`; en escritorio se ve `<icono/texto> | <sección> tema`.
