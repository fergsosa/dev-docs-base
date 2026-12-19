# Conversor de imagen (ImageMagick)

![ImageMagick](../img/portada/imagemagick.avif)

**ImageMagick** es una suite de **código abierto** para la terminal que permite **convertir, optimizar, redimensionar e inspeccionar imágenes**. Su principal ventaja es que cualquier operación puede **automatizarse** con un comando o un script, sin abrir un editor gráfico.

## ¿Qué es ImageMagick?

- **ImageMagick** es un conjunto de herramientas de línea de comandos para **crear, editar, componer y convertir imágenes**.
- Según su sitio oficial, soporta **más de 200 formatos**, entre ellos PNG, JPG, WebP, AVIF, SVG e ICO.
- Está disponible para **Windows, macOS y Linux**.
- En su versión 7, todas las utilidades se ejecutan como subcomandos de **`magick`**: `magick`, `magick identify` y `magick mogrify`.
- En otras palabras: ImageMagick es el **medio** para transformar imágenes, y los comandos son las **instrucciones** que definen qué transformar y cómo.

### ¿Para qué se usa?

**Se utiliza para:**

- **Convertir imágenes** entre formatos (por ejemplo, de PNG a WebP o AVIF).
- **Reducir el peso** de las imágenes antes de publicarlas en un sitio web.
- **Generar favicons** con varias resoluciones a partir de un PNG.
- **Redimensionar** conjuntos de imágenes de forma masiva.
- **Consultar propiedades** de una imagen, como sus dimensiones o su canal de transparencia.

**Se aplica mejor en:**

- El **flujo de trabajo de desarrollo web**, para preparar recursos gráficos.
- Tareas **repetitivas** que se pueden automatizar con scripts.
- Entornos donde se trabaja principalmente desde la **terminal**.

### ¿Qué puedo construir con ImageMagick?

- Un **favicon multi-resolución** (`.ico`) a partir de un PNG.
- Imágenes **optimizadas para la web** en formatos modernos como AVIF o WebP.
- **Miniaturas** de todas las imágenes de una carpeta.
- **Scripts de automatización** en PowerShell para preparar los recursos de un proyecto.
- Informes rápidos de las propiedades de un conjunto de imágenes, como nombre, formato, dimensiones y peso.
- Aunque no es un editor visual, es una **herramienta de apoyo** muy útil para preparar los recursos gráficos de sitios web, aplicaciones y proyectos de documentación.

### ¿Cuándo es más conveniente usarlo?

**Es más conveniente cuando:**

- Necesitas **convertir u optimizar** imágenes sin abrir un editor gráfico.
- Debes **procesar muchas imágenes** con la misma operación.
- Quieres **automatizar** la preparación de recursos dentro de un script o flujo de trabajo.
- Buscas **resultados repetibles**: el mismo comando produce siempre el mismo resultado.

**Tiene limitaciones cuando:**

- Necesitas **retocar visualmente** una imagen, para lo cual es mejor un editor gráfico.
- No estás familiarizado con la terminal: la **sintaxis tiene una curva de aprendizaje** y el orden de las opciones importa.
- Dependes de un formato como AVIF, cuyo soporte **depende de cómo se compiló la instalación**.

## Buenas prácticas recomendadas

- **Conservar los originales:** `mogrify` sobrescribe los archivos por defecto, así que indica una carpeta de destino con `-path`.
- **Eliminar metadatos al publicar:** la opción `-strip` reduce el peso del archivo.
- **Comprobar el soporte del formato** antes de convertir, sobre todo con AVIF.
- **Usar `magick`** en lugar de `convert`, para evitar conflictos con una utilidad del sistema en Windows.
- **Entrecomillar las rutas** que contengan espacios.
- **Verificar la transparencia** cuando la imagen deba conservar su canal alfa.
- Seguir el orden **Origen → Opciones → Destino** al escribir los comandos.

```powershell copy
# Origen → Opciones → Destino
magick imagen.png -quality 80 -strip optimizada.avif
```

## Resumen rápido

**✅ Fortalezas principales:**

- Soporta una gran cantidad de formatos con una sintaxis uniforme.
- Permite automatizar conversiones, optimizaciones y procesos por lote.
- Es gratuito y de código abierto.

**⚠️ Debilidades principales:**

- La sintaxis tiene curva de aprendizaje y el orden de las opciones importa.
- `mogrify` modifica los originales si no se indica una carpeta de destino.
- No tiene interfaz gráfica.

**🛠️ Cuándo usarlo:**

