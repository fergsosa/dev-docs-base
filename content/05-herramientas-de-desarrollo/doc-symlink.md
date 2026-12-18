# Symlink (Enlaces simbólicos en Windows)

## 1. ¿Qué es?

Un **Symlink (enlace simbólico)** permite acceder a un archivo o carpeta desde diferentes ubicaciones sin duplicar su contenido.

Funciona como una referencia que apunta al archivo o carpeta original.

- **Origen único:** todos los enlaces apuntan al mismo archivo o carpeta original.
- **Actualización automática:** los cambios realizados desde cualquiera de las ubicaciones se reflejan en todas las demás.
- **Sin duplicación:** no genera copias físicas del contenido.
- **Acceso:** permite utilizar el enlace desde el Explorador de archivos como si fuera el archivo o la carpeta original.

## 2. Tipos de enlaces

| Tipo    | Comando     | Función                                |
| ------- | ----------- | -------------------------------------- |
| Archivo | `mklink`    | Crea un enlace a un archivo.           |
| Carpeta | `mklink /D` | Crea un enlace a una carpeta completa. |

## 3. Crear enlaces simbólicos

### Formato de los comandos

Los enlaces se pueden crear desde dos terminales de Windows:

- **CMD:** Símbolo del sistema de Windows.
- **PowerShell:** terminal de Windows que permite ejecutar comandos propios y comandos de otros programas.

> Requieren permisos de administrador .

**Comandos:**

- **Archivos**
  - CMD: `mklink "RUTA_DEL_ENLACE" "RUTA_ORIGINAL"`
  - PowerShell: `cmd /c mklink "RUTA_DEL_ENLACE" "RUTA_ORIGINAL"`

- **Carpetas**
  - CMD: `mklink /D "RUTA_DEL_ENLACE" "RUTA_ORIGINAL"`
  - PowerShell: `cmd /c mklink /D "RUTA_DEL_ENLACE" "RUTA_ORIGINAL"`

### Referencias

- `mklink`: comando que crea el enlace simbólico.
- `/D`: indica que el enlace apunta a una carpeta.
- `RUTA_DEL_ENLACE`: ubicación y nombre que tendrá el enlace.
- `RUTA_ORIGINAL`: ubicación del archivo o carpeta real.
- `cmd /c`: permite ejecutar un comando de CMD desde PowerShell.

> **Importante:** primero se indica la ubicación del enlace y después la ubicación del original.

### Reglas de creación

- **Enlaces a archivos:**
  - Se crea un enlace individual por cada archivo.
  - El enlace puede tener el mismo nombre que el archivo original o uno diferente.
  - Permite mostrar los archivos directamente en la raíz de cada proyecto, junto con sus archivos propios.
  - Formato:

  ```cmd
  mklink "RUTA_DESTINO\archivo.md" "RUTA_ORIGINAL\archivo.md"
  ```

- **Enlaces a carpetas:**
  - Permiten acceder a todo el contenido de una carpeta original, incluidos sus archivos y subcarpetas.
  - Cada destino necesita su propio enlace.
  - El enlace ocupa una ubicación específica dentro de la carpeta de destino.
  - No permite fusionar directamente el contenido original con los archivos propios de una carpeta existente.
  - Formato:

  ```cmd
  mklink /D "RUTA_DESTINO\carpeta" "RUTA_ORIGINAL\carpeta"
  ```

## 4. Verificar los enlaces

La verificación se realiza desde el **Explorador de archivos de Windows**.

- El enlace aparece como un archivo o una carpeta.
- Se puede abrir para acceder al contenido original.
- Windows puede identificarlo visualmente como un enlace simbólico.
- En la columna **Tipo**, puede aparecer como `.symlink`.

## 5. Eliminar enlaces simbólicos

Los enlaces se pueden eliminar directamente desde el Explorador de archivos, sin necesidad de ejecutar comandos.

**Procedimiento:**

1. Seleccionar el enlace simbólico.
2. Presionar `Supr`.
3. Confirmar la eliminación.

> **Importante:** se elimina únicamente el enlace, no el archivo o la carpeta original.

## 6. Casos de eliminación

| Acción                     | Resultado                                        |
| -------------------------- | ------------------------------------------------ |
| Eliminar el original       | Los enlaces permanecen, pero dejan de funcionar. |
| Eliminar un enlace         | El original permanece intacto.                   |
| Eliminar todos los enlaces | El original sigue existiendo.                    |
| Modificar el original      | Los cambios se reflejan en todos los enlaces.    |

## 7. Consideraciones importantes

- El archivo o la carpeta original debe existir antes de crear el enlace.
- La ubicación donde se creará el enlace no debe existir previamente.
- Cada destino necesita su propio comando.
- Se pueden conservar otros archivos propios en las carpetas de destino.
- Los enlaces no duplican el contenido original.
- Los enlaces a carpetas permiten acceder automáticamente a los archivos nuevos que se agreguen al original.
- Los enlaces individuales no se crean automáticamente para los archivos nuevos; es necesario generarlos por separado.
- La creación de enlaces simbólicos puede requerir permisos de administrador o tener habilitado el Modo de desarrollador de Windows.

## 8. Documentación oficial

- [Microsoft: comando mklink](https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/mklink)
- [Microsoft: comando rmdir](https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/rmdir)
- [Microsoft: comando del](https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/del)

---

**Resumen:** Symlink permite acceder a un mismo archivo o carpeta desde diferentes ubicaciones sin duplicar su contenido. Se crea mediante un comando y se puede eliminar desde el Explorador de archivos sin afectar al original.