- Al convertir u optimizar imágenes desde la terminal.
- Al procesar muchas imágenes con la misma operación.
- Al automatizar la preparación de recursos gráficos en scripts.

**🚫 Cuándo evitarlo:**

- Cuando se necesita retoque visual o edición artística.
- Si se requiere procesar imágenes dentro de una aplicación, donde suelen convenir librerías específicas del lenguaje.

## Conceptos Fundamentales

### Formato de imagen

Define cómo se almacena una imagen en un archivo. Cada formato tiene sus propias características de compresión, transparencia y compatibilidad.

- **PNG:**\
  Formato sin pérdida de calidad que admite transparencia.
- **JPG:**\
  Formato con pérdida de calidad, sin canal de transparencia, habitual en fotografías.
- **WebP y AVIF:**\
  Formatos modernos orientados a la web, con buena compresión y soporte de transparencia.
- **SVG:**\
  Formato vectorial: describe la imagen con formas, no con píxeles.
- **ICO:**\
  Formato de iconos que puede contener varios tamaños en un único archivo.

### Compresión

Es la reducción del peso de un archivo de imagen.

- **Con pérdida:**\
  Descarta información visual para reducir el peso. El nivel se controla con `-quality`.
- **Sin pérdida:**\
  Reduce el peso sin alterar la imagen. En PNG se controla con `png:compression-level`.

### Canal alfa

Es el canal que almacena la **transparencia** de una imagen. ImageMagick lo conserva durante la conversión, siempre que el formato de destino lo admita.

### Metadatos

Es la información incrustada en el archivo, como datos de la cámara, fechas o perfiles de color. La opción `-strip` los elimina para reducir el peso.

### Procesamiento por lotes

Consiste en aplicar una misma operación a varios archivos con un solo comando, mediante `magick mogrify`.

> Un solo comando que se aplica a muchas imágenes, con o sin conservar los originales.

### Variable de entorno `PATH`

Es la lista de directorios donde Windows busca los ejecutables. Si el directorio de ImageMagick no figura en ella, PowerShell no reconoce el comando `magick`.

## Herramientas recomendadas

Aunque ImageMagick resuelve la mayoría de las tareas, existen herramientas que complementan el flujo de trabajo:

### Instalación y terminal:

- [Winget](https://learn.microsoft.com/es-es/windows/package-manager/winget/)\
  instalar y consultar la versión de ImageMagick en Windows.
- **PowerShell**\
  ejecutar los comandos y crear scripts de automatización.

### Comparación visual de calidad:

- [Squoosh](https://squoosh.app/)\
  comparar visualmente la calidad de distintos formatos y niveles de compresión.

### Alternativas para Node.js:

- [sharp](https://sharp.pixelplumbing.com/)\
  procesar imágenes desde código JavaScript dentro de una aplicación.

### Recursos oficiales:

- [Sitio oficial de ImageMagick](https://imagemagick.org/)\
  documentación completa de comandos y opciones.

### Técnicas de apoyo:

- **Probar en una copia**\
  ejecutar primero el comando sobre una copia de la imagen.
- **Verificar con `identify`**\
  comprobar el formato, las dimensiones y los canales del resultado.
- **Guardar los comandos frecuentes en un script**\
  evitar reescribirlos y asegurar resultados repetibles.

## Snippets rápidos

### Instalación y verificación

```powershell copy
winget install ImageMagick.Q16-HDRI
magick -version
```

### Conversión de formatos

```powershell copy
magick imagen.png imagen.webp
magick imagen.jpg imagen.png
magick imagen.svg imagen.png
magick imagen.png imagen.ico
magick imagen.png imagen.avif
```

### PNG a ICO

```powershell copy
magick "android-chrome-512x512.png" -define icon:auto-resize=256,128,64,48,32,16 "favicon.ico"
```

### PNG a AVIF

```powershell copy
magick imagen.png -quality 80 imagen.avif
```

### Comprobar soporte AVIF

```powershell copy
magick identify -list format | Select-String AVIF
```

### Optimización de PNG

```powershell copy
magick imagen.png -strip -define png:compression-level=9 optimizada.png
```

### Optimización de AVIF

```powershell copy
magick imagen.png -quality 80 -strip optimizada.avif
```

### Información de una imagen

```powershell copy
magick identify imagen.png
magick identify -format "%f | %m | %wx%h | %[channels] | %b\n" imagen.png
```

### Procesamiento por lotes

```powershell copy
magick mogrify -resize 512x512 *.png
```

### Procesamiento por lotes conservando los originales

```powershell copy
mkdir optimizadas
magick mogrify -path ./optimizadas -resize 512x512 *.png
```

### Diagnóstico de la instalación

```powershell copy
winget list ImageMagick
where.exe magick
& "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe" -version
```

## Comandos

### magick

convierte y transforma imágenes. El formato de salida lo define la extensión del archivo de destino.

```powershell copy
magick origen.png destino.webp
```

### magick identify

muestra información de una imagen.

```powershell copy
magick identify imagen.png
```

Con `-format` se elige qué datos mostrar:

- **`%f`:**\
  nombre del archivo.
- **`%m`:**\
  formato.
- **`%wx%h`:**\
  dimensiones.
- **`%[channels]`:**\
  canales de la imagen.
- **`%b`:**\
  tamaño del archivo.

### magick mogrify

aplica una operación a varias imágenes. **Modifica los originales** si no se indica `-path`.

```powershell copy
magick mogrify -path ./optimizadas -resize 512x512 *.png
```

### -quality

establece la calidad de salida, de 0 a 100.

```powershell copy
magick imagen.png -quality 80 imagen.avif
```

### -strip

elimina los metadatos de la imagen.

```powershell copy
magick imagen.png -strip optimizada.png
```

### -resize

cambia las dimensiones de la imagen.

```powershell copy
magick imagen.png -resize 512x512 imagen-512.png
```

### -path

define la carpeta de destino en `mogrify`. La carpeta debe existir antes de ejecutar el comando.

```powershell copy
magick mogrify -path ./optimizadas -resize 512x512 *.png
```

### -define

establece opciones específicas de un formato, como la compresión de PNG o las resoluciones de un ICO.

```powershell copy
magick imagen.png -define png:compression-level=9 optimizada.png
```

## Conceptos Claves

### 🟢 BÁSICO

**1. ¿Qué es ImageMagick?**

Es una suite de código abierto para la terminal que permite convertir, optimizar, redimensionar e inspeccionar imágenes.

**2. ¿Cómo se instala ImageMagick en Windows?**

Con Winget: `winget install ImageMagick.Q16-HDRI`.

**3. ¿Cómo se comprueba que la instalación es correcta?**

Con `magick -version`. Si PowerShell no reconoce el comando, hay que revisar el `PATH`.

**4. ¿Cómo se convierte una imagen a otro formato?**

Con `magick origen.png destino.webp`. La extensión del archivo de destino define el formato.

**5. ¿Qué hace la opción `-strip`?**

Elimina los metadatos de la imagen, lo que reduce su peso.

---

### 🟡 INTERMEDIO

**6. ¿Qué indica `-quality 80`?**

Establece la calidad de salida en un 80 %. Admite valores de 0 a 100.

**7. ¿Cómo se comprueba que ImageMagick soporta AVIF?**

Con `magick identify -list format | Select-String AVIF`. El resultado debe incluir `rw`, que indica lectura y escritura.

**8. ¿Cómo se procesan varias imágenes sin perder los originales?**

Con `magick mogrify -path ./carpeta -resize 512x512 *.png`, creando antes la carpeta de destino.

**9. ¿Cómo se genera un favicon con varias resoluciones?**

Con la opción `-define icon:auto-resize=256,128,64,48,32,16` y un archivo de salida `.ico`.

**10. ¿Qué muestra `%[channels]` en `identify`?**

Los canales de la imagen. Si incluye `a`, la imagen tiene canal alfa (transparencia).

---

### 🔴 AVANZADO

**11. ¿Por qué PowerShell dice que `magick` no se reconoce si ImageMagick está instalado?**

Porque su directorio de instalación no está en la variable `PATH`. Se confirma con `where.exe magick` y se soluciona agregando el directorio a `Path` en las variables de entorno del sistema y reabriendo PowerShell.

**12. ¿Cómo se ejecuta ImageMagick sin modificar el `PATH`?**

Con su ruta completa: `& "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe" -version`.

**13. ¿Por qué se recomienda `magick` en lugar de `convert` en Windows?**

Porque `convert` coincide con una utilidad propia del sistema operativo, y `magick` evita esa ambigüedad.

**14. ¿Qué hay que tener en cuenta con la transparencia al convertir?**

El canal alfa se conserva solo si el formato de destino lo admite. Conviene partir de un PNG con transparencia y comprobar el resultado con `%[channels]`. Para ICO, se recomiendan imágenes de 32 bits.

**15. ¿Importa el orden de las opciones?**

Sí. ImageMagick procesa las opciones de izquierda a derecha, y los ajustes como `-quality` deben ir antes del archivo de salida para aplicarse a él.
